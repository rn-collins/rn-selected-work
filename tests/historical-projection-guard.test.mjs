import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { validateHistoricalProjection } from '../scripts/check-historical-projection.mjs';
const date = new Intl.DateTimeFormat('sv-SE', {timeZone:'Pacific/Honolulu',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
function fixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'public-projection-'));
  t.after(() => fs.rmSync(dir, {recursive:true,force:true}));
  for (const file of fs.readdirSync('data')) {
    if (/^(ddw-essays|essays-(dda|ddw27|editions|makers|venues)|sources-(dda|ddw27|editions|makers|venues)|polymath-links|releases)\.json$/.test(file))
      fs.copyFileSync(path.join('data',file),path.join(dir,file));
  }
  return dir;
}
function mutate(dir, name, fn) {
  const target=path.join(dir,name);
  const data=JSON.parse(fs.readFileSync(target,'utf8'));
  fn(data);
  fs.writeFileSync(target,JSON.stringify(data));
}
test('all 110 projected records pass', t => { const d=fixture(t); const result=validateHistoricalProjection(d,date); assert.equal(result.historical,110); assert.equal(result.projected,JSON.parse(fs.readFileSync(path.join(d,'ddw-essays.json'),'utf8')).filter(r=>r.publicProjection).length); });
test('body on released record fails', t => {
  const d=fixture(t); mutate(d,'essays-dda.json',x=>{x.posts.find(r=>r.publicProjection).blocks=[{t:'p',r:[['t','test only']]}]});
  assert.throws(()=>validateHistoricalProjection(d,date),/body\/tag content/);
});
test('unopened legacy sections fail', t => {
  const d=fixture(t); mutate(d,'ddw-essays.json',x=>{x.find(r=>!r.publicProjection).sections=[{body:'test only'}]});
  assert.throws(()=>validateHistoricalProjection(d,date),/body\/tag content/);
});
test('unopened source notes fail', t => {
  const d=fixture(t); mutate(d,'sources-ddw27.json',x=>{x.posts.find(r=>!r.publicProjection).research=[{label:'test only',url:'https://example.com/'}]});
  assert.throws(()=>validateHistoricalProjection(d,date),/unopened metadata/);
});
test('unmarked data fails', t => {
  const d=fixture(t); mutate(d,'essays-editions.json',x=>{delete x.posts[0].publicProjection});
  assert.throws(()=>validateHistoricalProjection(d,date),/fields/);
});
test('unknown notes field fails', t => {
  const d=fixture(t); mutate(d,'sources-editions.json',x=>{x.posts[0].notes='test only'});
  assert.throws(()=>validateHistoricalProjection(d,date),/fields/);
});
test('inconsistent release gates fail', t => {
  const d=fixture(t); mutate(d,'essays-editions.json',x=>{x.posts[0].publicProjection=!x.posts[0].publicProjection});
  assert.throws(()=>validateHistoricalProjection(d,date),/inconsistent projection marker/);
});
test('held/in-future projection fails before display', t => {
  const d=fixture(t);
  mutate(d,'releases.json',x=>{x.pieces.find(r=>r.id==='dda/d2017').hold=true;});
  assert.throws(()=>validateHistoricalProjection(d,date),/opens before release or despite hold/);
});
test('canonical publication link needed for displayed record', t => {
  const d=fixture(t); mutate(d,'polymath-links.json',x=>{delete x.links['dda/d2017']});
  assert.throws(()=>validateHistoricalProjection(d,date),/canonical public link/);
});
test('unknown fields inside public sources fail', t => {
  const d=fixture(t); mutate(d,'sources-makers.json',x=>{x.posts.find(r=>r.publicProjection).research[0].notes='test only'});
  assert.throws(()=>validateHistoricalProjection(d,date),/fields/);
});
// Sources-only records (Jan 2, 2027): title, sources and image credits open on the release date; the article stays held.
const so = (x) => x.posts.find(r => r.sourcesOnly);
test('sources-only record passes with no article link', t => { const d=fixture(t); assert.ok(validateHistoricalProjection(d,date).sourcesOnly >= 1); });
test('sources-only record may not link its article', t => {
  const d=fixture(t); mutate(d,'sources-ddw27.json',x=>{so(x).origin={kind:'article',label:'test only',url:'https://polymath-rn-collins.beehiiv.com/p/test-only'}});
  assert.throws(()=>validateHistoricalProjection(d,date),/must not link its article/);
});
test('sources-only record may not carry a publication link', t => {
  const d=fixture(t); const id=JSON.parse(fs.readFileSync(path.join(d,'sources-ddw27.json'),'utf8')).posts.find(r=>r.sourcesOnly).slug;
  mutate(d,'polymath-links.json',x=>{x.links['ddw27/'+id]='https://polymath-rn-collins.beehiiv.com/p/test-only'});
  assert.throws(()=>validateHistoricalProjection(d,date),/has a publication link/);
});
test('sources-only record may not name The Polymath in its sources', t => {
  const d=fixture(t); mutate(d,'sources-ddw27.json',x=>{so(x).other.push({label:'test only',url:'https://polymath-rn-collins.beehiiv.com/p/test-only'})});
  assert.throws(()=>validateHistoricalProjection(d,date),/links The Polymath/);
});
test('held sources-only record fails', t => {
  const d=fixture(t); const id=JSON.parse(fs.readFileSync(path.join(d,'sources-ddw27.json'),'utf8')).posts.find(r=>r.sourcesOnly).slug;
  mutate(d,'releases.json',x=>{x.pieces.find(r=>r.id==='ddw27/'+id).hold=true});
  assert.throws(()=>validateHistoricalProjection(d,date),/no release or is held/);
});
test('sources-only marker on an essay row fails', t => {
  const d=fixture(t); mutate(d,'essays-ddw27.json',x=>{x.posts[0].sourcesOnly=true});
  assert.throws(()=>validateHistoricalProjection(d,date),/fields/);
});
test('sources-only marker must be true', t => {
  const d=fixture(t); mutate(d,'sources-ddw27.json',x=>{so(x).sourcesOnly=false});
  assert.throws(()=>validateHistoricalProjection(d,date),/must be true or absent/);
});
