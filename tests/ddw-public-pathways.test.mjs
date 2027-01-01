import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DDW_PUBLIC_PATHWAYS as paths } from '../lib/ddw-public-pathways.ts';
import { isWithheldDdwPath, isWithheldDdwRequest } from '../lib/ddw-public-image-policy.ts';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const casePage = read('app/work/ddw-2026/page.tsx');
const archive = read('components/ddw/ddw-archive.tsx');
const css = read('app/field-kits/ddw-2026/ddw.module.css');
const archivePage = read('app/field-kits/ddw-2026/page.tsx');
test('index contains the seven verified public routes only, no owner or release-preview links', () => {
  assert.deepEqual(paths.map(x=>x.href), [
    '/work/ddw-2026','/field-kits/ddw-2026','/writing/dutch-design-week',
    'https://polymath-rn-collins.beehiiv.com/p/we-are-all-mad-here',
    '/sources/tfh/ddw26-rnc-015','/p/one-body-three-objects','https://tech-from-here-amsterdam-eindhoven.vercel.app/',
  ]);
  assert.equal(new Set(paths.map(x=>x.id)).size, paths.length);
  assert.ok(paths.every(x=>x.title && x.detail && !/login|preview|admin|draft|vercel\.app.*git-/.test(x.href)));
});
test('both public routes have related work navigation without self-links', () => {
  assert.match(casePage, /href="#published"/); assert.match(casePage, /item\.id !== "case"/);
  assert.match(archive, /href="#ddw-public-work"/); assert.match(archive, /item\.id !== "archive"/);
  assert.match(archive, /October 17–18, 2026/);
});
test('planned counts are not portrayed as released, and images and schedules remain release-gated', () => {
  assert.match(casePage, /\{lane\.length\} are publicly accessible/); assert.match(casePage, /\{aanLive\.length\} are publicly linked/);
  assert.match(casePage, /publicPosts\(\)/); assert.match(casePage, /!page\.hold/);
  assert.match(archivePage, /if \(!isReleased\(id\)\) continue/); assert.match(archivePage, /!page\.hold/);
  assert.doesNotMatch(casePage, /is set for January|Everyone I filmed agreed|Every claim has a source|Every quote is checked/);
  assert.match(casePage, /films are not yet published/i);
});
test('archive content is visible without motion or hydration; touch controls exist', () => {
  assert.match(css, /\.hero \.h1 > \* \{ opacity: 1/);
  assert.match(css, /\.room \.strip li \{ opacity: 1/);
  assert.match(css, /\.words p \{[^}]*opacity: 1/);
  assert.match(css, /\.heroWords p \{[^}]*opacity: 1/);
  assert.match(css, /\.route button \{[^}]*width: 26px; height: 26px/);
  assert.match(css, /\.route ol \{[^}]*overflow-x: auto/);
  assert.doesNotMatch(css, /hover: none[^}]+stripBar button[^}]+display: none/);
  assert.match(css, /prefers-reduced-motion/);
});
test('image dialog moves focus, traps Tab, restores focus and previous body overflow', () => {
  assert.match(archive, /closeButton\.current\?\.focus\(\)/);
  assert.match(archive, /if \(prior\?\.isConnected\) prior\.focus\(\)/);
  assert.match(archive, /document\.body\.style\.overflow = overflow/);
  assert.match(archive, /e\.key === "Tab"/);
  assert.match(archive, /e\.key === "Escape"/);
  assert.match(archive, /role="dialog" aria-modal="true"/);
  assert.match(archive, /setIndex=\{setViewerIndex\}/);
});

// The public selection is intentionally detached from complete source assets.
// This checks presentation consistency, not underlying static-file access.
test('current archive selection, room counts, leads, and related-work count agree', () => {
  const selection = JSON.parse(read('data/ddw-archive.json'));
  const ids = new Set(selection.assets.map(a => a.id));
  assert.equal(selection.stats.shown, selection.assets.length);
  assert.equal(ids.size, selection.assets.length);
  assert.equal(selection.rooms.length, 14);
  for (const room of selection.rooms) {
    const photos = selection.assets.filter(a => a.room === room.key);
    assert.equal(room.count, photos.length);
    assert.ok(photos.some(a => a.id === room.lead));
  }
  assert.equal(selection.rooms.reduce((n, r) => n + r.count, 0), selection.stats.shown);
  assert.match(paths.find(x => x.id === 'archive').detail, new RegExp('^' + selection.stats.shown + ' photographs'));
  assert.equal(selection.stats.shown, 228);
});

