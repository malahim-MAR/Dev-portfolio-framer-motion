'use client';

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useEffect, useReducer, useState } from 'react';
import { stack, socials } from '@/lib/portfolio';

const ease = [0.16, 1, 0.3, 1] as const;
// A slower, low-bounce handoff gives each icon time to settle before the next.
const morphSpring = { type: 'spring' as const, duration: 0.95, bounce: 0.08 };
const popSpring = { type: 'spring' as const, stiffness: 75, damping: 20 };
type State = { phase: 'name' | 'slot' | 'morph' | 'socials' | 'idle'; index: number };
type Action = 'NAME_DONE' | 'RELEASE' | 'LANDED' | 'SETTLED' | 'SKIP' | 'REPLAY';
let introSeen = false; // Survives client navigation, resets on a fresh document load.

function reducer(state: State, action: Action): State {
  if (action === 'SKIP') return { phase: 'idle', index: 8 };
  if (action === 'REPLAY') return { phase: 'name', index: 0 };
  if (action === 'NAME_DONE' && state.phase === 'name') return { phase: 'morph', index: 0 };
  if (action === 'RELEASE' && state.phase === 'slot') return { ...state, phase: 'morph' };
  if (action === 'LANDED' && state.phase === 'morph') return state.index === 7 ? { phase: 'socials', index: 8 } : { phase: 'slot', index: state.index + 1 };
  if (action === 'SETTLED' && state.phase === 'socials') return { phase: 'idle', index: 8 };
  return state;
}

