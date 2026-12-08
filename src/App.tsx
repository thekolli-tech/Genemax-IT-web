import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { STORY_CHAPTERS } from './data/genemaxData';
import { ScrollVideoCanvas } from './components/ScrollVideoCanvas';
import { CinematicHeader } from './components/CinematicHeader';
import { TimelineHUD } from './components/TimelineHUD';
import { ActPrologue } from './components/ActPrologue';
import { ActIntelligenceCore } from './components/ActIntelligenceCore';
import { ActEngineeringFoundry } from './components/ActEngineeringFoundry';
import { ActEnterpriseScale } from './components/ActEnterpriseScale';
import { ActDeliveryAndFinale } from './components/ActDeliveryAndFinale';
import { ContactModal } from './components/ContactModal';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const progressRef = useRef(0);
  const velocityRef = useRef(0);

  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);

  // Initialize Lenis smooth scrolling + GSAP ScrollTrigger sync
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: { progress: number; velocity: number }) => {
      ScrollTrigger.update();
      const prog = Math.max(0, Math.min(1, e.progress || 0));
      progressRef.current = prog;
      velocityRef.current = e.velocity || 0;

      // Determine active chapter from DOM positions
      const viewportMid = window.scrollY + window.innerHeight * 0.42;
      let currentIdx = 0;
      STORY_CHAPTERS.forEach((ch, idx) => {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= viewportMid) {
          currentIdx = idx;
        }
      });
      setActiveChapterIndex(currentIdx);
    });

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleJumpTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.4 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#000926] text-white selection:bg-[#6000F0] selection:text-white">
      {/* 60fps Scroll-Scrubbed Generative Video Canvas */}
      <ScrollVideoCanvas progressRef={progressRef} velocityRef={velocityRef} />

      {/* Subtle Cinematic Film-Grain Overlay */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none film-grain opacity-50"
      />

      {/* Floating Header & Chapter Rail */}
      <CinematicHeader
        activeChapterIndex={activeChapterIndex}
        onJumpTo={handleJumpTo}
        onOpenContact={() => setContactOpen(true)}
      />

      <TimelineHUD
        activeChapterIndex={activeChapterIndex}
        onJumpTo={handleJumpTo}
      />

      {/* Story Acts */}
      <main className="relative z-10">
        <ActPrologue />
        <ActIntelligenceCore />
        <ActEngineeringFoundry />
        <ActEnterpriseScale />
        <ActDeliveryAndFinale onOpenContact={() => setContactOpen(true)} />
      </main>

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}

export default App;
