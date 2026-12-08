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
  ArrowUpRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const SCALE_SERVICES = SERVICES.filter((s) => s.act === 'scale');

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

interface ActEnterpriseScaleProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function ActEnterpriseScale({ onSelectService }: ActEnterpriseScaleProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wheelRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean };
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: isDesktop ? '+=340%' : '+=200%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              SCALE_SERVICES.length - 1,
              Math.floor(self.progress * SCALE_SERVICES.length)
            );
            setActiveIndex(idx);
            if (wheelRef.current) {
              const targetRot = -self.progress * 315;
              wheelRef.current.style.transform = `rotate(${targetRot}deg)`;
            }
          },
        });
      }
    );

    return () => mm.revert();
  }, []);

  const active = SCALE_SERVICES[activeIndex];
  const ActiveIcon = ICON_MAP[active.number] ?? Cloud;
  const radius = 158; // px on desktop wheel

  return (
    <section
      id="enterprise-scale"
      ref={sectionRef}
      className="relative z-10 h-screen w-full overflow-hidden flex items-center justify-center px-4 sm:px-8 pt-16 pb-10"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Rotating 8-Node Orbital Dial */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="relative w-[320px] h-[320px] sm:w-[390px] sm:h-[390px] flex items-center justify-center">
            {/* Outer Orbital Rings */}
            <div className="absolute inset-3 rounded-full border border-[#6000F0]/35 shadow-[0_0_90px_rgba(96,0,240,0.28)]" />
            <div className="absolute inset-12 rounded-full border border-dashed border-white/15" />

            {/* Focal Beam pointing to 3 o'clock */}
            <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-y-1/2 w-[56%] h-0.5 bg-gradient-to-r from-[#6000F0] via-[#8020F0] to-transparent pointer-events-none z-10" />

            {/* Center Core */}
            <div className="relative z-20 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-[#6000F0] via-[#3000A0] to-[#001040] border border-[#8020F0]/70 flex flex-col items-center justify-center text-center glow-violet">
              <ActiveIcon className="w-6 h-6 text-white mb-1" />
              <span className="font-mono-tech text-xs font-bold text-white/90">
                {active.number} / 16
              </span>
              <span className="text-[10px] text-white/70 px-2 truncate max-w-[100px]">
                {active.category}
              </span>
            </div>

            {/* Rotating Wheel of 8 Nodes */}
            <div
              ref={wheelRef}
              className="absolute inset-0 transition-transform duration-150 ease-out"
            >
              {SCALE_SERVICES.map((svc, idx) => {
                const angleDeg = idx * 45;
                const angleRad = (angleDeg * Math.PI) / 180;
                const x = Math.cos(angleRad) * radius;
                const y = Math.sin(angleRad) * radius;
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: `translate(-50%, -50%) rotate(${-angleDeg}deg)`,
                    }}
                    className={`absolute w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-mono-tech text-xs font-bold transition-all duration-300 cursor-pointer border ${
                      isActive
                        ? 'bg-[#6000F0] text-white border-white scale-125 glow-violet z-30'
                        : 'bg-[#001040]/90 text-white/65 border-[#6000F0]/40 hover:border-white hover:text-white z-20'
                    }`}
                    title={svc.title}
                  >
                    <span
                      style={{
                        transform: `rotate(${angleDeg + activeIndex * 45}deg)`,
                        display: 'inline-block',
                      }}
                    >
                      {svc.number}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Sculptural Editorial Spotlight (No generic box) */}
        <div className="lg:col-span-7 space-y-5 relative">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#8020F0] font-semibold">
              ACT 03 · FULL-SPECTRUM SCALE
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-[#6000F0]/60 to-transparent" />
          </div>

          {/* Giant Watermark Numeral + Title */}
          <div className="relative">
            <div className="font-display text-7xl sm:text-9xl font-bold text-white/[0.06] leading-none select-none pointer-events-none">
              {active.number}
            </div>
            <div className="-mt-10 sm:-mt-14 relative z-10 space-y-3">
              <span className="inline-block font-mono-tech text-[11px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#6000F0]/25 border border-[#8020F0]/50 text-white">
                {active.metricLabel} · {active.metricValue}
              </span>
              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                {active.title}
              </h2>
            </div>
          </div>

          <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl">
            {active.summary}
          </p>

          {/* Kinetic Capability Strips */}
          <div className="space-y-2.5 pt-2">
            {active.bullets.map((bullet, i) => (
              <div
                key={bullet}
                className="group flex items-center gap-3 py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#001040]/80 to-transparent border-l-2 border-[#6000F0] hover:border-white transition-all duration-300"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <CheckCircle2 className="w-4 h-4 text-[#8020F0] shrink-0" />
                <span className="text-xs sm:text-sm text-white/90">{bullet}</span>
              </div>
            ))}
          </div>

          {onSelectService && (
            <button
              type="button"
              onClick={() => onSelectService(active.title)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#6000F0]/25 hover:bg-[#6000F0] border border-[#8020F0]/50 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <span>Discuss {active.shortTitle}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
