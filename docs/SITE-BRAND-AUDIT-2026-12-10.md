# RN Selected Work: one brand on every page (Dec 10, 2026)

RN, Dec 10: "how come my work site is so fucking different on each page like the homepage is a completely different
brand than the work, writing, archive, etc pages and i hate the for organizations page and the start a conversation
pages that needs complete review of copy as well creative design like all the other site pages except for home page"

Branch `brand-unify-2026-12-10`, preview only. Nothing merges or goes to production without RN's yes.

## 1. What was checked

28 routes, each at 390 px (phone) and 1280 px (desktop), on the live site before and on the branch after:
`/`, `/work`, `/work/ask-a-neuroscientist`, `/writing`, `/writing/dutch-design-week`, a Journal of Biophilic Design
article, `/archive`, `/about`, `/for-organizations`, `/contact`, `/work-with-me`, `/connect`, `/essays`, `/sources`,
`/sources/kbyg/kb17`, `/p`, a `/p/<slug>` post, `/builds`, a `/builds/<repo>` page, `/initiatives`,
`/initiatives/aloha-ai`, `/practice`, `/ideas`, `/explore`, `/advisory/aloha-intelligence-institute`, `/journal`,
`/links`, `/for/culturalyst`. The two rewritten pages are full-length screenshots, kept in
`docs/brand-audit-2026-12-10/` (`<page>-before-<width>.jpg`, `<page>-after-<width>.jpg`). The rest sit in the studio
scratchpad and are re-shot on the Vercel preview.

## 2. Tokens and components: home compared with the inner pages (before)

| Part | Home (`components/gallery`, `app/gallery.css`) | Inner pages (`app/globals.css`, page modules) |
|---|---|---|
| Colours | ink `#17251d`, paper `#f3efe4`, lime `#d9ff4f`, blue `#abc9ff`, coral `#ff826d`, REC red `#ff3b2f` | same ink and paper, plus old red accents `#9c3d2f`, `#db5c48`, `#df5d48` on headlines, numbers and links |
| Headlines | Playfair Display 800, second voice italic 400 | Playfair Display 400 to 500, thin, second line red italic |
| Ledes | Inter 600 | Playfair body copy (`.bigcopy`, `.thesis`, ledes) |
| Labels | mono plaques: ink with paper text, room name in lime ("ROOM 4 · THE RABBIT HOLE") | tiny Inter 800 caps eyebrows with no box |
| Buttons | lime fill, 3 px ink border, hard ink shadow, sentence case | dark ink pill or outlined box, 12 px |
| Navigation | lime band: italic logo with coral star, dashed mono tickets, ink "Work with me" | cream bar "RN / Selected Works", plus a second "RN↗" nav on several pages |
| Frame | TV screen with REC dot, timecode, scanlines | none |
| Tape | ink band with a lime mono crawl | none |
| Cards | paper with 3 px ink border and 8 px hard shadow; white placards with italic Playfair titles and mono meta | hairline grids |
| Numbers | mono, timecode style | Playfair numerals in red |
| Motion | reveal, REC blink, tape crawl; all off under reduced motion | none |
| Themes | light only | light, except `/work-with-me`, whose dark tokens left grey text on cream |

## 3. Off-brand elements found (before)

1. Cream top bar "RN / Selected Works" on every inner page; the home, `/about` and `/work-with-me` had the lime band.
2. A second, older nav ("RN↗ · Work · Writing") under the bar on `/archive`, `/writing`, `/connect`, `/advisory/*`,
   `/work/<slug>`, `/for/culturalyst/*`.
3. Red italic second lines on `/work`, `/writing`, `/archive`, `/builds`, `/practice`, `/initiatives`, `/explore`,
   `/for-organizations`, `/contact`, `/connect`, `/about` (red on top of the lime highlighter).
4. Thin Playfair 400 to 500 headings and titles on every inner page and the sources, posts, essays, journal and DDW
   modules.
