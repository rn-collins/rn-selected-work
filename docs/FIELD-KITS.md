# Field kits (Dec 7, 2026)

RN's order (Nov 30): build field kits for MJBizCon 2026 and Dutch Design Week 2026, modeled on htw-field-kit.vercel.app, inside RN Selected Work at /field-kits/mjbizcon-2026 and /field-kits/ddw-2026.

## Where things live
- Data: `data/field-kits/<kit>.json` (sections, photos with captions and tags, clips, looks, stats).
- Page: `app/field-kits/[kit]/page.tsx`, gallery and lightbox in `components/field-kit/kit-gallery.tsx`, styles in `app/field-kits/field-kit.module.css`.
- Media: `public/field-kits/<kit>/` (1600 px WebP), `t/` (640 px grid), `v/` (muted 720p clips and posters).

## Roles and checks (rule 9)
Art director, photo editor, video editor, copy editor and a stranger tester.
- MJBizCon: originals came from RN's iCloud share links, never Drive previews. Candidates were only files the studio inventory (`aan-studio/handoff/MJBIZ-MEDIA-INVENTORY-2026-12-06.md`) gave no cannabis, stranger, child or private flag. Each pick was viewed full size. BODIES whole bodies and faces, exhibit wall text and near-duplicate selfies were cut. Clips are trimmed to the spans the clip log marks usable, and muted.
- DDW: candidates were 4 and 5 star items with no house-rule flags in RN's DDW 2026 archive (rn-collins/ddw-2026-gallery data.json), as 1280 px web copies. Children, smoking, strangers' close faces and flat copies were cut.
- Captions say only what the frame shows. RN is always "me" or "my" (rule 6).

## Reference brief
- Every strong example opens with one huge editorial headline and a row of hard numbers (HTW kit). Proof comes before the gallery.
- From HTW: day tabs, one look per day, filter chips, and captioned clips. Keep that skeleton so the kits read as one series.
- From Magnum and Aperture: one big lead image per section, then a tight grid.
- From Wallpaper and Dezeen DDW coverage: a credit under every image, and makers named.
- From SSENSE editorial: mixed grid sizes, mono labels and white space.
- From Format and Booooooom: a clean lightbox with arrows and a caption.
- Avoid: clutter, tiny uncaptioned thumbnails, and carousels that hide the work.

Links: htw-field-kit.vercel.app · wallpaper.com DDW26 highlights · designwanted.com DDW26 highlights · dezeen.com DDW26 ten · magnumphotos.com · aperture.org · booooooom.com photographer portfolios · itsnicethat.com/photography · format.com festival photos · ssense.com/en-us/editorial

## Dec 7 rebuild: DDW 26, The Archive (RN: "ddw needs to step all the way up... every quality non duplicate asset")
- The MJBizCon kit was pulled.
- DDW is now one page at /field-kits/ddw-2026 with three modes, so no image shows twice on screen:
  - Story: the route map and 14 rooms.
  - Camera roll: a scrubber and flipbook.
  - Archive: filters, a color sort and a shareable board of up to 9 frames.
- Sources: RN's DDW 2026 gallery (rn-collins/ddw-2026-gallery, 1280 px web copies) and the planning kit (rn-collins/tech-from-here-netherlands-field-kit) for venue addresses. Map positions come from OpenStreetMap (ODbL), credited on the page.
- The asset pass:
  1. 1,994 unflagged frames rated 3 stars or more (iPhone photos 2 or more).
  2. A machine pass for repeats (dHash) and softness took that to 1,350.
  3. Four photo editors reviewed every frame by eye and kept 468, cutting repeats, soft frames, children, smoking, private details, strangers' close faces and flat copies.
  4. Two borderline frames were then cut, leaving 466.
- Data: data/ddw-archive.json. Builder: the site-sync scratchpad's build_ddw.py (rooms, route order, colors).
- Still needed from RN for video and audio: the original DJI and iPhone video files and the soundbite audio. The gallery only has frames and text.

