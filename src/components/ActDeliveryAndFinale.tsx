import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DELIVERY_STEPS, INDUSTRIES } from '../data/genemaxData';
import { ArrowUpRight, Compass, PenTool, Hammer, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STEP_ICONS = [Compass, PenTool, Hammer, Rocket];

interface ActDeliveryAndFinaleProps {
  onOpenContact: () => void;
}

export function ActDeliveryAndFinale({ onOpenContact }: ActDeliveryAndFinaleProps) {
  const deliveryRef = useRef<HTMLElement | null>(null);
  const beamRef = useRef<HTMLDivElement | null>(null);
  const [stepsRevealed, setStepsRevealed] = useState(false);

  useEffect(() => {
    const el = deliveryRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStepsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);

    const ctx = gsap.context(() => {
      if (beamRef.current) {
        gsap.fromTo(
          beamRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: deliveryRef.current,
              start: 'top 65%',
              end: 'center center',
              scrub: 1,
            },
          }
        );
      }
    }, deliveryRef);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <>
      {/* ACT 04: HOW WE DELIVER & INDUSTRIES */}
      <section
        id="delivery"
        ref={deliveryRef}
        className="relative z-20 bg-[#000926]/95 text-white py-24 sm:py-32 px-4 sm:px-8 border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#8020F0] font-semibold">
              ACT 04 · HOW WE DELIVER
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
              Precision Execution, Four Stages.
            </h2>
            <p className="text-sm sm:text-base text-white/65">
              Project scope, integrations, compliance requirements, and delivery
              timelines tailored to every engagement.
            </p>
          </div>

          {/* Connecting Scroll-Scrubbed Beam (Desktop) */}
          <div className="relative">
            <div className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-0.5 bg-white/10 overflow-hidden">
              <div
                ref={beamRef}
                className="w-full h-full bg-gradient-to-r from-[#3000A0] via-[#6000F0] to-[#FFFFFF] origin-left"
              />
            </div>

            <div
              className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-700 ease-out ${
                stepsRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {DELIVERY_STEPS.map((step, idx) => {
                const Icon = STEP_ICONS[idx % STEP_ICONS.length];
                return (
                  <div
                    key={step.number}
                    className="delivery-step-card relative rounded-3xl bg-[#001040]/85 border border-white/12 hover:border-[#8020F0]/70 p-7 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between gap-6"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-[#6000F0] text-white flex items-center justify-center glow-violet-sm">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono-tech text-2xl font-bold text-white/25">
                          {step.number}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-white tracking-wide mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-white/70 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                      {step.deliverables.map((d) => (
                        <span
                          key={d}
                          className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[#000926] border border-[#6000F0]/40 text-white/80"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Solutions Across Industries */}
          <div className="mt-24 pt-16 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#8020F0] font-semibold">
                  SOLUTIONS ACROSS INDUSTRIES
                </span>
                <h3 className="font-display text-2xl sm:text-4xl font-bold text-white mt-2">
                  Tailored for High-Impact Sectors.
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-white/60 max-w-md">
                GENEMAX tailors AI, engineering, and operational services to each
                industry&apos;s compliance, integration, and scale demands.
              </p>
            </div>

            {/* Dual-track Marquee */}
            <div className="relative overflow-hidden py-3 space-y-4">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#000926] to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#000926] to-transparent z-10" />

              <div className="flex gap-4 w-max animate-marquee-left">
                {[...INDUSTRIES, ...INDUSTRIES].map((ind, i) => (
                  <div
                    key={`${ind}-1-${i}`}
                    className="px-6 py-3.5 rounded-full bg-[#001040] border border-[#6000F0]/35 text-sm font-semibold text-white whitespace-nowrap shadow-lg"
                  >
                    {ind}
                  </div>
                ))}
              </div>

              <div className="flex gap-4 w-max animate-marquee-right">
                {[...INDUSTRIES.slice().reverse(), ...INDUSTRIES.slice().reverse()].map(
                  (ind, i) => (
                    <div
                      key={`${ind}-2-${i}`}
                      className="px-6 py-3.5 rounded-full bg-white/5 border border-white/15 text-sm font-medium text-white/85 whitespace-nowrap"
                    >
                      {ind}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT 05: FINALE — LET'S BUILD WHAT'S NEXT */}
      <section
        id="finale"
        className="relative z-20 min-h-[85vh] flex flex-col items-center justify-center px-4 sm:px-8 py-28 text-center overflow-hidden"
      >
        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <span className="font-mono-tech text-xs uppercase tracking-[0.32em] text-[#8020F0] font-semibold">
            ACT 05 · THE NEXT CHAPTER
          </span>

          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[0.98] text-logo-gradient">
            Let&apos;s Build What&apos;s Next.
          </h2>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-white/75 leading-relaxed">
            Partner with GENEMAX IT SOLUTION to architect your AI agents,
            enterprise software, cloud infrastructure, and digital growth engine.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={onOpenContact}
              className="group flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#6000F0] hover:bg-[#7010F0] text-white font-semibold text-sm sm:text-base glow-violet transition-all duration-300 cursor-pointer"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href="https://www.genemaxit.com"
              target="_blank"
              rel="noreferrer"
              className="px-7 py-4 rounded-full bg-[#001040]/85 border border-white/15 hover:border-[#8020F0] text-sm font-medium text-white/90 transition-all duration-300"
            >
              www.genemaxit.com
            </a>
          </div>
        </div>

        {/* Footer */}
        <footer className="relative z-10 mt-24 pt-10 border-t border-white/10 w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <img
            src="/genemax-logo-dark.png"
            alt="GENEMAX IT SOLUTION"
            className="h-6 w-auto opacity-85"
          />
          <div>
            GENEMAX IT SOLUTION · Complete Service Portfolio · www.genemaxit.com
          </div>
        </footer>
      </section>
    </>
  );
}
