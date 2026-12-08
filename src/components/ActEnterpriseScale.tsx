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
  ChevronDown,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const SCALE_SERVICES = SERVICES.filter((s) => s.act === 'scale');
const CATEGORIES = ['All', 'Cloud & Dev', 'Growth & CX', 'Infra & Security'];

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
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedId, setExpandedId] = useState<string | null>('private-ai-cloud');
  const [revealed, setRevealed] = useState(false);

  const filtered =
    selectedCategory === 'All'
      ? SCALE_SERVICES
      : SCALE_SERVICES.filter((s) => s.category === selectedCategory);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="enterprise-scale"
      ref={sectionRef}
      className="relative z-20 bg-white text-[#001040] py-24 sm:py-32 px-4 sm:px-8 rounded-t-[2.5rem] sm:rounded-t-[4rem] shadow-[0_-30px_90px_rgba(96,0,240,0.3)]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#6000F0] font-semibold">
              ACT 03 · FULL-SPECTRUM ENTERPRISE SCALE
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#001040] leading-tight">
              Cloud, Growth, Talent &amp; Resilient Operations.
            </h2>
            <p className="text-sm sm:text-base text-[#001040]/70 leading-relaxed">
              Beyond AI models—Genemax delivers the complete digital, cloud, marketing,
              staffing, cybersecurity, and operational backbone for modern enterprises.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer border ${
                    active
                      ? 'bg-[#6000F0] text-white border-[#6000F0] shadow-[0_8px_24px_-6px_rgba(96,0,240,0.5)]'
                      : 'bg-[#F4F2FF] text-[#001040]/75 border-[#001040]/10 hover:border-[#6000F0]/40 hover:text-[#001040]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 09–16 Bento Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-5 transition-all duration-700 ease-out ${
            revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {filtered.map((svc) => {
            const Icon = ICON_MAP[svc.number] ?? Cloud;
            const isExpanded = expandedId === svc.id;

            return (
              <div
                key={svc.id}
                className={`scale-card group rounded-3xl border transition-all duration-300 overflow-hidden ${
                  isExpanded
                    ? 'bg-[#001040] text-white border-[#6000F0] shadow-[0_24px_60px_-15px_rgba(0,16,64,0.45)]'
                    : 'bg-[#F4F2FF]/80 text-[#001040] border-[#001040]/10 hover:border-[#6000F0]/50 hover:bg-[#F4F2FF]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : svc.id)}
                  className="w-full text-left p-6 sm:p-7 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                          isExpanded
                            ? 'bg-[#6000F0] text-white'
                            : 'bg-white text-[#6000F0] border border-[#6000F0]/20'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`font-mono-tech text-xs font-bold ${
                              isExpanded ? 'text-[#8020F0]' : 'text-[#6000F0]'
                            }`}
                          >
                            {svc.number}
                          </span>
                          <span
                            className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                              isExpanded
                                ? 'bg-white/10 text-white/80'
                                : 'bg-white text-[#001040]/70'
                            }`}
                          >
                            {svc.category}
                          </span>
                        </div>
                        <h3 className="font-display text-lg sm:text-xl font-bold leading-snug">
                          {svc.title}
                        </h3>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 mt-1 ${
                        isExpanded
                          ? 'rotate-180 text-[#8020F0]'
                          : 'text-[#001040]/45'
                      }`}
                    />
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isExpanded ? 'text-white/75' : 'text-[#001040]/70'
                    }`}
                  >
                    {svc.summary}
                  </p>
                </button>

                {/* Expandable Full Capabilities */}
                {isExpanded && (
                  <div className="px-6 sm:px-7 pb-7 pt-2 border-t border-white/10 space-y-2.5">
                    {svc.bullets.map((bullet) => (
                      <div
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-white/90"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#8020F0] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
