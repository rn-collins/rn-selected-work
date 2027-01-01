import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DDW_PUBLIC_PATHWAYS as paths } from '../lib/ddw-public-pathways.ts';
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
  assert.equal(selection.stats.shown, 232);
});
