import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '../data/genemaxData';
import { CheckCircle2, Code2, Eye, Workflow, ShieldAlert } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FOUNDRY_SERVICES = SERVICES.filter((s) => s.act === 'foundry');

const FOUNDRY_ICONS = [Code2, Eye, Workflow, ShieldAlert];

export function ActEngineeringFoundry() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      if (!track) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 120);

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.abs(getScrollAmount())}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="engineering-foundry"
      ref={sectionRef}
      className="relative z-10 min-h-screen lg:h-screen overflow-hidden flex flex-col justify-center py-20 lg:py-0"
    >
      {/* Section Header */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 mb-8 lg:mb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#8020F0] font-semibold">
              ACT 02 · THE ENGINEERING FOUNDRY
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
              Build. Sense. Integrate. Harden.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-white/60 max-w-sm">
            Scroll to pan across our four core engineering &amp; AI safety disciplines.
          </p>
        </div>
      </div>

      {/* Horizontal Cinema Track */}
      <div
        ref={trackRef}
        className="flex flex-col lg:flex-row gap-6 px-4 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2))] lg:w-max"
      >
        {FOUNDRY_SERVICES.map((svc, idx) => {
          const Icon = FOUNDRY_ICONS[idx % FOUNDRY_ICONS.length];
          return (
            <article
              key={svc.id}
              className="group relative w-full lg:w-[680px] xl:w-[760px] shrink-0 rounded-3xl bg-gradient-to-br from-[#001040]/90 via-[#000926]/95 to-[#3000A0]/40 border border-white/12 hover:border-[#8020F0]/70 p-6 sm:p-10 backdrop-blur-xl transition-all duration-500 shadow-2xl overflow-hidden"
            >
              {/* Ambient Violet Corner Glow */}
              <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#6000F0]/25 blur-3xl group-hover:bg-[#8020F0]/40 transition-colors duration-500 pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full justify-between gap-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#6000F0]/25 border border-[#8020F0]/50 flex items-center justify-center text-white glow-violet-sm">
                      <Icon className="w-6 h-6 text-[#8020F0]" />
                    </div>
                    <div>
                      <span className="font-mono-tech text-xs uppercase tracking-widest text-[#8020F0]">
                        FRAME {svc.number} · {svc.metricValue}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                        {svc.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                  {svc.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10">
                  {svc.bullets.map((b) => (
                    <div
                      key={b}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#8020F0] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
