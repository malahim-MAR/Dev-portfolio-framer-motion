# Sardar Malahim — Portfolio

Desktop-first, monochrome portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and React Icons.

## Run

```sh
npm install
npm run dev
```

Open http://localhost:3000. Production: `npm run build`, then `npm start`. Type check: `npm run typecheck`.

## Intro

The reducer in `src/components/portfolio-intro.tsx` advances through name → morph → slot → socials → idle. Animation-completion events drive handoffs; no wall-clock timeout schedules the sequence. The icon reel interval only changes the preview icon.

Each stack icon shares a layout ID between the floating slot and its destination card, inside one AnimatePresence. The revised, slower sequence uses a 3.2-second opening, 950ms low-bounce morphs, and a 520ms slot reveal/pause between flights. It targets roughly 15–17 seconds, prioritizing deliberate pacing over the original eight-second brief. Socials use stiffness 75 / damping 20 with 120ms stagger. Rounded, translucent monochrome cards have 12px gutters and soft glass highlights.

Click anywhere during the intro or use Skip intro. Replay intro restarts it. A module-level flag remembers completion across soft navigation, while a fresh page load starts a new intro. Reduced-motion preferences skip the intro and disable ambient motion.

## Content

Edit `src/lib/portfolio.ts` for stack and contact destinations. Four verified social links occupy four cells in the lower half; a contact panel spans the other four cells. No invented profiles, experience claims, or résumé download. Stack cards open searches within the supplied GitHub account’s repositories; replace these with specific project URLs when available.

The layout intentionally targets desktop only, as requested.
