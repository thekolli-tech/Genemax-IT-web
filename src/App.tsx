import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Analytics } from '@vercel/analytics/react';

import { ScrollVideoCanvas } from './components/ScrollVideoCanvas';
import { CustomCursor } from './components/CustomCursor';
import { CinematicHeader } from './components/CinematicHeader';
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

  const [contactOpen, setContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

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

  const handleOpenServiceEnquiry = useCallback((serviceTitle?: string) => {
    setSelectedService(serviceTitle);
    setContactOpen(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#000926] text-white selection:bg-[#6000F0] selection:text-white">
      <CustomCursor />

      {/* 60fps Scroll-Scrubbed Generative Video Canvas */}
      <ScrollVideoCanvas progressRef={progressRef} velocityRef={velocityRef} />

      {/* Subtle Cinematic Film-Grain Overlay */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none film-grain opacity-50"
      />

      {/* Floating Header */}
      <CinematicHeader
        onJumpTo={handleJumpTo}
        onOpenContact={() => handleOpenServiceEnquiry(undefined)}
      />

      {/* Story Acts */}
      <main className="relative z-10">
        <ActPrologue />
        <ActIntelligenceCore onSelectService={handleOpenServiceEnquiry} />
        <ActEngineeringFoundry onSelectService={handleOpenServiceEnquiry} />
        <ActEnterpriseScale onSelectService={handleOpenServiceEnquiry} />
        <ActDeliveryAndFinale onOpenContact={() => handleOpenServiceEnquiry(undefined)} />
      </main>

      <ContactModal
        isOpen={contactOpen}
        initialService={selectedService}
        onClose={() => setContactOpen(false)}
      />

      <Analytics />
    </div>
  );
}

export default App;
