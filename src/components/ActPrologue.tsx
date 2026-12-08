import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function ActPrologue() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const logoStageRef = useRef<HTMLDivElement | null>(null);
  const headlineStageRef = useRef<HTMLDivElement | null>(null);
  const manifestoStageRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // Stage 1 -> 2: Logo zooms & dissolves into depth, ring expands
      tl.to(
        logoStageRef.current,
        {
          scale: 2.2,
          opacity: 0,
          filter: 'blur(12px)',
          duration: 0.38,
          ease: 'power2.inOut',
        },
        0
      )
        .to(
          ringRef.current,
          {
            scale: 3.6,
            opacity: 0,
            rotation: 45,
            duration: 0.45,
            ease: 'power2.inOut',
          },
          0
        )
        // Stage 2: Kinetic Headline enters from depth
        .fromTo(
          headlineStageRef.current,
          {
            scale: 0.78,
            opacity: 0,
            y: 40,
            filter: 'blur(10px)',
          },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.3,
            ease: 'power3.out',
          },
          0.22
        )
        .to(
          headlineStageRef.current,
          {
            scale: 1.25,
            opacity: 0,
            filter: 'blur(10px)',
            duration: 0.28,
            ease: 'power2.in',
          },
          0.58
        )
        // Stage 3: Manifesto enters and settles before Act 01
        .fromTo(
          manifestoStageRef.current,
          {
            scale: 0.85,
            opacity: 0,
            y: 36,
          },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.25,
            ease: 'power3.out',
          },
          0.74
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="prologue"
      ref={sectionRef}
      className="relative z-10 h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Orbital Halo Ring */}
      <div
        ref={ringRef}
        className="absolute w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] rounded-full border border-[#6000F0]/35 shadow-[0_0_120px_rgba(96,0,240,0.3)] pointer-events-none flex items-center justify-center"
      >
        <div className="w-[82%] h-[82%] rounded-full border border-white/10 animate-pulse-ring" />
      </div>

      {/* Frame 1: Logo Opening Title */}
      <div
        ref={logoStageRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#001040]/80 border border-[#6000F0]/40 mb-8 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-[#8020F0]" />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/85">
            Interactive Film · Scroll to Direct
          </span>
        </div>

        <img
          src="/genemax-logo-dark.png"
          alt="GENEMAX IT SOLUTION"
          className="w-[min(82vw,540px)] h-auto object-contain drop-shadow-[0_0_45px_rgba(96,0,240,0.45)] mb-6"
        />

        <p className="max-w-xl text-sm sm:text-base text-white/70 leading-relaxed font-normal">
          Software engineering, advanced AI, automation, digital marketing,
          IT infrastructure, and business support—unified into one intelligent foundry.
        </p>

        <div className="mt-12 flex flex-col items-center gap-2 text-white/50">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.3em]">
            Scroll to Enter
          </span>
          <ChevronDown className="w-5 h-5 text-[#8020F0] animate-bounce" />
        </div>
      </div>

      {/* Frame 2: Kinetic Title Sequence */}
      <div
        ref={headlineStageRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none opacity-0"
      >
        <span className="font-mono-tech text-xs uppercase tracking-[0.35em] text-[#8020F0] mb-5">
          ACT 00 · THE THESIS
        </span>
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-[0.95] text-logo-gradient max-w-5xl">
          INTELLIGENCE.
          <br />
          ENGINEERED.
        </h1>
        <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/75">
          Where autonomous AI agents, enterprise software, and resilient infrastructure
          converge into measurable business velocity.
        </p>
      </div>

      {/* Frame 3: Transition Manifesto */}
      <div
        ref={manifestoStageRef}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none opacity-0"
      >
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-[#6000F0]" />
            <span className="font-mono-tech text-xs uppercase tracking-[0.28em] text-white/70">
              16 Specialized Disciplines
            </span>
            <span className="h-px w-10 bg-[#6000F0]" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            From{' '}
            <span className="text-violet-gradient">first AI strategy</span> to{' '}
            <span className="text-violet-gradient">global enterprise scale</span>.
          </h2>
          <p className="mt-5 text-sm sm:text-base text-white/65 max-w-xl mx-auto">
            Keep scrolling to step inside each chapter of the Genemax portfolio.
          </p>
        </div>
      </div>
    </section>
  );
}
