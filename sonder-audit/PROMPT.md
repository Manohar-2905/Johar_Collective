Build a bespoke, editorial multi-page studio website (matching the exact layout, typography hierarchy, and GSAP/Lenis motion architecture of https://www.sondertattoolondon.com/) re-graded in the **Johar Studio** color system:

### 1. Visual & Color Grading System (Johar Studio Palette)
- **Outer Frame / Deep Matte Backdrop:** `#000000`
- **Primary Background:** Deep Forest Green `#182F29` (never pure white or blush pink)
- **Elevated Surfaces / Cards / Tarot Backs / FAQ Items:** `#19322C` with `1px solid #607870` hairline borders
- **Deep / Footer / Curtain Surface:** `#0F1F1B`
- **Display Headings & Hero Accents:** Warm Champagne Gold `#F0D8A8`
- **Italic Emphasis & Hand-Drawn Underlines:** Warm Sand `#E8D8C0`
- **Primary Body & UI Text:** Crisp Off-White `#F8F8F8`
- **Secondary / Metadata / Inactive Text:** Muted Sage `#C8D8D0`
- **Hairline Borders & Dividers:** `#607870`
- **Typography:** High-contrast editorial display serif (`MenoBanner` or `Cormorant Garamond` / `Playfair Display` fallback) for H1–H3 and oversized wordmarks; Swiss neo-grotesque sans (`PP Neue Montreal` or `Plus Jakarta Sans` / `Inter` fallback) at `18px` base for body, pills, and micro-labels.

### 2. Tech Stack & Motion Curves
- Use **Next.js (App Router)**, **Lenis** (`lerp: 0.1`, `wheelMultiplier: 0.8`) synced to `gsap.ticker` (`lagSmoothing(0)`), and **GSAP 3** (`ScrollTrigger`, `SplitText`, `CustomEase`, `DrawSVGPlugin`).
- Register these exact three `CustomEase` curves:
  - `ink`: `M0,0 C0.22,0.85 0.3,1 1,1`
  - `sonder`: `M0,0 C0.625,0.05 0,1 1,1`
  - `exit`: `M0,0 C0.5,0 0.75,0 1,1`
- Respect `prefers-reduced-motion: reduce` across all animations.

### 3. Required Sections & Interactive Mechanics
1. **Preloader Curtain:** Fullscreen `#0F1F1B` overlay with bottom `#F0D8A8` wordmark; stacked cards scale in (`0.5 -> 1`, `sonder` ease, `stagger: -0.05`), scatter outward (`exit` ease), then curtain drops (`yPercent: 100`, `1.5s`, `sonder` ease) as the hero scales in from `1.1` (`yPercent: -25 -> 0`).
2. **Adaptive Fixed Header + Expanding Bottom Mobile Nav:** Centered serif logo flanked by 6 links. Dynamically adapts contrast based on the underlying section behind the navbar's centerline. Mobile uses a morphing pill nav that expands `closedW×closedH -> openW×openH` (`0.65s`, `sonder` ease) with a `45°` `×` toggle (`ink` ease) and staggered link reveals (`yPercent: 100 -> 0`).
3. **Hero with Pointer & Auto-Intro Image Trail:** Oversized `#F0D8A8` display wordmark over a subtle botanical line-art watermark (`opacity: 0.08` in `#C8D8D0`). Runs a 2.2s sine-arc image trail on load, then spawns rotated (`±7°`), drifting (`46px`) images with `circle()` clip-path bloom (`0.66s`, `sonder` ease) and `blur(2.4px)` soak fade-out (`0.9s`, `exit` ease) on pointer move.
4. **Sinusoidal Values Wheel (`15°` Arc):** Pinned section where value keywords orbit a vertical arc, lighting up character-by-character (`--ink` + radial `--u` stagger) in `#F0D8A8` while corner botanical illustrations rotate/scale in (`scale: 0 -> 1`, `rotate: 45° -> 0°`, `yPercent: 50 -> 0`). Auto-advances every `1.8s` on `<992px` with a pause toggle.
5. **Stacking Artist / Team Showcase Cards:** Full-height sticky stacking cards (`yPercent: 0 -> 50`, `scale: 1 -> 0.92`, dim overlay `0 -> 0.5`, portrait parallax `yPercent: 0 -> 8`) with split-layer giant name behind/in-front of cutout portraits, style pills, bio, and hanging quote `“`.
6. **Interactive Tarot / Review Deck:** 5 cards fly in from alternating offscreen sides (`x: ±(innerWidth/2 + cardW)`, `rotate: ±22°`), stack, fan into an arc/grid, and flip `rotationY: 0 -> 180deg` (`1.2s`, `sonder` ease) with a pop (`yPercent: -6, scale: 1.05`). Clicking or pressing Enter/Space flips individual cards (`0.8s`, `ink` ease).
7. **Styles / Services Typographic Rows:** Full-width hairline-bordered rows (`#607870`) with pill tags on left, giant centered serif title, and circular thumbnail avatars on right; active state follows hover on desktop and viewport center on touch.
8. **SplitText Editorial Statement & FAQ Accordion:** Scroll-scrubbed `SplitText` reveal italicizing key phrases in `#F0D8A8` / `#E8D8C0`, followed by `#19322C` bordered FAQ accordion items.
9. **Parallax Footer with Live Clock & Sliced Wordmark:** Reveals from underneath (`yPercent: -25 -> 0`), displays live timezone open/closed status with a pulsing `#F0D8A8` dot (`2.4s` infinite pulse), and animates the 6-letter wordmark rising slice-by-slice (`clip-path: inset()`, `1.2s`, `sonder` ease, `stagger: 0.08`) followed by the sublogo words.
10. **Micro-Interactions & Page Transitions:** Hand-drawn SVG bezier underlines on link hover (`DrawSVGPlugin`, `0.5s`, `ink` ease), double-bordered `#19322C` / `#F0D8A8` spotlight CTA pill (`460ms cubic-bezier(.22, .85, .3, 1)`), desktop cursor ink-ripple on click, and full-screen SVG ribbon page transitions (`DrawSVGPlugin`, `power2.inOut`) with route-specific labels.
