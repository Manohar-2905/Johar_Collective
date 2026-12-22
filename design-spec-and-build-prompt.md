# Frontend Architecture Audit & Johar Studio Re-Grading Specification
**Reference Site:** `https://www.sondertattoolondon.com/`  
**Source / Repo Status:** Proprietary **Webflow** build (project ID `6a3519f9f14ed845358259f8` / `sonder-new`) with custom modular JavaScript hosted on **Slater** (`assets.slater.app/slater/20480/*.js`). There is **no public GitHub repository**.

---

## 1. Tech Stack & Runtime Architecture
| Layer | Technology / Version | Role |
| :--- | :--- | :--- |
| **Platform / DOM** | Webflow (`sonder-new`) | Semantic multi-page MPA + CMS collections (Artists, Styles, Gallery, Testimonials) |
| **Smooth Scroll** | `Lenis 1.3.23` | `lerp: 0.1`, `wheelMultiplier: 0.8`, synced to `gsap.ticker` (`lagSmoothing(0)`) & `ScrollTrigger.update` |
| **Animation Engine** | `GSAP 3.15.0` | Core timelines + `ScrollTrigger`, `SplitText`, `CustomEase`, `Observer`, `DrawSVGPlugin` |
| **Custom JS Modules** | Slater (`20480.js` router) | Route-gated dynamic ES module imports (`tattoo-styles`, `tattoo-artists`, `tattoo-booking-form`, `/`) |
| **Typography** | `MenoBanner` (400, 400i, 700, 700i) + `PP Neue Montreal` (400, 600) | Editorial high-contrast display serif + Swiss grotesque UI/body sans |

### Custom GSAP Easing Curves (Signature Motion Language)
All motion across the site derives from three registered `CustomEase` curves:
```js
CustomEase.create("ink",    "M0,0 C0.22,0.85 0.3,1 1,1");   // Snappy tactile settle (hover, underlines, card flips)
CustomEase.create("sonder", "M0,0 C0.625,0.05 0,1 1,1");   // Dramatic editorial ease-in-out (reveals, loaders, nav)
CustomEase.create("exit",   "M0,0 C0.5,0 0.75,0 1,1");     // Accelerating exit (dismissing cards, fade-outs)
```

---

## 2. Complete Frontend & Animation Breakdown

### A. Loading / Preloader Sequence (`[data-loading-container]`)
1. **Initial State:** Full-viewport overlay (`100dvh`) in solid dark surface with wordmark anchored at bottom (`[data-loading-logo]`).
2. **Card Stack Intro:** A deck of tarot-style illustrated cards (`[data-loading-card]`) scales up from `0.5` with `stagger: -0.05` (`duration: 1.5`, `ease: "sonder"`), stacking with progressive scale (`1 - n * 0.1`) and vertical offset (`n * -7.5%`).
3. **Card Scatter Exit:** Cards fan/fling outward (`x` & `y` calculated from viewport bounds, `rotate: ±30° ± 8°`, `duration: 0.8`, `ease: "exit"`).
4. **Curtain & Hero Reveal:** Background curtain (`[data-loading-background]`) slides down (`yPercent: 100`, `duration: 1.5`, `ease: "sonder"`) while `[data-loading-header]` scales in from `1.1` / `yPercent: -25` and the logo drops out.

### B. Navigation & Adaptive Theme Switching
- **Top Bar (`.nav_desktop_wrap`):** Fixed transparent/blurred header (`73px` height). Centered wordmark flanked by 3 links left (`HOME`, `GALLERY`, `FIND THE SHOP`) and 3 links right (`ARTISTS`, `STYLES`, `CONTACT`).
- **Adaptive Contrast Engine:** Samples the background luminance/theme of the section directly behind the navbar's centerline and dynamically flips nav text/logo between light and dark states as you scroll.
- **Expanding Mobile Bottom Nav (`[data-bottom-nav-init]`):** Morphs pill width/height from `closedW × closedH` to `openW × openH` (`duration: 0.65`, `ease: "sonder"`), animates hamburger bars into an `×` (`±45°`, `±0.175em`, `ease: "ink"`), scales a horizontal divider (`scaleX: 0 → 1`), and staggers link reveals (`yPercent: 100 → 0`).