## Dec 7, take two: a city made of photos (RN: "did you take relevant roles to reimagine it bc it seems exactly like the htw field kit one")
- Roles: creative director, art director, motion designer, game designer, front-end developer.
- The page drops the Gallery look and the HTW skeleton. It's a full-screen night canvas. All 466 frames sit at their rooms' map positions (pushed apart as a diagram), scattered like prints, with the two days' routes glowing between them.
- Navigation: drag and pinch or scroll to zoom. Tap a photo or a room badge, or use the room chips.
- Stories: each room plays full screen, with progress, tap-through, hold to pause and swipe down to close. Finishing a room earns its sticker (kept in the viewer's browser), and the end card lists my posts from that room once each is released.
- Games: "Which room?" uses route data. "What's it made of?" only uses frames whose caption names the material, so every answer can be checked.
- Room posts: data/ddw-room-posts.json, covering Ask a Neuroscientist (aan), RN Collins DDW26 carousels (tfh) and RN Collins DDW26 essays (ddw26). Each is gated by data/releases.json.
- Type: Unbounded, Space Grotesk and Space Mono (Google Fonts). Thumbnails are 200 px in m/ for the zoomed-out city.

## Dec 8: photos only (RN: "why do i see stills from the videos as images")
- The 204 stills taken from video frames (DJI "camera shots" and iPhone video stills) were removed. The archive now shows RN's 262 iPhone photos in the same 14 rooms.
- Video plays as video: clips from RN's iPhone and DJI Osmo Nano originals go into the room Stories once RN shares them by iCloud link. Never use stills.
- Deploy note: Vercel has failed three times on commits that add or delete hundreds of files under public/ (the local build passes each time), and the next commit has then deployed. Follow such a commit with a small real one.
- Words: the archive intro uses RN's three confirmed X00 lines (aan-studio/ddw/DDW-RN-WORDS-DRAFT-2026-12-07.md), verbatim and without quote marks. The gallery's 904 soundbites mix RN's voice with makers' and hosts' voices and carry no speaker label, so none is used unless it's on RN's confirmed list.
- Room words (RN, Dec 8: "yes reuse my confirmed lines in the rooms"): each room's Stories opens on a title card holding RN's confirmed lines that were recorded in that room. They're placed by source clip and listed in data/ddw-archive.json rooms[].wordsRef by line number. Oct 19 lines (Stadslab, Amsterdam) stay out because that day isn't in the archive. No quote marks.

## Dec 8, take three: a scroll story (RN: "i dont think the ddw gallery makes sense... im confused"; she chose "Scroll story")
- The hero holds RN's three confirmed intro lines and the counts. Then there's one full screen per room in route order: the room's own colors, RN's confirmed lines recorded there, a sideways strip of big photos with captions (tap for full screen), and her released posts from that room.
- A sticky route bar shows the current stop. Each stop's dot fills in, and its sticker is collected, as you scroll past it. The sticker book and the two games ("Which room?", "What's it made of?") come at the end, then the end credits.
- The pan-and-zoom city and the Stories overlay are gone. The m/ thumbnails were removed.

## DDW archive cleanup, Dec 11, 2026 (RN's 11-point website checklist; RN: "Proceed")

Roles: art director, web designer, photo editor. Reference brief (principles only, no assets):
- Magnum Photos and Dazed: one photo, full-bleed, one bold line set on it; the photo does the talking.
- ddw.nl: one display face plus festival gradients; few sizes.
- details.so: a plain header and a lot of air. NTS: dense grids, the thing to avoid here.
- Our version: two typefaces (Unbounded display, Instrument Sans text), exactly four sizes (--xl, --l, --m, --s), no eyebrow
  labels, every room opens on its lead photo, a hero photo you tap to switch (the "background switch"), the site's own header
  only, more space, and the text still reveals on scroll. No preloader (most visitors come from a link on a phone).
- Photo resolution: the current files are 1024 px on the long side (iCloud previews). Phones get them full-bleed; on screens
  900 px and wider the photo takes the right half at about its own size so nothing is stretched soft. Go full-bleed
  everywhere once RN's full-resolution originals are in.
- Links: https://www.details.so · https://ddw.nl/en · https://www.magnumphotos.com · https://sonar.es/en · https://www.nts.live · https://www.dazeddigital.com
