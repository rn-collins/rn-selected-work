# DETAILS: Closer, the working page (Site design, Dec 25, 2026)

This file has one row for every visible detail on index.html. It follows the RULES.md rule "Every detail has a source".

## Picture download log

| File | Source | Size | Licence | Checked |
|---|---|---|---|---|
| The Met DT2883 (original), 1454 x 1861 px, sha256 6aa41ccf8a69c8b2... | https://images.metmuseum.org/CRDImages/es/original/DT2883.jpg, the primaryImage from the Met Open Access API for object 208578 | 1.17 MB, under the 2 MB limit | Public domain (Met Open Access; isPublicDomain true) | Viewed at 100% on the face. It is front-on and sharp, with no colour cast and nothing soft. Five more Met views of the same bust were viewed at web size and not used: DT2884 is in profile; 558, 559 and 15885 are old black-and-white three-quarter views; ES28 is the signature. |

The original is kept only in scratch and is not committed. The page ships two crops made from it, franklin-12in.jpg and franklin-5ft.jpg, each 620 x 730 px.

## Visible details

| Detail | Real thing it copies | Source | Licence | What we changed |
|---|---|---|---|---|
| The face | Jean-Antoine Houdon, *Benjamin Franklin*, 1778, marble. The Met 72.6, Gift of John Bard, 1872 | https://www.metmuseum.org/art/collection/search/208578 | Public domain | Cropped to the head. In franklin-12in.jpg the nose is spread sideways in code by up to 1.30 times near its centre line, fading out by 150 px; nothing else is changed. franklin-5ft.jpg is the photo unchanged. |
| "About 30% wider" (men), 29% (women), "essentially no difference" at 5 ft, "average faces, so it measures no one person's nose" | The posted carousels and the study they cite | content.json m457124404, m446920222; Ward, Ward, Fried, Paskhover, JAMA Facial Plast Surg 2018, doi 10.1001/jamafacial.2018.0009 (citation as given in carousel_specs/ddw26-rnc-226-wide-lens-nose) | own post | none |
| Side-by-side end state: nose-12in.jpg and nose-5ft.jpg, 280 x 340 px | Close crops of the same two images, from the same pixels | as the face row | Public domain | Cropped only. The nose stays at the study's number (up to 1.30 times, about 30%), never more. Coordinator, Dec 25. |
| Press and hold the photo to flip | Ordinary interface behaviour | coordinator, Dec 25 | own | none |
| The demonstration label ("Demonstration: nose widened") and the "This is a demonstration, not a measurement" paragraph | The coordinator's condition, Dec 25 | coordinator message | own | none |
| Distance control: an ink track with a paper knob, and "12 in" and "5 ft" buttons | Ordinary interface controls, in brand colours | brand/BRAND-BOOK.md item 14 | own | It snaps to the two posted stops only. Nothing is drawn between them. |
| Type | Inter 500 and 800, IBM Plex Mono 500 | brand fonts, shipped in fonts/ | OFL | none |
| Colours: hot pink #F2559A, ink #17251D, paper #F7F6F2, cobalt #2A47C8 | Brand badge colours | BRAND-BOOK item 14 | own | none |
| Link preview og.jpg | The 12 in crop (nose widened), with "Demonstration: nose widened" set on the image, plus brand type; alt says it is a demonstration |  as above | as above | none |
| Share button | The phone's own share sheet (Web Share API), or copy link where that is missing | browser | n/a | none |

## Burned-in labels (Rights, Dec 25)
"Demonstration: nose widened" is set into franklin-12in.jpg, nose-12in.jpg and og.jpg, so each altered image says so when it travels alone. The on-page tag shows only "The photo, unchanged" for the unaltered image. The credit has no "Photo:" before Houdon, and it ends "Public domain, Met Open Access". Nothing suggests The Met made or backs the game. Logged in hq/departments/RIG/RIGHTS-LOG.md, Dec 25: USE WITH LIMITS.

## Before deploy (coordinator)
- og:image is a relative path. Make it the absolute URL once the page has a home.
- Rights: logged (see above).