### C. Global Micro-Interactions & Hover Animations
- **Random SVG Hand-Drawn Underlines (`[data-draw-line]`):** On `mouseenter`, picks one of 6 organic SVG bezier paths (`stroke-width: 10`, `stroke-linecap: round`) and draws it via `DrawSVGPlugin` (`0% → 100%`, `0.5s`, `ease: "ink"`). On `mouseleave`, erases (`100% 100%`).
- **Magnetic/Spotlight CTA Pill (`.cta_wrap` / `.cta_inner`):** Double-bordered pill with flanking `○` dots. Uses CSS `color-mix()` + radial-gradient spotlight scrim, `-0.125rem` hover lift (`460ms cubic-bezier(.22, .85, .3, 1)`), and `scale(0.998)` active press.
- **Cursor Ink Ripple (`.cursor-ink`):** On desktop (`hover: hover` and `pointer: fine`), left `pointerdown` spawns an expanding ink ring at the cursor coordinates.

### D. Section-by-Section Scroll Choreography (Homepage)
1. **Hero + Image Trail (`[data-trail="wrapper"]`):** Giant display wordmark (`SONDER`, `clamp(5rem, ..., 11.25rem)`) over a subtle botanical SVG watermark. On load, runs an automated 2.2s sine-arc image trail intro across the hero; on pointer move, spawns rotated (`±7°`), drifting (`46px`) images with circular `clip-path: circle()` bloom (`0.66s`, `ease: "sonder"`) and Gaussian blur `"soak"` exit (`blur(2.4px)` on fade-out).
2. **Values Vertical Arc Wheel (`[data-section="values"]`):** Sticky viewport pinned section. Value words (`Bespoke`, `Culture`, `Collaboration`, etc.) orbit along a `15°` sinusoidal arc (`translate3d` + non-uniform `scale`), lighting up character-by-character (`--ink` + `--u` radial stagger). Corner botanical illustrations rotate/scale in (`scale: 0→1`, `rotate: 45°→0°`, `yPercent: 50→0`). On `<992px`, switches to a 1.8s auto-advancing carousel with pause toggle.
3. **Stacking Artist Showcase (`[data-stacking-cards-item]`):** Full-bleed artist cards stack on scroll (`yPercent: 0→50`, `scale: 1→0.92`, `--card-dim: 0→0.5`, portrait parallax `yPercent: 0→8`). Entrance timeline at `top 70%` staggers style pills, masked artist name (`yPercent: 105→0`), portrait, bio, and hanging quotation mark (`“`).
4. **Artist Tarot Fan / Horizontal Deck:** 4–5 interactive tarot-style artist cards fanned with slight tilts; hover/keyboard `ArrowLeft`/`ArrowRight` activates focus.
5. **Styles Typographic List & Hover Preview (`[data-typo-scroll-init]`):** Full-width rows (`BLACK & GREY`, `TRADITIONAL`, `JAPANESE`, etc.) with uppercase pill tags on left and circular artist avatars on right. Hovering (desktop) or scrolling to center (touch) highlights the active row.
6. **Teaser Tarot Reviews (`[data-tarot-teaser]`):** 5 Google Review cards fly in from alternating offscreen sides (`x: ±(innerWidth/2 + cardW)`, `rotate: ±22°`), stack, fan into an arc/grid, and flip `rotationY: 0 → 180°` with a slight bounce (`yPercent: -6, scale: 1.05`). Clicking any card toggles `rotationY` (`0.8s`, `ease: "ink"`).
7. **Selected Work / Editorial Statement (`[data-highlight-text]`):** `SplitText` reveals words/chars via `fade`, `clip-path` `mask`, or `ink` color transition, italicizing target emphasis phrases (`data-highlight-emphasis`).
8. **FAQ Accordion:** Clean bordered cards with `+` / `×` toggle.
9. **Parallax Footer (`[data-footer-parallax]`):** Reveals from underneath (`yPercent: -25 → 0` scrubbed) with:
   - Live **London Studio Clock** (`Europe/London`, pulsing live dot via `@keyframes footer-pulse`).
   - **Letter-by-Letter Wordmark Reveal:** Clips `SONDER` into 6 vertical slices (`inset(-40% ... 0 ...)`) rising staggered (`yPercent: 102→0`, `1.2s`), followed by the two-word sublogo (`yPercent: 120→0`).

