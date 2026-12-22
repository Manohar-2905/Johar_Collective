# Verification
- Production build: passed with Next.js 16.5.3; homepage statically prerendered.
- TypeScript: passed.
- Chromium desktop and mobile smoke checks: passed.
- No horizontal overflow at viewport widths 360, 390, 768 and 1440.
- Creator dialog opens and closes with Escape.
- Mobile navigation opens and closes after following a section link.
- Campaign brief downloads with entered form values.
- Reduced-motion media query removes the hero animation.
- No browser page errors during checks.
- Hero image requests are eager/preloaded; lower-page images are lazy. Local source images total approximately 435 KB before Next.js responsive optimization.
- Desktop and mobile screenshots reviewed in artifacts/; checks recorded in artifacts/checks.json.

## Limits
No real-device or throttled-network benchmark was performed. Zero latency cannot be guaranteed. Sample portraits and creator descriptions must be replaced with approved roster content before launch. Business contact is not supplied, so the brief downloads locally and is not sent. An email can be configured through NEXT_PUBLIC_CONTACT_EMAIL for mail-client handoff.

## Preview
http://localhost:3000 (existing development server verified during browser tests).

## Gen Z refresh verification
- Final production build and TypeScript passed after motion refinements.
- Browser checks: no page errors or horizontal overflow at 360, 390, 768, 1024 and 1440px.
- Cursor ring and pointer-responsive creator collage verified; native cursor remains available.
- Event category filtering, lightbox next/previous controls, arrow keys and Escape passed.
- Empty video slots clearly display coming-soon states and do not create or fetch video elements.
- Reduced motion hides the accent, resets pointer transforms and leaves no active motion animations.
- Creator hover was captured in normal and reduced modes, nine frames each; automated motion reports have zero findings after removing the opaque cursor label and reducing portrait zoom timing to 280ms.
- Visual screenshots: artifacts/refresh/. Motion captures: .impeccable/review/motion/.
- Actual video playback with owner-supplied files remains unverified because no clips were supplied. Native controls, optional captions/transcript and error/retry states are implemented.
- No real-device frame-rate or throttled-network benchmark was performed.

## Sonder-reference rebuild
Reference inspected: sonder-audit/PROMPT.md, report.json, captured screenshots, saved animation source, and https://www.sondertattoolondon.com/ .
- Production build passed with the new GSAP/Lenis and font dependencies.
- Browser checks passed at widths 360, 390, 768, 1024, 1440 with no page overflow or uncaught page errors.
- Verified pointer trail visibility, card click/Enter flip, accessible pressed state, mobile navigation, gallery filter/lightbox/Escape, and brief download.
- Reduced-motion mode hides intro/trail, removes desktop smoothing and switches creator panels to linear flow.
- Desktop hero, values, creator and card deck plus mobile screenshots inspected in artifacts/sonder.
- Source review fixes: trail cleanup on breakpoint changes, accessible flipped descriptions, keyboard intro dismissal.
- No real-device frame-rate benchmark performed. This is an adaptation of reference structure/motion, not a pixel-identical clone. Portraits and event photos remain samples; no owner video clips have been supplied. Site navigation is single-page.
Run node scripts/check-sonder.mjs while the dev server is running for the current regression check. Earlier check-refresh and check-scroll scripts target the superseded design.

## Copper palette and multi-page expansion (2026-12-22)
- Reference crawl: 19 linked public pages, DOM headings/sections/links and screenshots in artifacts/reference-crawl.
- Current browser suite: scripts/check-expansion.mjs. 13 Johar routes returned 200, one h1 each, no horizontal overflow at desktop1440 and mobile390.
- Verified copper #B87355 foreground motifs and .08 hero watermark opacity, pointer trail and idle clear, keyboard deck flip, filtered gallery/lightbox/Escape, downloadable brief, mobile page navigation and reduced motion.
- Browser pageerror list empty. Build and TypeScript pass. Assets remain labelled samples, reel sources unset; live media playback and enquiry delivery not claimed.
- Visual screenshots reviewed: desktop/mobile hero, creator directory, service rows, ethos, values and portrait fan. Review caught copper deck numeral contrast; restored gold for normal-sized numerals, retaining copper decorative symbols.
- Current route documentation: STYLING.md, ANIMATION.md, SONDER-REFERENCE.md. Exact pixel parity is not asserted.

## Reference hover artwork replacement
Six local AVIF reference illustrations decoded successfully. Verified zero custom SVGs in hover layer, no new stamp on40px movement, separated stamps on220px movement, maximum five active, clear after idle. Screenshot reviewed: artifacts/reference-hover-art.png. Production build passes. Source attribution and exact asset URLs are recorded in ASSETS.md and public/images/hover-art/sources.json.

## Navigation update
Chrome tests scripts/check-navigation.mjs pass: stencil cursor URLs,16px desktop navigation, changing drawn underline, J overlay visible on click, correct destination, focus transfer, keyboard Enter, browser Back, mobile navigation, reduced-motion direct route, and overflow at360/390/768/1024/1440px. No page errors. Screenshots in artifacts/navigation.

## Interaction-only underline and black title transition
Updated navigation tests assert Home ink opacity0 while Gallery is hovered; verify18px navigation, J descent, black veil, correct Gallery title, destination reveal, keyboard/back/mobile/reduced motion. Screenshots artifacts/navigation/hover.png, j-transition.png and black-title.png reviewed. Mobile deck faces/reverses have no text-height overflow at390px. Production build passes.

## Eight hover designs and larger content
Browser verified eight unique data-line-design values over eight hover entries: wave, arch, zigzag, double-stroke, loop, swoosh, scallop, cross-stroke. Desktop navbar20px. No page overflow or deck-face/reverse text clipping at360/390/768/1024/1440px. Screenshot: artifacts/navigation/larger-type.png. Production build passed.

## Copper reveal refinement
Build passes. Local Chrome warmed navigation measured1934ms from click to completed reveal (not a device-independent guarantee). Entry/aperture paths identical, copper computed color rgb184,115,85, scroll resets to top, repeated navigation and reduced motion pass; zero browser page errors. Screenshot artifacts/navigation/copper-j-reveal.png inspected.
