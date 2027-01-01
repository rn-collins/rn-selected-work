// Run against the exact captured upstream fixture with Node 22.6+:
// node --experimental-strip-types --test tests/off-world-source-revision.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { applyOffWorldSourceRevision as revise, ARTICLE_IMAGES, ARTICLE_MEDIA_IDS, OFF_WORLD_ID, OFF_WORLD_PUBLICATION_DATE } from '../lib/off-world-source-revision.ts';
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
test('current claims, eight annotated current sources and separated background', () => {
  assert.equal(revised.extra.claims.length, 9);
  assert.equal(revised.extra.annotations.length, 8);
  assert.equal(revised.research.length, 8);
  assert.equal(revised.other.length, 35);
  assert.equal(revised.extra.could_be_wrong.length, 5);
  assert.equal(revised.extra.glossary.length, 8);
  assert.ok(revised.extra.glossary.find(g => g.term === 'Porcelain').plain.includes('vary'));
  assert.ok(revised.extra.glossary.find(g => g.term === 'Vitrification'));
  const urls = revised.research.concat(revised.other).map(x => x.url).filter(Boolean);
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(revised.extra.annotations.every(a => revised.research.some(r => r.url === a.doi)));
  assert.ok(revised.other.every(r => r.label.startsWith('Earlier research / related reading: ')));
  const text = JSON.stringify(revised);
  for (const bad of [ 'https://ddw.nl/programme/2075/press-kit.zip', 'https://dbnl.org/', 'https://mondriaanfonds.nl/', 'bibliotheek.nl/catalogus/titel.428755178', 'Porcelain is fired above 1,300 degrees Celsius, which makes the surface', 'so its surface melts', '71 pages', 'on tape' ]) assert.ok(!text.includes(bad), bad);
  for (const wanted of [ 'December 4, 2026', 'https://pubmed.ncbi.nlm.nih.gov/2672802/', 'https://www.dbnl.org/tekst/', 'https://www.mondriaanfonds.nl/', 'https://ddw.nl/en/press/image-bank', 'https://ceramica-ch.ch/en/pottery-fabric/porcelain/', 'MHI_AppP_CeramicGlassStoneObjects.pdf#page=6', 'correspondence kept private', 'raw interview and the full exhibition checklist were unavailable', '26 U.S. states' ]) assert.ok(text.includes(wanted), wanted);
  assert.ok(!revised.extra.claims.some(c => /work list|plinth label|mold glaze|1,300|10\/6|43 of 100/i.test(c.claim)));
});
test('exact five original article figures and matching thumbnail, plus ten original carousel credits', () => {
  assert.deepEqual(ARTICLE_MEDIA_IDS, [
    'dcc7d754-1474-4d53-bf95-42d10949bcca', 'aa204b39-7ecb-433d-a8b3-9e1890a76741',
    'a14e4339-9566-41e0-b76e-48478299ac7e', '7f669086-72df-4dae-bed7-174704a7090c',
    '02c841f9-54b4-46bc-9fa1-15331b30c2b6',
  ]);
  assert.equal(ARTICLE_IMAGES.length, 6);
  assert.equal(bodyImages.length, 5);
  assert.equal(revised.images.filter(x => x.where === 'Article sharing thumbnail').length,1);
  assert.equal(carousel.length,10);
  assert.equal(revised.images.length,16);
  assert.equal(new Set(revised.images.map(x => x.where)).size,16);
  assert.deepEqual(bodyImages.map(x => x.what), [
    'Galerie Nasty Alice, Eindhoven, October 19, 2026.',
    'Minjeong Park’s ceramic hat at OFF WORLD, October 19, 2026.',
    'The OFF WORLD installation by Minjeong Park and Radina Putri, October 19, 2026.',
    'A pale-blue jug and smaller mottled vessels at OFF WORLD, October 19, 2026.',
    'A green ceramic disc with a central opening at OFF WORLD, October 19, 2026.',
  ]);
  assert.ok(bodyImages.find(x => x.where === 'Article figure 2').changes.includes('wider frame showing unrelated paintings is not included'));
  assert.ok(bodyImages.find(x => x.where === 'Article figure 4').changes.includes('Cropped frame'));
  assert.ok(bodyImages.every(x => x.credit === 'Photo: RN Collins. Editorial use only.' && !x.url));
  assert.ok(carousel.find(x => x.where === 'Carousel slide 4').changes.includes('separate reuse clearance or replacement'));
  assert.ok(revised.images.find(x => x.where === 'Article sharing thumbnail').what.includes('matches figure 1'));
});
test('reapplying overlay is idempotent', () => {
  assert.deepEqual(revise(revised), revised);
});
