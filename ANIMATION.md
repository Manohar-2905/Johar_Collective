# Johar Collective motion specification
Reference: sonder-audit/src plus live reference crawl dated 2026-12-22. Implementation: GSAP + ScrollTrigger + Lenis, scoped and cleaned up on unmount.

## Timing and interaction
- ink: M0,0 C0.22,0.85 0.3,1 1,1
- sonder: M0,0 C0.625,0.05 0,1 1,1
- exit: M0,0 C0.5,0 0.75,0 1,1
- Fine-pointer desktop smooth scroll: lerp .1, wheel multiplier .8; GSAP ticker sync. Touch native; reduced motion native.

## Beginning to end
1. Session intro: illustrated cards scale .5 to 1, scatter, curtain travels down; hero scale/y entrance. Skip, Escape, focus-away and 2.8-second safety dismissal. No asset loading gate.
2. Hero: static copper watermark opacity .08. Six different transparent SVG motifs shuffle without immediate repeats. Pointer spacing 150px, velocity floor 93px, maximum five active. Circular bloom .66s, rotation +/-7deg, directional drift 46px/1.9s; newest opacity .94, older down to .42. After 640ms idle, .9s fade/blur2.4px. No automatic sweep per prior user correction. Gold/copper alternate by motif.
3. Ethos: text and photos reveal over 1s, slight image parallax desktop.
4. Values: sticky arc maps scroll progress to active word; corner motifs enter with scale/rotation. Mobile/reduced motion static full list.
5. Creator stack: previous panel scales to .92 and dims as next enters, portrait and title reveal once.
6. Portrait fan: cards rise and fan with -8/0/8deg rotations; hover lifts the selected card. Keyboard focus has same emphasis.
7. Services: hover/focus highlights row and exposes preview, touch viewport-center highlights a row.
8. Principle cards: alternating side entry, fan, .8s Y-axis flip, Enter/Space same behavior as click.
9. Reels: poster reveal; no video downloads until requested. Native controls, pause on close, error retry.
10. FAQ: native details keyboard controls, icon rotates on expanded state.
11. Statement: per-word opacity .24 to 1 tied to scroll.
12. Gallery: image zoom on hover, modal navigation with arrows/Escape. Layout dimensions reserved.
13. Contact: form native validation and honest downloaded/mailto status; no fabricated delivery.
14. Footer: parallax reveal and sliced letters rise 1.2s, .08s stagger; IST clock updates every30s.
15. Secondary pages: progressive intersection reveals, header/nav shared, route entry .7s. Native links remain usable without JS. No artificial navigation delays.

## Safeguards
Reduce-motion disables trail, intro, parallax and entry transforms. Visible content without JS. SVGs inline/local, photo dimensions reserved, below-fold images lazy. Fine-pointer-only hover trail. Cleanup timers, observers, GSAP timelines and styles. No always-running pointer RAF, no duplicate event listeners. Reference ribbon page transition and mobile auto-rotating values are not currently reproduced; document rather than claim parity.

## Hero hover reliability update
HeroTrail is independent of scroll/intro setup. Actual mouse or pen input triggers it even on hybrid devices. First entry and 48px movement reveal alternating gold/copper motifs immediately; idle fade after1000ms resets the position so small movement restarts the trail. Reduced motion shows a single instant static motif, without movement or bloom. Touch scroll remains untouched.

## Reference artwork hover replacement
Latest user request explicitly selects the reference site's actual artwork instead of the custom SVG hover patterns. Six original transparent AVIF assets are locally stored under public/images/hover-art; exact CDN sources and original descriptions in sources.json. Artwork attribution: Sonder Tattoo London, https://www.sondertattoolondon.com/ . These are third-party reference artworks, not original Johar drawings; no independent license grant was verified. Prior statements that no reference artwork is served no longer apply to this hover layer.
Hover artwork renders at200x278px with object-fit contain, gold/copper tint, 150px trigger spacing, .66s circle reveal, 46px drift/1.9s and640ms idle followed by .9s fade. Returning within150px of an active stamp replaces it to prevent piling. Six assets shuffled; at most five active stamps. Existing faint hero background is unchanged. Next/Image serves resized local assets with reserved dimensions. Reduced motion remains a single static hover stamp.