// Rights-limited derivatives preserve stable photo IDs; original files are not used in the public gallery.
test('contextual crops and work-centered room leads are the only rendered replacements', () => {
  const selection = JSON.parse(read('data/ddw-archive.json'));
  const ids = new Set(selection.assets.map(a => a.id));
  for (const id of ['D1-P-0310','D1-P-0460','D1-P-0466','D1-P-0533']) assert.ok(!ids.has(id));
  const cropped = selection.assets.filter(a => a.cropped);
  assert.equal(cropped.length, 11);
  for (const a of cropped) {
    assert.equal(a.file, a.id + '-crop.webp');
    assert.ok(a.w <= 768 && a.h <= 1024);
    assert.ok(a.w < 768 || a.h < 1024);
  }
  assert.equal(selection.rooms.find(r => r.key === 'mu').lead, 'D1-P-0544');
  assert.equal(selection.rooms.find(r => r.key === 'cowboys').lead, 'D1-P-0650');
  assert.match(archive, /asset.file \?\?/);
  assert.doesNotMatch(archive, /pic\([^,]+\.id,/);
  assert.match(casePage, /biodesign-warehouse-crop\.jpg/);
  assert.match(casePage, /eline-laauwen-glass-brace-crop\.jpg/);
  assert.doesNotMatch(casePage, /biodesign-warehouse\.jpg|eline-laauwen-glass-brace\.jpg/);
});

test('current-delivery restriction covers all 44 known original gallery assets and both case originals, but no current selection', () => {
  const selection = JSON.parse(read('data/ddw-archive.json'));
  const base = 'https://rn-selected-work.vercel.app';
  const allIds = ["D1-P-0066", "D1-P-0071", "D1-P-0072", "D1-P-0087", "D1-P-0135", "D1-P-0200", "D1-P-0203", "D1-P-0209", "D1-P-0217", "D1-P-0233", "D1-P-0234", "D1-P-0239", "D1-P-0244", "D1-P-0252", "D1-P-0256", "D1-P-0280", "D1-P-0310", "D1-P-0400", "D1-P-0435", "D1-P-0444", "D1-P-0460", "D1-P-0462", "D1-P-0466", "D1-P-0467", "D1-P-0471", "D1-P-0474", "D1-P-0507", "D1-P-0510", "D1-P-0533", "D1-P-0553", "D1-P-0562", "D1-P-0585", "D1-P-0595", "D1-P-0622", "D1-P-0628", "D1-P-0631", "D1-P-0644", "D1-P-0650", "D2-P-0138", "D2-P-0150", "D2-P-0156", "D2-P-0168", "D2-P-0359", "D2-P-0368"];
  const denied = [...allIds.flatMap(id => [`/field-kits/ddw-2026/${id}.webp`, `/field-kits/ddw-2026/t/${id}.webp`]), '/work/ddw-2026/biodesign-warehouse.jpg', '/work/ddw-2026/eline-laauwen-glass-brace.jpg'];
  assert.equal(denied.length, 90);
  for (const path of denied) {
    assert.ok(isWithheldDdwPath(path));
    assert.ok(isWithheldDdwRequest(base + path + '?v=1'));
    assert.ok(isWithheldDdwRequest(base + '/_next/image?url=' + encodeURIComponent(path) + '&w=640&q=75'));
    assert.ok(isWithheldDdwRequest(base + '/_next/image?url=' + encodeURIComponent(base + path) + '&w=640&q=75'));
  }
  assert.ok(isWithheldDdwRequest(base + '/field-kits/ddw-2026/D1%2DP%2D0310.webp'));
  for (const a of selection.assets) {
    const path = '/field-kits/ddw-2026/' + (a.file ?? a.id + '.webp');
    assert.ok(!isWithheldDdwPath(path));
    assert.ok(!isWithheldDdwRequest(base + '/_next/image?url=' + encodeURIComponent(path) + '&w=640&q=75'));
  }
  for (const path of ['/field-kits/ddw-2026','/work/ddw-2026','/work/ddw-2026/novya-flask.jpg','/work/ddw-2026/biodesign-warehouse-crop.jpg','/work/ddw-2026/eline-laauwen-glass-brace-crop.jpg','/sources/tfh/ddw26-rnc-015','/writing/dutch-design-week']) assert.ok(!isWithheldDdwRequest(base + path));
  assert.ok(!isWithheldDdwRequest(base + '/_next/image?url=' + encodeURIComponent('https://example.com/field-kits/ddw-2026/D1-P-0310.webp')));
});

test('verified work credits remain separate from photo authorship and do not change the selection', () => {
  const selection = JSON.parse(read('data/ddw-archive.json'));
  const credits = selection.assets.filter(a => a.workCredit);
  assert.equal(credits.length, 40);
  assert.equal(selection.stats.shown, 228);
  const credit = id => credits.find(a => a.id === id)?.workCredit;
  assert.match(credit('D1-P-0456'), /Judith Sanders/);
  assert.match(credit('D2-P-0665'), /Atelier Nori.*Atelier Fig/);
  assert.match(credit('D2-P-0332'), /Foreground stool: Fray.*Annick de Waal/);
  assert.match(credit('D2-P-0345'), /Exhibition label:.*traditional/);
  assert.match(credit('D2-P-0434'), /REWOVEN.*Academy of Design.*local designers and makers/);
  assert.equal(credit('D2-P-0281'), undefined);
  assert.match(archive, /a.workCredit/);
  assert.match(archive, /Photo: RN Collins/);
  assert.match(casePage, /Atelier Nori’s breakfast/);
  assert.ok(credits.every(a=>typeof a.workCredit === 'string' && !/private correspondence|consent|permission|@.*\.com|https:\/\//.test(a.workCredit)));
});
