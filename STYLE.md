# Johar Collective website style

## Visual concept
Editorial warmth with a confident local point of view. The dark forest canvas and generous type should feel like a small creative studio, while pale mint sections bring breathing room. Use candid Jharkhand creator photography as the human focal point. Avoid generic agency dashboards, glass effects, and excessive neon.

## Tokens
| Token | Value | Use |
| --- | --- | --- |
| Forest | `#091A14` | Main canvas, footer |
| Mint | `#A0F2CE` | Primary actions, small highlights |
| Warm white | `#FAFAF7` | Dark-surface copy |
| Pale mint | `#ECFCF5` | Light feature sections |
| Jade | `#087C54` | Accents on light surfaces |

## Type and layout
- Follow the supplied `copyStyling.docx` for the homepage rhythm and the brand guide for color and voice.
- Use Neue Haas Grotesk for headings, Projekt Blackbird for navigation and Season Sans for the second hero message when available. Outfit and Montserrat are the web fallbacks. System sans is the offline fallback.
- Use tight, uppercase display type for the hero with a mint second line. Use spaced uppercase labels and 2px corners on the primary actions.
- Keep the brand mark on the left of the 68px forest header and navigation on the right. Reduce the header to 58px on phones.
- Align the 3:4 work tiles to a shared baseline and vary their widths. During autoplay, increase their widths toward the third position from the right, then taper the last two. Hovering a card expands it to the largest size in place over 420ms. The other cards share the remaining width and the row keeps its height. Show six cards on desktop and five on phones.

## Interaction
- Desktop scrolling uses Lenis at 0.09 lerp. The hero and creator banner use ScrollTrigger with 0.5s scrub. Text finishes its reveal even if the visitor stops scrolling.
- The largest card advances after two seconds of actual autoplay. Hovering any card pauses the previous player immediately and loops the hovered reel. A paused autoplay setting still allows hover playback. Leaving the row restores the previous autoplay setting. Each story remembers its last hover position for the current page visit, even when the row moves. The progress bar tracks the full video. The next card starts after its 750ms slide finishes. Visitors can pause, use the arrows or swipe.
- Use 200ms navigation brackets, 400ms button sweeps, 500ms service expansion and 700ms photo crossfades. Manual campaign step changes use an 850ms view transition where supported.
- Honor reduced motion with native scrolling, visible copy, manual controls and a swipeable gallery.
- Keep form labels, keyboard focus indicators, validation feedback and submission status visible.
