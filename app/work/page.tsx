import type { Metadata } from "next";
import Link from "next/link";
import { CanonicalPage } from "../../components/canonical-page";
import { projects } from "../../lib/portfolio";
import { isReleased, pieceId } from "../../lib/releases";
import aanFashionSources from "../../data/sources-aan-f.json";
import iooFashionSources from "../../data/sources-ioo-fashion.json";
import { builds, inventoryGeneratedAt, populatedCategories, projectCountLine } from "../../lib/builds";

export const metadata: Metadata = {
  alternates: { canonical: "/work" },
  title: "Selected Work",
  description: "My case studies and live tools: research, guides, proposals and working projects.",
};

// Each spotlight depends on the existing source record and its release status.
const fashionSourceRecords = { "aan-f": aanFashionSources.posts, "ioo-fashion": iooFashionSources.posts };
const fashionExamples = [
  {
    account: "aan-f", slug: "aan-f-003",
    title: "Sensory Textile Field Map", label: "Sensory observation tool",
    description: "Record how a garment feels in a specific setting and make a personal observation card. The tool does not make health assessments.",
    tool: "https://ask-a-neuroscientist-fashion.vercel.app/lab/textile-sensory-map/",
  },
  {
    account: "ioo-fashion", slug: "co03",
    title: "Runway Image Rights Envelope", label: "Image permissions worksheet",
    description: "Record the source of a fashion image, its intended use, and any permissions that still need checking. The worksheet does not clear an image for release.",
    tool: "https://institutions-of-one-fashion.vercel.app/tools#co03-tool",
  },
] as const;

export default function Page() {
  const publishedFashionExamples = fashionExamples.filter(example =>
    isReleased(pieceId(example.account, example.slug)) &&
    fashionSourceRecords[example.account].some(post =>
      post.slug === example.slug && post.other.some(link => link.url === example.tool),
    ),
  );
  const inventoryDate = new Intl.DateTimeFormat("en-US", {
    month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
  }).format(new Date(inventoryGeneratedAt));

  return <CanonicalPage>
    <header className="canonicalSubhero shell">
      <p className="eyebrow">Selected Work</p>
      <h1>See the problem.<br/><em>See what I made.</em></h1>
      <p>Every case study starts with a question I couldn’t leave alone. Each one shows the question, what I made and where it stands today, and links to the live site.</p>
      <div className="canonicalActions">
        <Link className="button" href="#primary-cases">Start with the case studies →</Link>
        <Link className="button secondary" href="/selected-work">Browse six selected works →</Link>
        <Link className="button secondary" href="#build-atlas">Browse all the tools and guides →</Link>
        {publishedFashionExamples.length > 0 && <Link className="textlink" href="#fashion-tools">Try the fashion research tools →</Link>}
        <Link className="button secondary" href="/writing">Read my published writing →</Link>
      </div>
    </header>
    <section id="primary-cases" className="canonicalSection shell">
      <div className="canonicalSectionHead">
        <div><p className="eyebrow">Case studies</p><h2>How I got from the question<br/>to the result</h2></div>
        
      </div>
      <div className="canonicalCards">
        {/* Event coverage case study (RN, Dec 10, 2026: "Give DDW its own page"). */}
        <article>
          <p className="eyebrow">Event coverage · Dutch Design Week 2026</p>
          <h2>I filmed three days of Dutch Design Week</h2><p>Field footage, maker interviews and posts for two brands, with films next. Every claim sourced.</p>
          <div className="atlasActions"><Link href="/work/ddw-2026">Read the case study →</Link></div>
        </article>
        {projects.map(project => <article key={project.slug}>
        <p className="eyebrow">{project.kind} · {project.status}</p>
        <h2>{project.shortTitle}</h2><p>{project.thesis}</p>
        <div className="atlasActions">
          <Link href={`/work/${project.slug}`}>Read the case study →</Link>
          {project.live && <a href={project.live} target="_blank" rel="noreferrer">Open live build ↗</a>}
        </div>
      </article>)}</div>
    </section>
    {publishedFashionExamples.length > 0 && <section id="fashion-tools" className="canonicalSection shell" aria-labelledby="fashion-tools-title">
      <div className="canonicalSectionHead">
        <div><p className="eyebrow">Fashion research in use</p><h2 id="fashion-tools-title">Try the tools behind the work</h2></div>
      </div>
      <div className="canonicalCards">{publishedFashionExamples.map(example => <article key={example.slug}>
        <p className="eyebrow">{example.label}</p>
        <h3>{example.title}</h3>
        <p>{example.description}</p>
        <div className="atlasActions">
          <a href={example.tool}>Open the {example.title}</a>
          <Link href={`/sources/${example.account}/${example.slug}`}>See sources for the {example.title}</Link>
        </div>
      </article>)}</div>
    </section>}
    <section id="build-atlas" className="canonicalBand">
      <div className="shell">
        <div className="canonicalSectionHead">
          <div><p className="eyebrow">Tools and guides</p><h2>Every tool, guide, course<br/>and experiment I’ve built</h2></div>
          <p>{projectCountLine}.</p>
        </div>
        <p className="rosterNote">Browse the individual works below, including proposals, prototypes and maintained resources. Each card retains the status from its project record and opens a fuller account with its own site link. The inventory was generated on {inventoryDate}; it is a dated record, not a claim that every deployment was checked today. Private work and excluded projects remain outside this public gallery.</p>
        <nav className="workCollectionLinks workCategoryLinks" aria-label="Work gallery categories">
          {populatedCategories.map(category => <Link href={`#gallery-${category.id}`} key={category.id}>
            {category.title}<span>{category.builds.length} {category.builds.length === 1 ? "entry" : "entries"}</span>
          </Link>)}
        </nav>
        <div className="canonicalActions"><Link className="button" href="/builds">See the full list with details →</Link></div>
      </div>
    </section>
    {populatedCategories.map(category => <section id={`gallery-${category.id}`} className="canonicalSection shell" key={category.id} aria-labelledby={`gallery-title-${category.id}`}>
      <div className="canonicalSectionHead">
        <div><p className="eyebrow">{category.builds.length} {category.builds.length === 1 ? "entry" : "entries"}</p><h2 id={`gallery-title-${category.id}`}>{category.title}</h2></div>
        <p>{category.blurb}</p>
      </div>
      <div className="canonicalCards">{category.builds.map(build => <article key={build.repo}>
        <p className="eyebrow">{build.status}</p>
        <h2>{build.title}</h2>
        <p>{build.problem}</p>
        <div className="atlasActions">
          <Link href={`/builds/${build.repo}`}>Open the project →</Link>
          {!build.linkHeld && build.live && (
            <a href={build.live} target="_blank" rel="noreferrer">Open the build ↗</a>
          )}
        </div>
      </article>)}</div>
    </section>)}
    <section className="canonicalBand"><div className="shell">
      <div className="canonicalSectionHead"><div><p className="eyebrow">More to explore</p><h2>Read the writing, or see ideas in progress.</h2></div></div>
      <div className="canonicalActions">
        <Link className="button" href="/writing">Published writing →</Link>
        <Link className="button secondary" href="/ideas">Ideas in progress →</Link>
        <Link className="button secondary" href="/initiatives">Initiatives →</Link>
        <Link className="button secondary" href="/explore">Search everything →</Link>
      </div>
    </div></section>
  </CanonicalPage>;
}