### E. Page Transitions (`sonder-pt`)
Intercepts internal link clicks, stores destination + route-specific accent color in `sessionStorage('sonder-pt')`, draws an organic bezier SVG ribbon (`DrawSVGPlugin`, `power2.inOut`) across a `1000×1000` viewBox with a centered masked label (`pt-draw_word`), and lifts the curtain on `DOMContentLoaded` of the next page.

---

## 3. Johar Studio Color Grading System (Extracted from Attached Image)

Exact pixel-sampled palette from your **JOHAR STUDIO** reference image, mapped to CSS custom properties to replace Sonder's Blush Pink / Burgundy / Sage palette while preserving every contrast ratio and glass/scrim layer:

| Token | Hex | Source in Johar Studio Image | Application in Re-Graded Site |
| :--- | :--- | :--- | :--- |
| `--color-frame` | `#000000` | Outer black matte frame | Viewport outer border / deep modal backdrop / video frame |
| `--color-bg-primary` | `#182F29` | Deep forest green card fill | Primary page background, hero canvas, dark editorial sections |
| `--color-bg-elevated` | `#19322C` | Inner forest green tone | Elevated cards, tarot card backs, FAQ items, sticky nav glass |
| `--color-bg-deep` | `#0F1F1B` | Darker forest shade (derived -15% L) | Footer base, stacking card dim overlay, page-transition curtain |
| `--color-accent-gold` | `#F0D8A8` | `JOHAR` & `INFLUENCE. STORIES. EXPERIENCES.` | Primary display headings (`SONDER`), active wheel values, CTA highlights, star ratings |
| `--color-accent-sand` | `#E8D8C0` | Warm sand highlight | Hover underlines (`DrawSVG`), active nav links, italic emphasis spans |
| `--color-text-primary` | `#F8F8F8` | `STUDIO` crisp off-white | Primary body copy, artist names, active buttons |
| `--color-text-secondary` | `#C8D8D0` | `JHARKHAND'S CREATOR...` muted sage | Subtitles, metadata labels, `(PAGES)`/`(STYLES)` headers, inactive wheel items |
| `--color-border-hairline` | `#607870` | Horizontal divider rule | `1px` grid lines, card borders, CTA double-border inner stroke, dividers |

---

## 4. Complete Production Build Prompt (Copy-Paste Ready)

Use the prompt below to build the exact same website architecture, motion choreography, and interactions with the **Johar Studio** dark forest & champagne-gold color grading:

