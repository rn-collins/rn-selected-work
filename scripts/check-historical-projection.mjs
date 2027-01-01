/** Public historical archive input gate. No reading or writing private sources. */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const COUNTS = { dda: 8, ddw27: 27, editions: 11, makers: 44, venues: 20 };
const FAMILIES = Object.keys(COUNTS);
const historicalId = (id) => typeof id === 'string' && FAMILIES.includes(id.split('/')[0]);
const require = (condition, message) => {
  if (!condition) throw new Error('Historical projection rejected: ' + message);
};
const ownKeys = (obj, keys, label) => {
  require(obj !== null && typeof obj === 'object' && !Array.isArray(obj), label + ' is not an object');
  require(Object.keys(obj).sort().join('|') === [...keys].sort().join('|'), label + ' has unexpected/missing fields');
};
const isIdentity = (value) => typeof value === 'string' && /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(value);
const isArray = (value) => Array.isArray(value);
const noContent = (value) => value === '' || value === 0 || value === null || (isArray(value) && value.length === 0);

function index(rows, id, label) {
  require(isArray(rows), label + ' rows are not an array');
  const result = new Map();
  for (const row of rows) {
    const key = id(row);
    require(!result.has(key), label + ' has duplicate identity');
    result.set(key,row);
  }
  return result;
}
function verifyRow(row, keys, pid, emptyFields, alwaysEmpty = []) {
  ownKeys(row, keys, pid);
  require(typeof row.publicProjection === 'boolean', pid + ' projection marker is missing');
  for (const key of alwaysEmpty) {
    require(isArray(row[key]) && row[key].length === 0, pid + ' contains body/tag content');
  }
  for (const key of emptyFields) {
    if (!row.publicProjection) require(noContent(row[key]), pid + ' contains unopened metadata/source content');
  }
}

export function validateHistoricalProjection(dataDir, date = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Pacific/Honolulu', year: 'numeric', month: '2-digit', day: '2-digit'
}).format(new Date())) {
  const read = (file) => JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8'));
  const legacyRows = read('ddw-essays.json');
  const legacy = index(legacyRows, (row) => {
    require(FAMILIES.includes(row.family) && isIdentity(row.slug), 'invalid legacy identity');
    const slug = row.family === 'dda' ? 'd' + row.slug :
      row.family === 'ddw27' ? row.slug.replace(/^ddw-nl-/, '') : row.slug;
    return row.family + '/' + slug;
  }, 'legacy');
  const canonical = new Map(), dossiers = new Map();
  const links = read('polymath-links.json').links;
  const releaseDoc = read('releases.json');
  require(releaseDoc.timeZone === 'Pacific/Honolulu', 'unexpected release timezone');
  const releases = index(releaseDoc.pieces.filter((row) => historicalId(row.id)), (row) => row.id, 'release');
  for (const [fam, count] of Object.entries(COUNTS)) {
    const essayDoc = read('essays-' + fam + '.json');
    const sourceDoc = read('sources-' + fam + '.json');
    ownKeys(essayDoc, ['generated','posts'], fam + ' canonical wrapper');
    ownKeys(sourceDoc, ['generated','host','posts'], fam + ' source wrapper');
    const es = index(essayDoc.posts, (row) => fam + '/' + row.id, fam + ' canonical');
    const ds = index(sourceDoc.posts, (row) => fam + '/' + row.slug, fam + ' source');
    require(es.size === count && ds.size === count, fam + ' inventory mismatch');
    for (const [k,v] of es) canonical.set(k,v);
    for (const [k,v] of ds) dossiers.set(k,v);
  }
  require([legacy,canonical,dossiers,releases].every((m) => m.size === 110), 'historical inventory is not 110');
  const registryIds = new Set();
  for (const [pid, row] of legacy) {
    const essay = canonical.get(pid), dossier = dossiers.get(pid), release = releases.get(pid);
    require(essay && dossier && release, pid + ' identity missing from one representation');
    verifyRow(row, ['family','slug','publicProjection','familyLabel','title','subtitle','byline','description','tags','sections','sources','words'], pid,
      ['familyLabel','title','subtitle','byline','description','sources','words'], ['tags','sections']);
    verifyRow(essay, ['id','registryId','date','publicProjection','title','subtitle','seoTitle','description','byline','words','blocks','sources'], pid,
      ['title','subtitle','seoTitle','description','byline','words','sources'], ['blocks']);
    verifyRow(dossier, ['slug','date','id','publicProjection','title','series','origin','research','other','images'], pid,
      ['title','series','origin','research','other','images']);
    require(isIdentity(essay.id) && isIdentity(essay.registryId) && isIdentity(dossier.id) && isIdentity(dossier.slug), pid + ' missing canonical identity');
    require(!registryIds.has(essay.registryId), pid + ' duplicates registry identity');
    registryIds.add(essay.registryId);
    require(row.publicProjection === essay.publicProjection && row.publicProjection === dossier.publicProjection, pid + ' inconsistent projection marker');
    require(release.releasedAt === (dossier.date || ''), pid + ' release/dossier date mismatch');
    if (row.publicProjection) {
      require(!release.hold && release.releasedAt && release.releasedAt <= date, pid + ' opens before release or despite hold');
      require(/^https:\/\/polymath-rn-collins\.beehiiv\.com\/p\/[a-z0-9-]+\/?$/.test(links[pid] || ''), pid + ' lacks a canonical public link');
      require(row.title && essay.title && dossier.title, pid + ' lacks public display metadata');
      for (const item of row.sources) ownKeys(item,['id','label','published','publisher','url'], pid + ' legacy source');
      for (const item of essay.sources) ownKeys(item,['id','label','url'], pid + ' canonical source');
      for (const item of dossier.research) ownKeys(item,['label','url'], pid + ' research source');
      for (const item of dossier.other) ownKeys(item,['label','url'], pid + ' other source');
      for (const item of dossier.images) ownKeys(item,['card','credit','url','what','where'], pid + ' image credit');
      if (dossier.origin !== null) ownKeys(dossier.origin,['kind','label','url'], pid + ' source origin');
    }
  }
  return { historical: legacy.size, projected: [...legacy.values()].filter((row) => row.publicProjection).length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const result = validateHistoricalProjection(path.resolve('data'));
    console.log('Historical projection verified:', result.historical, 'identities;', result.projected, 'public records; no manuscript bodies');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