5. Red Playfair numerals (`.stageList`, `.collectionIndex`, `.collectionHead`) and red links (`.atlasActions`).
6. Dark pill buttons (`.button`) and outlined boxes instead of the lime hard-shadow button.
7. Unboxed eyebrows instead of mono plaques.
8. Hairline card grids instead of ink-bordered cards.
9. "Where next?" and the footer in a different type system from the home.
10. `/work-with-me` in dark mode: light grey text on cream.
11. `/for-organizations`: no offer, no price, no "strategy, content, operations", abstract copy ("a gap, hidden constraint
    or missed opportunity"), headline about "what is actually happening".
12. `/contact`: a heading built as a question, four stacked questions, no reply time, two equal-weight routes.
13. Copy: "systems", "gallery connects the question" on `/work`; "located publication records", "the total counts
    records" on `/writing` (the word "record" is banned in brand copy); "Return to selected work" on five pages; em
    dashes and "genuinely" on the Culturalyst pages.

## 4. What changed

- **One stylesheet for the brand:** `app/brand.css`, imported in `app/layout.tsx` after `globals.css`. Tokens
  (`--rb-*`), the lime band (moved from `gallery-skin.css`), and shared parts `.rb-plaque`, `.rb-btn`, `.rb-card`,
  `.rb-label`, `.rb-tape`, `.rb-frame` with `.rb-rec` and `.rb-tc`, `.rb-hl`, plus page sections `.rb-sec`
  (paper, lime, blue, ink). React parts: `components/brand/brand-parts.tsx` (`Tape`, `RecFrame`, `Plaque`).
- **Every inner page gets the home's lime band** with a room plaque ("WORK · CASE STUDIES · RN COLLINS") and the
  current page marked (`components/portfolio-wayfinding.tsx`, `components/gallery/gallery-bar.tsx`). The old second
  nav is hidden where the band shows.
- **Type and colour rules rewritten in place** by `scripts/brand_unify_css.py` (run once, idempotent): Playfair
  headings to 800, Playfair body copy to Inter 600, Playfair counters to Plex Mono, the three reds to ink. It never
  opens `app/gallery.css` and skips the three class names the home shares with `globals.css` (`.nav`, `.note`,
  `.lede`) and the site-wide focus ring. Module titles (sources, posts, essays, journal, DDW) and the specimen page
  headings went to 800 by hand.
- **Re-skin of shared classes**, scoped `html:not(:has(.gl))` so the home can't pick them up: italic second voice in
  ink on the lime highlighter (lime on dark surfaces), eyebrows as mono plaques, `.button` as the lime hard-shadow
  button, ink-bordered cards, mono step numbers, dashed mono tags, "Where next?" as a lime band with dashed tickets,
  footer headline 800 with a lime top rule.
- **Home unchanged:** full-page screenshots of `/` at 390 and 1280 before and after are pixel-identical except the
  running timecode in the TV.
- **Themes:** the site is light only, like the home. `/work-with-me` is pinned to its light tokens in dark mode.
- **Content kept:** every page's content, sources, release dates and holds are untouched (no data files or release
  logic changed). The Culturalyst example and the professional-limits lines carry into the new `/for-organizations`.

## 5. Desk findings and sign-off (desks acted before each choice)

**1 Brand and creative direction (lead).** The home is the brand; the inner pages inherit its parts rather than a new
look. One accent at a time per section, as the home does: lime, blue or ink bands alternate. Playfair stays the display
face (brand book section 2), now at the home's 800. Signed: brand desk, Dec 10.

**2 Art direction and design.** The rewritten pages open in the REC frame on the lime lobby, then the tape, then
numbered room plaques (01 to 05), the same rhythm as the home's rooms. Cards are the home's AMA cards; the Culturalyst
example is the home's white placard. Signed: design desk, Dec 10.

**5 Copy.** Both pages rewritten in RN's "I", hook first, each line set up by the one before. Her own lines are reused
where they exist (the bio line, the Dec 10 client line, "I build in the open", "I write a lot"). Anti-AI-tell audit on
all new copy: no em dashes, no hard-ban words, no "not X, it's Y", no question-as-subheader in the H2s, button labels in
sentence case that say what happens. Signed: copy desk, Dec 10.

**9 Web and SEO.** New titles and descriptions on both pages, canonical kept. `next build` passes, including the favicon check on 1,335 pages and the
legal-name check. Signed: web desk, Dec 10.

**12 Legal and accessibility.** Contrast: ink on lime 13.9:1, ink on paper 13.9:1, ink on blue 9.5:1, lime on ink
13.9:1, mono meta `#4b554d` on blue 4.6:1 and on paper 6.8:1. Lime is never used as text on cream (1.0:1); it is
a background behind ink text, or text on ink. Focus: 3 px ink outline plus a coral ring, visible on every surface.
Motion: the tape and REC blink stop under `prefers-reduced-motion`. The tape's moving copy is hidden from screen
readers and its words are read once. No email, phone or legal name on either page. Signed: legal and accessibility
desk, Dec 10.