export default function PortfolioIntro() {
  const [state, dispatch] = useReducer(reducer, { phase: 'name', index: 0 });
  const [cycle, setCycle] = useState(0);
  const reduced = useReducedMotion();
  const x = useMotionValue(50);
  const y = useMotionValue(50);
  const lightX = useSpring(x, { stiffness: 45, damping: 25 });
  const lightY = useSpring(y, { stiffness: 45, damping: 25 });
  const [light, setLight] = useState({ x: 50, y: 50 });
  const idle = state.phase === 'idle';
  const showSocials = state.phase === 'socials' || idle;
  const placed = state.phase === 'name' ? 0 : state.phase === 'morph' ? state.index + 1 : state.index;

  useEffect(() => {
    if (introSeen || reduced) dispatch('SKIP');
  }, [reduced]);

  useEffect(() => { if (idle) introSeen = true; }, [idle]);

  useEffect(() => {
    if (state.phase !== 'name') return;
    setCycle(0);
    const timer = window.setInterval(() => setCycle(value => (value + 1) % stack.length), 400);
    return () => window.clearInterval(timer);
  }, [state.phase]);

  useEffect(() => {
    const unsubX = lightX.on('change', value => setLight(old => ({ ...old, x: value })));
    const unsubY = lightY.on('change', value => setLight(old => ({ ...old, y: value })));
    return () => { unsubX(); unsubY(); };
  }, [lightX, lightY]);

  const ActiveIcon = stack[state.phase === 'name' ? cycle : Math.min(state.index, 7)].icon;

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-black text-white" onPointerDown={() => { if (!idle) dispatch('SKIP'); }}
      onPointerMove={event => { if (idle && !reduced) { x.set(event.clientX / window.innerWidth * 100); y.set(event.clientY / window.innerHeight * 100); } }}>
      <h1 className="sr-only">Sardar Malahim — Developer portfolio</h1>
      <motion.header className="masthead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
        <a href="/" className="wordmark" aria-label="Sardar Malahim homepage">sm<span>©</span></a>
        <span className="masthead-title">SARDAR MALAHIM <span>/</span> DEVELOPER</span>
        <span className="edition">PORTFOLIO — 2026</span>
      </motion.header>

      <div className="portfolio-grid">
        {Array.from({ length: 16 }, (_, index) => <div className="grid-cell" key={index} />)}
      </div>

      <div className="card-stage">
      <AnimatePresence>
        {state.phase === 'name' && <motion.div key="name" className="name-stage" initial={{ x: '100vw', y: '-50%', opacity: 0, filter: 'blur(8px)' }} animate={{ x: 0, y: '-50%', opacity: 1, filter: 'blur(0px)' }} exit={{ x: '-100vw', opacity: 0, filter: 'blur(8px)', transition: { duration: 1, ease } }} transition={{ duration: 1.8, ease }}>
          <p className="eyebrow">IDEAS INTO INTERFACES.</p>
          <p className="hero-name">Sardar<br /><span>Malahim</span><span className="name-period">.</span></p>
          <motion.p className="name-caption" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 2 }} onAnimationComplete={() => dispatch('NAME_DONE')}>A developer. A toolkit. Endless possibilities.</motion.p>
        </motion.div>}

        {(state.phase === 'name' || state.phase === 'slot') && <motion.div key={`slot-${state.index}`} layoutId={`stack-${state.index}`} className="floating-slot" style={{ borderRadius: 22 }} transition={{ layout: morphSpring, default: { duration: 0.45, ease } }}>
          <motion.div key={state.phase === 'name' ? cycle : 'ready'} initial={{ opacity: 0, scale: 0.9, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: state.phase === 'slot' ? 0.4 : 0.32, delay: state.phase === 'slot' ? 0.12 : 0, ease }} onAnimationComplete={() => { if (state.phase === 'slot') dispatch('RELEASE'); }}>
            <ActiveIcon aria-hidden />
          </motion.div>
          <span className="slot-caption">{state.phase === 'name' ? 'ASSEMBLING MY WORLD' : stack[state.index].name}</span>
        </motion.div>}

        {stack.slice(0, placed).map((item, index) => {
          const Icon = item.icon;
          return <motion.a key={`card-${index}`} layoutId={`stack-${index}`} className="stack-card portfolio-card" style={{ left: `calc(${index % 4 * 25}% + 6px)`, top: `calc(${Math.floor(index / 4) * 25}% + 6px)`, borderRadius: 22 }} href={item.href} target="_blank" rel="noopener noreferrer" tabIndex={idle ? 0 : -1} aria-label={`${item.name} repositories on GitHub`} transition={{ layout: morphSpring, default: { duration: 0.45, ease } }} onLayoutAnimationComplete={() => { if (state.phase === 'morph' && state.index === index) dispatch('LANDED'); }} whileHover={idle ? { scale: 1.015, zIndex: 10, backgroundColor: 'rgba(255,255,255,0.07)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.35), 0 0 36px rgba(255,255,255,0.07)' } : undefined}>
            <motion.div className="card-interior" initial={{ scale: 1.025 }} animate={{ scale: 1 }} transition={morphSpring}>
              <span className="card-category">{item.category}</span>
              <Icon className="stack-logo" aria-hidden />
              <div className="card-bottom"><h2>{item.name}</h2><span className="card-action">VIEW CODE</span></div>
              <p className="card-description">{item.description}</p>
            </motion.div>
          </motion.a>;
        })}

        {showSocials && <motion.div key="connect" className="connect-panel" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }}>
          <span className="eyebrow">THE OTHER SIDE OF THE SCREEN</span>
          <p>Good things start<br />with a <span>hello.</span></p>
          <span className="connect-caption">Have something in mind? Let’s build it.</span>
          <span className="connect-mark" aria-hidden>✳</span>
        </motion.div>}

        {showSocials && socials.map((item, index) => {
          const Icon = item.icon;
          return <motion.a key={item.name} href={item.href} target={item.href.startsWith('https') ? '_blank' : undefined} rel="noopener noreferrer" className="social-card portfolio-card" style={{ left: `calc(${(index % 2 + 2) * 25}% + 6px)`, top: `calc(${(Math.floor(index / 2) + 2) * 25}% + 6px)`, borderRadius: 22 }} initial={reduced ? false : { opacity: 0, scale: 0.96, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ ...popSpring, delay: idle ? 0 : 0.25 + index * 0.12 }} onAnimationComplete={() => { if (index === socials.length - 1) dispatch('SETTLED'); }} whileHover={idle ? { scale: 1.015, zIndex: 10, backgroundColor: 'rgba(255,255,255,0.07)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.35), 0 0 36px rgba(255,255,255,0.07)' } : undefined} tabIndex={idle ? 0 : -1}>
            <span className="card-category">{item.label}</span><Icon className="social-logo" aria-hidden /><h2>{item.name}</h2><span className="social-handle">{item.handle}</span>
          </motion.a>;
        })}
      </AnimatePresence>
      </div>

      {idle && !reduced && <motion.div className="ambient-light" initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} transition={{ duration: 2 }} style={{ background: `radial-gradient(550px circle at ${light.x}% ${light.y}%, rgba(255,255,255,0.055), transparent 75%)` }} />}

      {!idle && <div className="absolute inset-0 z-40" aria-hidden="true" />}

      <footer className="footer-bar"><span>{idle ? 'INDEPENDENT DEVELOPER' : 'A LITTLE INTRODUCTION'}</span><span className="footer-center">{idle ? 'BUILT WITH INTENTION.' : `${String(Math.min(placed, 8)).padStart(2, '0')} / 08 — THE TOOLKIT`}</span>
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.4 }} onClick={event => { event.stopPropagation(); if (idle) { setCycle(0); dispatch('REPLAY'); } else dispatch('SKIP'); }} onPointerDown={event => event.stopPropagation()}>{idle ? 'REPLAY INTRO' : 'SKIP INTRO'}<span aria-hidden>{idle ? '↻' : '×'}</span></motion.button>
      </footer>
      <div className="sr-only" role="status" aria-live="polite">{idle ? 'Portfolio ready. Explore my toolkit and get in touch.' : 'Playing portfolio introduction. Use Skip intro to continue.'}</div>
    </main>
  );
}
