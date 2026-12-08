import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '../data/genemaxData';
import {
  Cloud,
  Globe,
  TrendingUp,
  Headphones,
  Users,
  Server,
  ShieldCheck,
  Briefcase,
  CheckCircle2,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const SCALE_SERVICES = SERVICES.filter((s) => s.act === 'scale');

const SCENE_PAIRS = [
  {
    label: '09–10 · Cloud & Apps',
    items: [SCALE_SERVICES[0], SCALE_SERVICES[1]],
  },
  {
    label: '11–12 · Growth & CX',
    items: [SCALE_SERVICES[2], SCALE_SERVICES[3]],
  },
  {
    label: '13–14 · Talent & Infra',
    items: [SCALE_SERVICES[4], SCALE_SERVICES[5]],
  },
  {
    label: '15–16 · Cyber & Trade',
    items: [SCALE_SERVICES[6], SCALE_SERVICES[7]],
  },
];

const ICON_MAP: Record<string, typeof Cloud> = {
  '09': Cloud,
  '10': Globe,
  '11': TrendingUp,
  '12': Headphones,
  '13': Users,
  '14': Server,
  '15': ShieldCheck,
  '16': Briefcase,
};

export function ActEnterpriseScale() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pairRefs = useRef<(HTMLDivElement | null)[]>([]);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const [activePair, setActivePair] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=320%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              SCENE_PAIRS.length - 1,
              Math.floor(self.progress * SCENE_PAIRS.length)
            );
            setActivePair(idx);
          },
        },
      });

      if (haloRef.current) {
        tl.to(
          haloRef.current,
          {
            rotation: 120,
            scale: 1.25,
            duration: 1,
            ease: 'none',
          },
          0
        );
      }

      // Zoom-in -> focus -> zoom-past camera transitions for each pair
      SCENE_PAIRS.forEach((_, idx) => {
        const el = pairRefs.current[idx];
        if (!el) return;
        const seg = 1 / SCENE_PAIRS.length;
        const start = idx * seg;

        if (idx === 0) {
          tl.fromTo(
            el,
            { scale: 0.85, opacity: 0.2, filter: 'blur(6px)' },
            { scale: 1, opacity: 1, filter: 'blur(0px)', duration: seg * 0.3, ease: 'power2.out' },
            0
          );
        } else {
          tl.fromTo(
            el,
            { scale: 0.78, opacity: 0, filter: 'blur(12px)', y: 30 },
            { scale: 1, opacity: 1, filter: 'blur(0px)', y: 0, duration: seg * 0.32, ease: 'power3.out' },
            start
          );
        }

        if (idx < SCENE_PAIRS.length - 1) {
          tl.to(
            el,
            {
              scale: 1.22,
              opacity: 0,
              filter: 'blur(12px)',
              y: -24,
              duration: seg * 0.3,
              ease: 'power2.in',
            },
            start + seg * 0.7
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="enterprise-scale"
      ref={sectionRef}
      className="relative z-10 h-screen w-full overflow-hidden flex flex-col justify-center px-4 sm:px-8 pt-16 pb-10"
    >
      {/* Rotating Ambient Halo Ring */}
      <div
        ref={haloRef}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] sm:w-[760px] sm:h-[760px] rounded-full border border-[#6000F0]/25 shadow-[0_0_140px_rgba(96,0,240,0.2)]"
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto flex flex-col h-full max-h-[820px] justify-between py-4">
        {/* Top Header & Scene Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#8020F0] font-semibold">
              ACT 03 · FULL-SPECTRUM ENTERPRISE SCALE
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-white mt-1.5">
              Cloud, Growth, Talent &amp; Resilient Operations.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {SCENE_PAIRS.map((pair, idx) => (
              <div
                key={pair.label}
                className={`font-mono-tech text-[11px] px-3 py-1.5 rounded-full border transition-all duration-300 ${
                  idx === activePair
                    ? 'bg-[#6000F0] text-white border-[#8020F0] glow-violet-sm'
                    : 'bg-[#001040]/70 text-white/50 border-white/10'
                }`}
              >
                {pair.label}
              </div>
            ))}
          </div>
        </div>

        {/* Pinned 3D Depth-Zoom Stage */}
        <div className="relative flex-1 flex items-center justify-center my-4">
          {SCENE_PAIRS.map((pair, idx) => (
            <div
              key={pair.label}
              ref={(el) => {
                pairRefs.current[idx] = el;
              }}
              className={`absolute inset-0 flex items-center justify-center ${
                idx === activePair ? 'pointer-events-auto' : 'pointer-events-none opacity-0'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full">
                {pair.items.map((svc) => {
                  const Icon = ICON_MAP[svc.number] ?? Cloud;
                  return (
                    <article
                      key={svc.id}
                      className="relative rounded-3xl bg-gradient-to-br from-[#001040]/90 via-[#000926]/95 to-[#3000A0]/40 border border-[#6000F0]/40 p-6 sm:p-8 backdrop-blur-xl shadow-[0_0_60px_-15px_rgba(96,0,240,0.45)] overflow-hidden"
                    >
                      <div className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-[#6000F0]/20 blur-3xl pointer-events-none" />

                      <div className="relative z-10 space-y-4">
                        <div className="flex items-start gap-4">
                          <div className="w-11 h-11 rounded-2xl bg-[#6000F0] text-white flex items-center justify-center shrink-0 glow-violet-sm">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono-tech text-xs font-bold text-[#8020F0]">
                                {svc.number}
                              </span>
                              <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-white/80">
                                {svc.metricValue}
                              </span>
                            </div>
                            <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5 leading-snug">
                              {svc.title}
                            </h3>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                          {svc.summary}
                        </p>

                        <ul className="space-y-2 pt-2 border-t border-white/10">
                          {svc.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#8020F0] shrink-0 mt-0.5" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
