'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GalleryBar } from './gallery/gallery-bar';
// The room plaque under the lime band names where you are, the way the home names its rooms (brand pass, Dec 10, 2026).
const rooms:[RegExp,string][]=[[/^\/work-with-me/,'Work with me'],[/^\/work/,'Work · case studies'],[/^\/writing/,'Writing · published work'],[/^\/archive/,'Archive · everything else'],[/^\/builds/,'Builds · live status'],[/^\/sources/,'Receipts · sources'],[/^\/p(\/|$)/,'Posts · slide by slide'],[/^\/essays/,'Essays'],[/^\/journal/,'Journal articles'],[/^\/explore/,'Search the site'],[/^\/initiatives/,'Initiatives'],[/^\/practice/,'How I work'],[/^\/ideas/,'Ideas in progress'],[/^\/contact/,'Start a conversation'],[/^\/for-organizations/,'For organizations'],[/^\/advisory/,'Advisory'],[/^\/for\//,'Made for one reader'],[/^\/field-kits/,'Field kits · my own coverage'],[/^\/gallery/,'The Gallery · every room']];
const room=(path:string)=>(rooms.find(([r])=>r.test(path))?.[1]??'RN Collins')+' · RN Collins';
export function PortfolioWayfinding({bottom=false}:{bottom?:boolean}){
 // When the hourly revalidation re-renders the home, the pathname arrives as /index, so the home is matched both ways
 // (the live home showed the old cream bar after each refresh; Dec 10, 2026).
 const raw=usePathname()||'/';const path=raw==='/index'?'/':raw;
 // The business-card hub (/links) starts at the top of a phone screen: no portfolio bar or 'Where next?' there.
 if(path==='/'||path==='/about'||path==='/links'||path==='/links/qr'||path==='/work-with-me')return null; // the home has its own gallery nav (redesign, Nov 27)
 if(bottom){const reading=/^\/(writing|journal|essays)/.test(path);const evidence=path.startsWith('/sources');const building=/^\/(builds|work|initiatives|advisory)/.test(path);const links=reading?[['See the sources','/sources'],['Explore related tools','/explore?kind=Build']]:evidence?[['Read the essays','/essays'],['Browse published writing','/writing']]:building?[['Read the case studies','/work'],['Work with me','/work-with-me']]:[['See the work','/explore'],['Get in touch','/contact']];return <aside className="portfolioNext shell" aria-label="Continue exploring"><p className="eyebrow">Where next?</p><div>{links.filter(([,h])=>h!==path).map(([t,h])=><Link key={h} href={h}>{t} →</Link>)}<Link href="/explore">Search the site →</Link></div></aside>}
 return <GalleryBar room={room(path)} current={path} />;
}
