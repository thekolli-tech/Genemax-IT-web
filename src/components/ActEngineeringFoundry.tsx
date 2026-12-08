import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '../data/genemaxData';
import { CheckCircle2, Code2, Eye, Workflow, ShieldAlert, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FOUNDRY_SERVICES = SERVICES.filter((s) => s.act === 'foundry');
const FOUNDRY_ICONS = [Code2, Eye, Workflow, ShieldAlert];

const WAVE_PATHS = [
  'M0,28 Q40,8 80,28 T160,28 T240,28 T320,28',
  'M0,24 C30,4 50,44 80,24 C110,4 130,44 160,24 C190,4 210,44 240,24 C270,4 290,44 320,24',
  'M0,28 L35,28 L50,10 L70,44 L90,14 L110,38 L130,28 L320,28',
  'M0,28 Q20,12 40,28 T80,28 T120,28 T160,28 T200,28 T240,28 T280,28 T320,28',
];

interface ActEngineeringFoundryProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function ActEngineeringFoundry({ onSelectService }: ActEngineeringFoundryProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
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
        <div>
          <span className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#8020F0] font-semibold">
            ACT 02 · THE ENGINEERING FOUNDRY
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
            Build. Sense. Integrate. Harden.
          </h2>
        </div>
      </div>

      {/* Horizontal Cinema Track */}
      <div
        ref={trackRef}
        className="flex flex-col lg:flex-row gap-8 px-4 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2))] lg:w-max"
      >
        {FOUNDRY_SERVICES.map((svc, idx) => {
          const Icon = FOUNDRY_ICONS[idx % FOUNDRY_ICONS.length];
          const wavePath = WAVE_PATHS[idx % WAVE_PATHS.length];

          return (
            <article
              key={svc.id}
              className="group relative w-full lg:w-[700px] xl:w-[780px] shrink-0 rounded-[2rem] bg-gradient-to-br from-[#001040]/80 via-[#000926]/90 to-[#3000A0]/45 border border-[#6000F0]/35 hover:border-[#8020F0] p-7 sm:p-10 backdrop-blur-xl transition-all duration-500 shadow-[0_0_80px_-20px_rgba(96,0,240,0.45)] overflow-hidden"
            >
              {/* Oversized Sculptural Watermark Numeral */}
              <div className="pointer-events-none select-none absolute -bottom-8 right-4 font-display text-[170px] sm:text-[220px] font-bold leading-none text-white/[0.04] group-hover:text-[#8020F0]/[0.12] transition-colors duration-500">
                {svc.number}
              </div>

              {/* Ambient Violet Corner Glow */}
              <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#6000F0]/25 blur-3xl group-hover:bg-[#8020F0]/45 transition-colors duration-500 pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full justify-between gap-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#6000F0] flex items-center justify-center text-white glow-violet-sm">
                      <Icon className="w-6 h-6 text-white" />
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

                  {onSelectService && (
                    <button
                      type="button"
                      onClick={() => onSelectService(svc.title)}
                      className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#6000F0] text-[11px] font-semibold text-white transition-colors cursor-pointer shrink-0"
                    >
                      <span>Discuss</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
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

                {/* Live Animated Telemetry Waveform */}
                <div className="pt-2 flex items-center gap-4">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45 shrink-0">
                    SIGNAL · {svc.metricLabel}
                  </span>
                  <svg
                    viewBox="0 0 320 52"
                    className="w-full h-8 overflow-visible"
                    aria-hidden="true"
                  >
                    <path
                      d={wavePath}
                      fill="none"
                      stroke="rgba(128, 32, 240, 0.25)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d={wavePath}
                      fill="none"
                      stroke="rgba(128, 32, 240, 0.9)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      className="animate-wave-flow"
                    />
                  </svg>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
