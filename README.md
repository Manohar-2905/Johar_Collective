# Johar Collective
Next.js + TypeScript marketing website.

## Run
npm install
npm run dev
Open http://localhost:3000

## Verify
npm run typecheck
npm run build

## Content
Edit src/lib/content.ts for creators and services. Replace the sample portraits with approved creator photographs. Add NEXT_PUBLIC_CONTACT_EMAIL to .env.local to enable email handoff; without it the campaign builder downloads a text brief. Email handoff opens the visitor's mail client and does not guarantee delivery.
Images are stored in public/images; provenance is documented in ASSETS.md. Fonts are self-hosted via @fontsource-variable/manrope.
No database, CRM, analytics or email delivery backend is included.

## New media sections
See MEDIA-GUIDE.md. Configure creatorReels and galleryMoments in src/lib/content.ts. Run node scripts/check-expansion.mjs with the dev server running to verify current interactions.

## Current reference design
The current site follows the supplied sonder-audit reference in the Johar palette. Motion uses GSAP/ScrollTrigger/CustomEase and desktop Lenis. Use node scripts/check-expansion.mjs for current route and browser checks. Earlier check-sonder, check-refresh and check-scroll scripts apply to previous layouts. See DESIGN.md, ANIMATION.md and VERIFICATION.md.

## Pages and third color
Home, gallery, our story, creators (directory + three profile slots), services (directory + four details), contact. Main navigation links to real routes. Third brand color #B87355 is defined as --copper in globals.css. Hero watermark opacity is .08; foreground pointer motifs alternate gold and copper. Full reference crawl and screenshots are in artifacts/reference-crawl.