> **PROMPT:**
> Build a bespoke, editorial multi-page studio website (matching the exact layout, typography hierarchy, and GSAP/Lenis motion architecture of `sondertattoolondon.com`) re-graded in the **Johar Studio** color system:
>
> **1. Visual & Color Grading System (Johar Studio Palette):**
> - **Primary Background:** Deep Forest Green `#182F29` (never pure white or blush pink).
> - **Elevated Surfaces / Cards:** `#19322C` with `1px solid #607870` hairline borders and subtle `#000000` outer matte framing where appropriate.
> - **Deep / Footer / Curtain Surface:** `#0F1F1B`.
> - **Display Headings & Hero Accents:** Warm Champagne Gold `#F0D8A8` (with `#E8D8C0` for italic emphasis and hand-drawn SVG underlines).
> - **Primary Body & UI Text:** Crisp Off-White `#F8F8F8`.
> - **Secondary / Metadata Text:** Muted Sage `#C8D8D0`.
> - **Typography:** High-contrast editorial display serif (`MenoBanner` or `Cormorant Garamond` / `Playfair Display` fallback) for H1–H3 and oversized wordmarks; Swiss neo-grotesque sans (`PP Neue Montreal` or `Plus Jakarta Sans` / `Inter` fallback) at `18px` base for body, pills, and micro-labels.
>
> **2. Tech Stack & Motion Curves:**
> - Use **Next.js (App Router)** or **Vite + React**, **Lenis** (`lerp: 0.1`, `wheelMultiplier: 0.8`) synced to `gsap.ticker` (`lagSmoothing(0)`), and **GSAP 3** (`ScrollTrigger`, `SplitText`, `CustomEase`, `DrawSVGPlugin`).
> - Register the exact three easing curves:
>   - `ink`: `M0,0 C0.22,0.85 0.3,1 1,1`
>   - `sonder`: `M0,0 C0.625,0.05 0,1 1,1`
>   - `exit`: `M0,0 C0.5,0 0.75,0 1,1`
> - Respect `prefers-reduced-motion: reduce` across all animations.
>
> **3. Required Sections & Interactive Mechanics (Implement All):**
> 1. **Preloader Curtain:** Fullscreen `#0F1F1B` overlay with bottom `#F0D8A8` wordmark; stacked cards scale in (`0.5 -> 1`, `sonder` ease), scatter outward (`exit` ease), then curtain drops (`yPercent: 100`) as the hero scales in from `1.1`.
> 2. **Adaptive Fixed Header + Expanding Bottom Mobile Nav:** Centered serif logo flanked by 6 links. Dynamically adapts contrast based on underlying section. Mobile uses a morphing pill nav that expands `closedW×closedH -> openW×openH` with a `45°` `×` toggle and staggered link reveals.
> 3. **Hero with Pointer & Auto-Intro Image Trail:** Oversized `#F0D8A8` display wordmark over a subtle botanical line-art watermark (`opacity: 0.08` in `#C8D8D0`). Runs a 2.2s sine-arc image trail on load, then spawns rotated (`±7°`), drifting images with `circle()` clip-path bloom and `blur(2.4px)` fade-out on mouse move.
> 4. **Sinusoidal Values Wheel (`15°` Arc):** Pinned section where value keywords orbit a vertical arc, lighting up character-by-character in `#F0D8A8` while corner botanical illustrations rotate/scale in (`45° -> 0°`). Auto-advances every `1.8s` on `<992px` with a pause button.
> 5. **Stacking Artist / Team Showcase Cards:** Full-height sticky stacking cards (`yPercent: 0->50`, `scale: 1->0.92`, dim overlay `0->0.5`) with split-layer giant name behind/in-front of cutout portraits, style pills, bio, and hanging quote `“`.
> 6. **Interactive Tarot / Review Deck:** 5 cards fly in from offscreen left/right, stack, fan into an arc/grid, and flip `rotationY: 0 -> 180deg` (`ink` ease) with a pop (`yPercent: -6, scale: 1.05`). Clicking/pressing Enter flips individual cards.
> 7. **Styles / Services Typographic Rows:** Full-width hairline-bordered rows (`#607870`) with pill tags, giant centered serif title, and circular thumbnail avatars; active state follows hover on desktop and viewport center on touch.
> 8. **SplitText Editorial Statement & FAQ Accordion:** Scroll-scrubbed `SplitText` reveal italicizing key phrases in `#F0D8A8`, followed by `#19322C` bordered FAQ items.
> 9. **Parallax Footer with Live Clock & Sliced Wordmark:** Reveals from underneath (`yPercent: -25 -> 0`), displays live timezone open/closed status with a pulsing `#F0D8A8` dot, and animates the 6-letter wordmark rising slice-by-slice (`clip-path: inset()`).
> 10. **Micro-Interactions & Page Transitions:** Hand-drawn SVG bezier underlines on link hover (`DrawSVG`), double-bordered `#19322C` / `#F0D8A8` spotlight CTA pill, desktop cursor ink-ripple on click, and full-screen SVG ribbon page transitions with route-specific labels.
