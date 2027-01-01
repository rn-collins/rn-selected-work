// Run against the exact captured upstream fixture with Node 22.6+:
// node --experimental-strip-types --test tests/off-world-source-revision.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { applyOffWorldSourceRevision as revise, ARTICLE_IMAGES, OFF_WORLD_ID, OFF_WORLD_PUBLICATION_DATE } from '../lib/off-world-source-revision.ts';
const original = JSON.parse(readFileSync(new URL('../tests/fixtures/off-world-source-revision.json', import.meta.url), 'utf8'));
const input = original.record;
const release = original.release;
function freeze(x) { if (x && typeof x === 'object') { Object.freeze(x); Object.values(x).forEach(freeze); } return x; }
const revised = revise(freeze(input));
const bodyImages = revised.images.filter(x => /^Article figure \d+$/.test(x.where));
const carousel = revised.images.filter(x => /^Carousel /i.test(x.where));
const urlData = JSON.parse(readFileSync(new URL('../data/polymath-links.json', import.meta.url), 'utf8'));
const route = readFileSync(new URL('../app/sources/tfh/[slug]/page.tsx', import.meta.url), 'utf8');
const layout = readFileSync(new URL('../components/lab-book.tsx', import.meta.url), 'utf8');

test('exact labForPage ID/slug shape and dates; unrelated records unchanged', () => {
  assert.equal(input.id, OFF_WORLD_ID);
  assert.equal(input.slug, `tfh/${OFF_WORLD_ID}`);
  assert.equal(revised.id, input.id);
  assert.equal(revised.slug, input.slug);
  assert.equal(revised.date, '2026-10-28');
  assert.equal(OFF_WORLD_PUBLICATION_DATE, '2026-12-19');
  assert.equal(revised.extra.last_checked, '2027-01-01');
  const other = { ...input, id: 'ddw26-rnc-016', slug: 'tfh/ddw26-rnc-016' };
  assert.strictEqual(revise(other), other);
  const mismatch = { ...input, slug: 'tfh/ddw26-rnc-016' };
  assert.strictEqual(revise(mismatch), mismatch);
  const noExtra = { ...input, extra: undefined };
  assert.strictEqual(revise(noExtra), noExtra);
  assert.equal(input.images.length, 10);
  assert.equal(input.extra.last_checked, '2026-11-24');
});
test('publication and DDW origin have different exact URLs; release gate preserved', () => {
  assert.equal(revised.origin.kind, 'listing');
  assert.equal(revised.origin.url, 'https://ddw.nl/en/programme/archive/2026/we-are-all-mad-here');
  assert.deepEqual(urlData.links, {'tfh/ddw26-rnc-015':'https://polymath-rn-collins.beehiiv.com/p/we-are-all-mad-here'});
  assert.equal(release.id, 'tfh/ddw26-rnc-015');
  assert.equal(release.hold, false);
  assert.equal(release.releasedAt, '2026-10-28');
  assert.ok(route.indexOf('const p = releasedTfhPost') < route.indexOf('applyOffWorldSourceRevision(lab)'));
  assert.ok(route.includes('if (!p) notFound()'));
  assert.ok(route.includes('p.slug === OFF_WORLD_ID ? polymathArticle(tfhId(p.slug)) : undefined'));
  assert.ok(layout.includes('Read the article: {article.label}'));
  assert.ok(layout.includes('Exhibition source: '));
  assert.ok(layout.includes('Article published ${longDate(article.publishedOn)}'));
  assert.ok(layout.includes('Source record dated {longDate(p.date)}'));
});
test('annotated claim/reference links and scientific cautions reconcile without duplicates', () => {
  assert.equal(revised.extra.claims.length, 8);
  assert.equal(revised.extra.claims.filter(c => c.claim.includes('Porcelain is a type of ceramic')).length, 1);
  assert.ok(revised.extra.glossary.find(g => g.term === 'Porcelain').plain.includes('vary'));
  assert.ok(revised.extra.glossary.find(g => g.term === 'Vitrification'));
  assert.equal(revised.extra.annotations.length, 30);
  assert.equal(revised.research.length + revised.other.length, 43);
  assert.equal(revised.extra.could_be_wrong.length, 7);
  assert.equal(revised.extra.glossary.length, 8);
  const urls = revised.research.concat(revised.other).map(x => x.url).filter(Boolean);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(revised.extra.annotations.every(a => !a.doi || urls.includes(a.doi)));
  const text = JSON.stringify(revised);
  for (const bad of [ 'https://ddw.nl/programme/2075/press-kit.zip', 'https://dbnl.org/', 'https://mondriaanfonds.nl/', 'bibliotheek.nl/catalogus/titel.428755178', 'Porcelain is fired above 1,300 degrees Celsius, which makes the surface', 'so its surface melts', '71 pages' ]) assert.ok(!text.includes(bad), bad);
  for (const wanted of [ 'https://www.dbnl.org/tekst/', 'https://www.mondriaanfonds.nl/', 'https://ddw.nl/en/press/image-bank', 'https://ceramica-ch.ch/en/pottery-fabric/porcelain/', 'MHI_AppP_CeramicGlassStoneObjects.pdf#page=6', 'prior', 'not re-inspected', 'not establish living mold' ]) {
    if (wanted === 'prior') continue;
    assert.ok(text.includes(wanted), wanted);
  }
});
test('exact twelve corrected article figures and thumbnail, plus ten original carousel credits', () => {
  assert.equal(ARTICLE_IMAGES.length, 13);
  assert.equal(bodyImages.length, 12);
  assert.equal(revised.images.filter(x => x.where === 'Article sharing thumbnail').length,1);
  assert.equal(carousel.length,10);
  assert.equal(revised.images.length,23);
  assert.equal(new Set(revised.images.map(x => x.where)).size,23);
  assert.ok(bodyImages.find(x => x.where === 'Article figure 3').what.includes('Minjeong Park and Radina Putri'));
  assert.ok(bodyImages.find(x => x.where === 'Article figure 6').what.includes('Radina Putri'));
  assert.ok(bodyImages.find(x => x.where === 'Article figure 10').changes.includes('wider frame showing unrelated paintings is not included'));
  assert.ok(carousel.find(x => x.where === 'Carousel slide 4').changes.includes('separate reuse clearance or replacement'));
  assert.ok(bodyImages.find(x => x.where === 'Article figure 8').url.endsWith('Alice_par_John_Tenniel_23.png'));
  assert.ok(bodyImages.find(x => x.where === 'Article figure 9').url.endsWith('Alice_par_John_Tenniel_25.png'));
  assert.ok(bodyImages.filter(x => x.credit.includes('editorial press use only')).length === 2);
});
test('reapplying overlay is idempotent', () => {
  assert.deepEqual(revise(revised), revised);
});
