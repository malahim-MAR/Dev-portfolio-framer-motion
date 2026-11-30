# Portfolio Homepage Intro Animation — Build Prompt

Desktop only for now (no mobile/responsive work yet).

## Stack
- Next.js (App Router)
- Framer Motion for all animation
- Tailwind CSS for layout/styling
- React Icons (or your own SVG set) for stack logos

## Visual language
- Background: pure black (`#000`)
- Accent: pure white (`#fff`), no color — all highlights, borders, and glows are white/grayscale (use opacity levels like `rgba(255,255,255,0.1)` for subtle layers, `#fff` at full opacity for active/hover states)
- Icons rendered as white/monochrome (strip brand colors — e.g. React logo in white, not its usual cyan)
- Motion feel: motion-graphics style — eased spring curves, slight overshoot, no linear tweens. Use `ease: [0.16, 1, 0.3, 1]` (expo-out) for slides, and `type: "spring", stiffness: 120, damping: 14` for anything that should feel like it has weight (icon morph, grid pop-in).
- Everything staggered, nothing appears instantly — target 40–60ms stagger between repeated elements.

## Grid
4 columns × 4 rows = 16 cells, filling the viewport edge-to-edge (full-bleed, no page scroll during the sequence).
- Cells 1–8: my tech stack (React, Next.js, TypeScript, React Native, Shopify Liquid, WordPress, Tailwind, Supabase/Firebase — pick 8).
- Cells 9–16: GitHub + socials (GitHub, LinkedIn, Upwork, Contra, email, resume download, X/Twitter, WhatsApp — pick 8, or fewer centered if I don't have 8 real links).

## Sequence (phase by phase)

**Phase 1 — Name entrance (0.0s–1.2s)**
- "Sardar Malahim" slides in from the right edge to center, large type (think 8–10vw), expo-out ease, slight blur-to-sharp (`filter: blur(8px)` → `blur(0px)`) for a cinematic feel.
- At the same time, to the side of the name, a single icon box cycles through the 8 stack icons on a crossfade/scale loop (~400ms per icon), like a slot reel settling. This runs for ~1.5–2s total while the name holds center.

**Phase 2 — Name exit (overlap with phase 3 start)**
- Name slides out to the left and fades + blurs, mirroring the entrance (expo-out, ~0.6s).

**Phase 3 — Icon → grid morph (the "star" effect)**
- The cycling icon box stops on the first stack icon, then animates (using Framer Motion `layoutId`, e.g. `layoutId="stack-icon"`) from its floating position directly into grid cell (row 1, col 1), growing from a small icon into a full card (icon + stack name + maybe years used).
- Once it lands, the *next* icon appears in the same floating "slot" position and repeats the layoutId morph into cell (1,2), then (1,3)... through all 8 cells, left-to-right, top-to-bottom.
- Each morph: ~500–700ms, spring physics (see above), with a tiny scale-overshoot (1.05 → 1.0) on landing to sell the "settling into place" weight.
- Stagger each icon's start by ~150–250ms after the previous one lands, not after it starts — so there's a clear sequential rhythm, not a pile-up.

**Phase 4 — Remaining grid (cells 9–16)**
- Once all 8 stack cards are in place, the 8 social/GitHub cards pop into cells 9–16 together, staggered ~50ms apart, scale+fade in (no morph needed here — these can just appear, since they didn't come from the floating icon).

**Phase 5 — Idle / interactive state**
- Once the full 16-cell grid is populated, each card gets a hover state (scale 1.03, white glow border) and is clickable (stack cards could link to related projects; social cards link out).
- Add a subtle ambient animation to the whole grid at idle (e.g. a slow grid-wide shimmer or parallax tilt on mousemove) so it doesn't feel static once the entrance is done.

## Technical notes
- Use a single parent `AnimatePresence` + shared `layoutId` per stack icon so Framer Motion handles the position/size interpolation automatically — don't hand-roll the morph with separate enter/exit animations, it won't look smooth.
- Sequence the phases with a state machine (`useState` phase index or a small `useReducer`) rather than hardcoded delays, so timing stays in sync if animation durations change later.
- Respect total sequence length: aim for the full intro (name in → name out → all 16 cells settled) to land around 6–8 seconds. Longer starts to feel slow for a portfolio.
- Add a skip option (click/tap anywhere, or a small "skip intro" button fading in after 1s) so repeat visitors aren't stuck watching it.
- Don't run the full intro again on soft client-side route changes — only on a fresh load of the homepage.
