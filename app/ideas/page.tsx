import type { Metadata } from 'next';
import { IdeaGallery } from '../../components/ideas/gallery';
import { ideas, exhibition } from '../../lib/ideas';
export const metadata: Metadata = {
 title:'Ideas: the concept collection',
 description:'Proposals, research notes, prototypes and paused ideas by RN Collins that aren’t products yet.',
 alternates:{canonical:'/ideas'},
 openGraph:{title:'Ideas / RN Collins',description:'Proposals, research, prototypes, and paused concepts. These aren’t finished builds or named client work.',url:'/ideas'},
};
export default function IdeasPage(){return <IdeaGallery ideas={ideas} exhibition={exhibition}/>;}
