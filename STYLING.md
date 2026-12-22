# Johar Collective styling specification
Authority: user-directed adaptation of https://www.sondertattoolondon.com/ with Johar identity. Inspected 2026-12-22 via live HTML, 19 linked public pages and seven principal rendered templates, local source audit and settled screenshots. Evidence: artifacts/reference-crawl/crawl.json and sonder-audit/media. Initial live hero captures include its loading curtain; use 04_hero_settled.png for settled geometry.

## Global system
Forest #182F29, gold #F0D8A8, third color copper #B87355. Surface #19322C; deep #0F1F1B; sand #E8D8C0; white #F8F8F8; sage #C8D8D0; border #607870. Copper is decorative, large display or filled controls with deep text, not small body copy on forest. Self-hosted Cormorant Garamond and Manrope. Original typography differs from licensed reference fonts.
Desktop: 40px gutters, fixed 80px centered-logo header with three links each side. Fluid editorial titles, generous vertical spacing. Mobile: 20px gutters, 70px header, bottom expanding pill navigation. Rounded panels, fine borders, no horizontal page overflow.

## Homepage, top to bottom
1. Intro: dark fullscreen curtain, three illustrated cards, gold wordmark and keyboard-accessible skip.
2. Hero: viewport-height, centered giant JOHAR and spaced COLLECTIVE; metadata above. Broad low-opacity botanical/Jharkhand motif field behind title (copper 0.08). Pointer motifs above title, alternating copper and gold, invisible when idle.
3. Ethos: inset rounded deep panel. Centered heading and text, asymmetrical event-photo pair below. Samples labelled.
4. Values: tall desktop sticky stage; label left, huge vertical value wheel center, explanatory copy right, four illustrated corners. On mobile all words remain readable in static flow.
5. Exclusive creators: three stacked rounded panels; oversized category name, center portrait, biography left, positioning right. Approved names/portraits pending; do not imply sample identities are real.
6. Creator fan: three portrait cards across a fan, double border, motif behind portrait, title and category below. Links to creator detail pages.
7. Services: full-width ruled rows, tags left, oversized uppercase title center, circular portrait group right. Dedicated service detail pages.
8. Story deck: five illustrated two-sided principle cards, alternating entry and fan. Real collective principles replace unavailable reviews.
9. In motion: oversized editorial section introducing the reel gallery. Reserved phone-shaped posters; approved video sources pending.
10. FAQ: heading left, rounded bordered native accordions right.
11. Editorial statement: large centered/offset text, scroll opacity reveal.
12. Moments: filtered local event sample gallery with keyboard-accessible lightbox and factual 300+ network / three exclusive creator milestones.
13. Contact invitation: large serif invitation and link to campaign brief. Dedicated contact page contains working brief builder.
14. Footer: deep panel, navigation and IST clock above rising sliced JOHAR, legal/brand line below.

## Page templates
/gallery: oversized gallery title, event filters/grid/lightbox, creator reels, footer.
/our-story: two-column illustrated place panel and studio story, factual network/offer, contact invitation. No invented street address or opening times.
/creators: two-line oversized title and two-column portrait cards; third card spans remaining visual rhythm. Each card links to an individual profile slot.
/creators/[slug]: large title and portrait hero, biography and content categories, reels, next creator.
/services: typographic service rows and an invitation.
/services/[slug]: large title, sample image and scope, relevant service tags, brief link.
/contact: oversized italic masthead, centered ruled form column, FAQ, footer. Brief downloads locally until a verified contact destination is configured.

## Fidelity boundaries
Match section sequence, composition and motion grammar with Johar content. This is an adaptation, not a verified pixel-identical duplicate. Original fonts, tattoo art, artist identities, reviews, real contact details and gallery inventory are not Johar assets. No fake testimonials or empty navigation routes. The user-requested reels and achievements remain additions. Mobile and reduced-motion behavior prioritizes readable content over exact animated replication.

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

## Larger content scale and eight distinct hover designs
Navbar hover designs: wave, arch, zigzag, double-stroke, loop, swoosh, scallop and cross-stroke. Each entry selects a new design; data-line-design exposes its identity for browser verification. Only hovered/focus-visible items show the line.
Shared copy size22px desktop /20px tablet-mobile; support17/16px; small16/14px; navigation20px desktop /17px narrow desktop. Form inputs20px, main buttons20/18px. Card minimum heights increased for larger descriptions. Existing viewport-fitted giant wordmarks remain sized to avoid cropping.


Footer wordmark: use 1.1 line-height and 0.06em vertical / 0.08em horizontal padding inside each letter reveal mask. Matching negative horizontal margins preserve tracking while allowing the serif J hook and descender to remain visible. Keep the masked staggered entrance.