## Cursor, navigation and J transition
Reference inspected live: 32x32 stencil-arrow SVG cursors, hotspot4 4, alternate filled link cursor. Local copies preserve geometry and replace reference pink/green with Johar gold/forest/copper. Desktop nav16px (14px at narrow desktop), mobile menu36px, main body18px (16px mobile); secondary copy and controls increased accordingly.
Navbar links draw one of four copper curved SVG strokes over .48s. A new stroke is selected on entry/focus; while hovered, it changes every1.8s. Reduced motion displays a static stroke. Active route stays marked.
Navigation links prefetch their destination on hover/focus. Click covers the view in .42s, a large J pops in, then after Next router commits the destination, diagonally clipped J halves split outward over .65s to reveal it. Keyboard Enter follows the same path; focus moves to destination main. Modified clicks, external links, hashes and same-page links retain native behavior. Reduced motion navigates directly. Six-second fallback prevents a stalled route from trapping the overlay. No intro replay on each route.
Implementation: drawn-nav-link.tsx, route-transition.tsx and root layout. This supersedes earlier documentation saying route transitions were not implemented. The J split is Johar's adaptation rather than the reference's exact S ribbon artwork.

## Navigation correction: descending J / black destination screen
Supersedes the split-J implementation. Nav underline is interaction-only: no line from aria-current; only hovered or focus-visible links show ink, and pointer hover suppresses another link's keyboard line. Current route remains announced via aria-current.
Click sequence: gold J descends from above over .8s; black veil covers from top beginning at .65s over .5s; J fades; destination name appears at1.15s over .35s, holds .25s; Next navigation commits; destination name fades and the black curtain lifts in .75s. Generation guards, Back cancellation, reduced-motion direct navigation and stalled-route fallback retained.
Typography enlarged again: desktop navigation18px (16px narrow desktop), body20px (18px mobile), key descriptions20px, controls18px, labels16px, metadata14-15px. Giant display wordmark remains responsive to viewport. Mobile deck proportions expanded to accommodate larger copy.

## Latest transition direction: widening J into green
Supersedes black-screen transition: J descends .7s, then progressively expands horizontally to14x over1.05s, shifting from gold to forest. Forest-green screen blends in as J expands. Destination title appears after1.8s and holds before navigation; curtain lifts to reveal the destination. No black stage. Nav underline has eight distinct paths, chosen on each entry/focus from a shared sequence, with consecutive-repeat protection per link; no idle shape cycling.

## J-shaped destination reveal
After destination title, a full-viewport forest SVG mask replaces the solid veil. A transparent serif J aperture opens over .55s, then expands32x over1s to uncover the actual destination page. Overlay no longer slides upward. Aperture resets on every navigation; Back cancellation, keyboard focus and reduced-motion direct navigation retained.

## Copper reveal performance refinement
Copper #B87355 replaces the green transition surface. Entry and aperture use the same J path to avoid a glyph-shape jump. Cover/title sequence reduced from2.4s to .92s, reveal from1.75s to .84s; decorative hold removed. Aperture maximum scale12 replaces32 and still covers the viewport from its stem origin. Destination prefetch runs on hover/focus and click. Actual loading delay remains dependent on the route/device; no universal zero-lag claim. Reduced-motion and cancellation behavior retained.

## User pacing adjustment
Entry and title now1.91s including .35s readable title hold; J-shaped reveal1.3s. Total authored sequence3.21s plus actual route latency. Destination title uses off-white #F8F8F8 on copper. Reduced-motion behavior unchanged.


## Site-wide slower pacing (current)
CSS hover and menu transitions run 35% longer; section/creator/footer entrances run 30% longer. Page reveals take 1.215s, deck flips 1.08s, and nav ink draws over 0.648s. The J route timeline runs at 0.8 speed (about 4.0s total plus route readiness), with the existing off-white title on copper. Intro safety timeout is 3.6s. Hero art blooms over 0.85s and fades over 1.2s; collision replacement remains immediate. Scroll-scrub effects remain attached to scroll position. Reduced-motion bypass and cancellation remain intact.
