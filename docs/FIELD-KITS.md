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