**8 Growth and conversion.** Each rewritten page has one primary action, repeated at the top and the end: "Tell me
about your project" on `/for-organizations`, "Message me on Instagram" on `/contact`. Price appears before the ask, so
the reader self-qualifies. Signed: growth desk, Dec 10.

**10 Partnerships and revenue.** Every price is a Dec 1 media kit line: strategy session $450, advisory retainer
$2,000 a month, launch bundle $3,500, AI integration as your COO $3,500 setup then $2,000 a month, sites from $2,500
(resource page), "Most projects start at $3,000". No euro menu, no Oct 1 kit. The process steps are the kit's own.
Signed: revenue desk, Dec 10.

**13 Strategy.** "Strategy, content, operations" leads, matching the Dec 10 client line and the "Storytelling
strategist" title. The contact route stays as decided: Instagram DMs first, LinkedIn for introductions; the email rows
on `/work-with-me` (RN's Nov 28 and Dec 1 choices) are untouched. Signed: strategy desk, Dec 10.

**3 Photo.** No new images. Existing site previews, portraits and slide images are unchanged. Signed: photo desk, Dec 10.

**7 Social.** Link cards: on the first preview both rewritten pages had no `og:image`, because a page-level
`openGraph` replaces the root one. Both now name the site card (`/opengraph-image.png`, the lime REC frame) for Open
Graph and X/Bluesky cards; checked on the second preview. Signed: social desk, Dec 10.

## 6. For RN to check (not on the live page)

- [RN to check] `/work` lede: "Every case study starts with a question I couldn’t leave alone." It paraphrases the
  About headline ("I follow a question wherever it leads") but is new wording about you.
- [RN to check] `/for-organizations` hero: "Your team knows more than your feed shows." New hook.
- Done (RN, Dec 10): `/contact` hero is now RN's own pick, word for word: "Bring me the idea, the project or the
  problem. I’ll tell you how I’d make it." See 6c.
- [RN to check] `/contact` lede and meta description (6c): new wording that lists what you take on (projects,
  collaborations, paid content partnerships, talks, classes, problems).
- [RN to check] `/contact` "Four answers" (6c): "What is it?", "Who’s it for?", "Why now?", "What do you have so far?"
  and their one-line answers. New wording.
- [RN to check] `/contact` step 2 now ends "and how I’d make it", echoing your hero.
- [RN to check] `/for-organizations` "Not a fit" card: "who should build it" became "you have someone to build it",
  so a reader who arrives with a clear project still reads as a fit.
- [RN to check] `/for-organizations` strategy card: "Want me in your corner every month?" New line framing the
  advisory retainer.
- [RN to check] Client line on `/for-organizations` (Dec 10 wording). Placement rules keep it off sources and essay
  pages only, so this page is allowed, but site pages have not carried it before.

## 6b. Links in the top nav (RN, Dec 10, 2026)

RN: "should we have the links page linked at the top too? as that as my handles and media kit right". Desk 9 put
"Links" just before "Work with me" on every page, the home included (the home's nav is the only home change):
Work, Writing, About, Archive, (Sound off on the home), Links, Work with me. At 390 px the home nav still wraps to three
rows and the inner-page band to two, the same height as before. Desk 2: /links was already in the brand look (lime
header, italic Playfair logo, mono plaques, dashed tickets, ink-bordered cards, home colours only), so it was not
re-skinned; its content and email rows are unchanged. Signed: web, art direction and growth desks, Dec 10.

## 6c. /contact for every kind of ask (RN, Dec 10, 2026)

RN, on the old hero "Send me what’s stuck. You’ll get a straight answer.": "that limits hat i can do". She picked
the replacement, word for word: "Bring me the idea, the project or the problem. I'll tell you how I'd make it." The
page now welcomes new projects and ideas, collaborations, paid content partnerships and pitches, speaking and
teaching, and problems. The contact route is unchanged: Instagram DMs first, then LinkedIn.

New `/contact` copy:

- Hero (two voices kept: plain first sentence, italic second on the lime highlighter): "Bring me the idea, the project
  or the problem. *I’ll tell you how I’d make it.*"
- Lede: "A new project, a collaboration, a paid content partnership, a talk or a class, or something that won’t move.
  You don’t need a brief or a budget yet. Tell me what it is, who it’s for and why now."
- Meta description: "Bring me the idea, the project or the problem. A new project, a collaboration, a paid content
  partnership, a talk or a class. DMs are open on Instagram and LinkedIn, and I reply within 5 business days."
- Section 01 lede: "Have a brief, a deck or a pitch already? Send it too."
- Four answers:
  - What is it? An idea, a project, a partnership, a talk, a class or a problem, in your own words.
  - Who’s it for? Your organization, your audience, a room of students or the people you want to reach.
  - Why now? A launch, an event, a date on the calendar, or something that changed.
  - What do you have so far? Notes, research, a budget range, a first try, or nothing yet. It tells me where to start.
- Step 2: "If I am, we talk for 20 minutes. We find the story worth telling and how I’d make it."
- Unchanged: the ticker (including "Fit or not, you’ll know"), "Four answers and you’re done.", steps 1, 3 and 4, the
  reach rows and the "Look first" section.

`/for-organizations`: checked line by line for problem-only framing. One change, in the "Not a fit" card: "You
already know exactly what to build and who should build it" became "You already know exactly what to build and you
have someone to build it", because the old line could turn away someone who arrives with a defined project. Prices,
offers and every other line unchanged ("in a room" already covers talks).

Seen but not changed (outside this request): `/connect` still asks "what keeps happening, who it affects, why it
matters now and what you’ve tried" and says "A brief is a guess about the problem". The `/contact` after-screenshots
in `docs/brand-audit-2026-12-10/` predate this change; the new ones were shot on the preview.

**5 Copy.** RN's hero used word for word, apostrophes set curly to match the page. Every new line is in RN's "I",
plain spoken English, and names her range in the reader's terms. Anti-AI-tell check: no em or en dashes, no
exclamation points, no "not X, it's Y", no "record", no hard-ban words. No email, phone or legal name. Signed: copy
desk, Dec 10.

**13 Strategy.** The page now matches the "Storytelling strategist" title and the client line ("strategy, content,
operations"): problems are one door of five. Paid content partnerships sit in the lede and the first answer, so pitches
land on the same route as client work. Route unchanged: Instagram first, LinkedIn second; no new channel. Signed:
strategy desk, Dec 10.

**2 Art direction.** The two-voice hero is kept: the plain Playfair 800 sentence, then the italic second voice on the
lime highlighter. The longer first sentence was checked at 390 px and 1280 px on the preview for wrapping and for the
highlighter breaking cleanly across lines. Cards stay four, so the grid is unchanged. Signed: art direction desk, Dec 10.

**9 Web.** Title and canonical unchanged; the description (also the Open Graph and X/Bluesky card text) is rewritten
to the new hero. The Vercel preview build passes, including the favicon and legal-name checks. Signed: web desk,
Dec 10.

## 6d. Merged and live (RN, Dec 10, 2026)

RN's answers, in chat on Dec 10:

- Merge: "Yes, merge it (Recommended)", for PR #43, "One brand on every page".
- `/connect`: "Point it to /contact (Recommended)".

**9 Web.** `/connect` is now a permanent redirect (308) to `/contact` in `vercel.json` (commit `02d5980`). The old
page, its sitemap entry and its wayfinding label are removed; it had no sub-paths and nothing on the site linked to
it. This closes the "Seen but not changed" note in 6c. PR #43 was merged into main with a merge commit (`eeb3a70`),
and Vercel deployed it to production on its own. Checked on https://rn-selected-work.vercel.app: `/`, `/work`,
`/writing`, `/about`, `/archive`, `/links`, `/contact`, `/for-organizations` and `/work-with-me` return 200,
`/connect` lands on `/contact`, Links is in the top nav, and the `/contact` hero reads "Bring me the idea, the project
or the problem." `/sources/polymath/pm-rnc-09` returns 404 until its release day (Dec 30, 2026); its data already
points to effortless-for-whom-the-paper-trail. Signed: web desk, Dec 10.

**2 Art direction.** Production home checked as full-page screenshots at 390 px and 1280 px. Signed: art direction
desk, Dec 10.

**5 Copy.** No copy changed in this step; the `/contact` copy signed in 6c is what visitors from `/connect` now read.
Signed: copy desk, Dec 10.

## 7. Left for later

- `/ideas` keeps its own dark concept-gallery design under the lime band. It is a set of RN's project titles; it was
  not redesigned.
- `/media-kit` is RN's Dec 1 kit served as its own HTML file; it was already in the gallery look and is unchanged.
- `/links` keeps its own lime business-card layout (no band, by design).
- Copy review beyond heroes and navigation on long pages (case studies, build notes, sources pages) was limited to the
  AI-tell scan; those strings come from `lib/build-notes.ts` and the sources data, which other sessions own.
- "ecosystem" stays on the Culturalyst pages: it is Culturalyst's own word for its field.
