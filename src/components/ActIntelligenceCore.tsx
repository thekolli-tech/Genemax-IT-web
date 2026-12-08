import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '../data/genemaxData';
import { CheckCircle2, Cpu, GitBranch, Layers, Database } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CORE_SERVICES = SERVICES.filter((s) => s.act === 'core');

function CoreSceneVisual({ index }: { index: number }) {
  return (
    <div className="relative w-full h-[290px] sm:h-[330px] lg:h-[430px] rounded-3xl bg-[#001040]/75 border border-[#6000F0]/40 backdrop-blur-xl overflow-hidden shadow-[0_0_80px_-15px_rgba(96,0,240,0.45)] flex items-center justify-center p-5 sm:p-6">
      {/* Subtle blueprint grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(128,32,240,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(128,32,240,0.25) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Top HUD Bar */}
      <div className="absolute top-4 left-5 right-5 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#8020F0] animate-ping" />
          <span className="font-mono-tech text-[11px] uppercase tracking-widest text-white/75">
            SCENE {CORE_SERVICES[index].number} · {CORE_SERVICES[index].metricLabel}
          </span>
        </div>
        <span className="font-mono-tech text-[11px] px-2.5 py-0.5 rounded-full bg-[#6000F0]/30 border border-[#8020F0]/50 text-white">
          {CORE_SERVICES[index].metricValue}
        </span>
      </div>

      {/* Scene 01: AI Strategy & Architecture Blueprint */}
      {index === 0 && (
        <div className="relative z-10 w-full max-w-md flex flex-col items-center gap-5 animate-[fadeIn_0.5s_ease]">
          <div className="relative w-44 h-44 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#8020F0]/50 animate-[spin_22s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border border-white/20 animate-[spin_14s_linear_infinite_reverse]" />
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#6000F0] to-[#3000A0] flex items-center justify-center glow-violet">
              <Layers className="w-9 h-9 text-white" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2.5 w-full">
            {['Readiness', 'Architecture', 'PoC Launch'].map((step, i) => (
              <div
                key={step}
                className="rounded-xl bg-[#000926]/80 border border-white/10 p-3 text-center"
              >
                <div className="font-mono-tech text-[10px] text-[#8020F0] mb-1">
                  PHASE 0{i + 1}
                </div>
                <div className="text-xs font-semibold text-white">{step}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Scene 02: Multi-Agent Orchestration Graph */}
      {index === 1 && (
        <div className="relative z-10 w-full max-w-md flex flex-col items-center justify-center gap-6">
          <div className="px-4 py-2.5 rounded-2xl bg-[#6000F0] text-white font-semibold text-xs flex items-center gap-2 glow-violet">
            <Cpu className="w-4 h-4" />
            <span>Orchestrator Agent · Task Router</span>
          </div>
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#8020F0] to-transparent" />
          <div className="grid grid-cols-2 gap-3 w-full">
            {[
              { name: 'Operations Agent', tag: 'Autonomous' },
              { name: 'Conversational AI', tag: 'Customer-Facing' },
              { name: 'Tool Integration', tag: 'API Execution' },
              { name: 'Human-in-the-Loop', tag: 'Verified Control' },
            ].map((node) => (
              <div
                key={node.name}
                className="rounded-xl bg-[#000926]/85 border border-[#6000F0]/40 p-3.5 flex flex-col gap-1"
              >
                <span className="font-mono-tech text-[10px] text-[#8020F0] uppercase">
                  {node.tag}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-white">
                  {node.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Scene 03: Business Process Automation Pipeline */}
      {index === 2 && (
        <div className="relative z-10 w-full max-w-md space-y-3">
          {[
            { from: 'CRM & ERP', to: 'Intelligent Doc Processing', status: 'Synced' },
            { from: 'Helpdesk Streams', to: 'Automated Routing', status: 'Active' },
            { from: 'Operational Data', to: 'Reports & Approvals', status: 'Real-Time' },
          ].map((pipe, idx) => (
            <div
              key={pipe.from}
              className="rounded-2xl bg-[#000926]/85 border border-white/10 p-4 flex items-center justify-between gap-3"
              style={{ transform: `translateX(${idx % 2 === 0 ? '-4px' : '4px'})` }}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#6000F0]/25 border border-[#8020F0]/50 flex items-center justify-center text-[#8020F0]">
                  <GitBranch className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">{pipe.from}</div>
                  <div className="text-[11px] text-white/60">→ {pipe.to}</div>
                </div>
              </div>
              <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[#6000F0] text-white">
                {pipe.status}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Scene 04: Custom LLM & Private RAG Core */}
      {index === 3 && (
        <div className="relative z-10 w-full max-w-md flex flex-col items-center gap-4">
          <div className="w-full grid grid-cols-3 gap-2">
            {['Policies', 'Internal Docs', 'Enterprise DB'].map((src) => (
              <div
                key={src}
                className="rounded-xl bg-[#000926]/80 border border-white/15 py-2.5 px-2 text-center text-[11px] font-medium text-white/85"
              >
                {src}
              </div>
            ))}
          </div>
          <div className="h-6 w-px bg-gradient-to-b from-white/30 to-[#8020F0]" />
          <div className="w-full rounded-2xl bg-gradient-to-r from-[#3000A0] via-[#6000F0] to-[#3000A0] p-4 flex items-center justify-center gap-3 glow-violet">
            <Database className="w-5 h-5 text-white" />
            <span className="text-sm font-bold text-white tracking-wide">
              Private RAG & Fine-Tuned LLM Core
            </span>
          </div>
          <div className="h-6 w-px bg-gradient-to-b from-[#8020F0] to-white/40" />
          <div className="w-full rounded-xl bg-[#000926]/90 border border-[#8020F0]/50 px-4 py-3 text-center text-xs text-white/90">
            Source-Grounded Enterprise Answers · Zero Data Leakage
          </div>
        </div>
      )}
    </div>
  );
}

export function ActIntelligenceCore() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            CORE_SERVICES.length - 1,
            Math.floor(self.progress * CORE_SERVICES.length)
          );
          setActiveIndex(idx);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const activeService = CORE_SERVICES[activeIndex];

  return (
    <section
      id="intelligence-core"
      ref={containerRef}
      className="relative z-10 h-[340vh]"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center px-4 sm:px-8 pt-20 pb-24">
        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#8020F0] font-semibold">
                ACT 01 · THE INTELLIGENCE CORE
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-[#6000F0]/60 to-transparent" />
            </div>

            {/* Chapter Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {CORE_SERVICES.map((svc, idx) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`font-mono-tech text-xs px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer border ${
                    idx === activeIndex
                      ? 'bg-[#6000F0] text-white border-[#8020F0] glow-violet-sm'
                      : 'bg-[#001040]/70 text-white/55 border-white/10 hover:text-white hover:border-[#6000F0]/50'
                  }`}
                >
                  {svc.number}. {svc.shortTitle}
                </button>
              ))}
            </div>

            {/* Active Service Story */}
            <div key={activeService.id} className="space-y-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono-tech text-4xl sm:text-5xl font-bold text-[#8020F0]">
                  {activeService.number}
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                  {activeService.title}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                {activeService.summary}
              </p>

              <ul className="space-y-2.5 pt-2">
                {activeService.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-sm text-white/90"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#8020F0] shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Interactive Video-Stage Column */}
          <div className="lg:col-span-6">
            <CoreSceneVisual index={activeIndex} />
          </div>
        </div>
      </div>
    </section>
  );
}
