import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '../data/genemaxData';
import { CheckCircle2, Cpu, GitBranch, Layers, Database, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CORE_SERVICES = SERVICES.filter((s) => s.act === 'core');

const RAG_DEMOS = [
  {
    prompt: 'Summarize Q4 SLA policy',
    answer: '99.95% uptime guarantee · 15-min P1 response · Source: Policy-v4.2.pdf',
  },
  {
    prompt: 'Check vendor onboarding flow',
    answer: '3-stage security review + automated ERP sync · Source: Ops-Handbook.docx',
  },
];

function CoreSceneVisual({ index }: { index: number }) {
  const [selectedPhase, setSelectedPhase] = useState(0);
  const [selectedAgent, setSelectedAgent] = useState(0);
  const [selectedRag, setSelectedRag] = useState(0);

  const phases = [
    { name: 'Readiness', detail: 'Data & infra audit + ROI scoring' },
    { name: 'Architecture', detail: 'Model stack, security & API topology' },
    { name: 'PoC Launch', detail: 'Rapid 2–4 week production pilot' },
  ];

  const agents = [
    { name: 'Operations Agent', tag: 'Autonomous', detail: 'Executes multi-step back-office tasks' },
    { name: 'Conversational AI', tag: 'Customer-Facing', detail: '24/7 context-aware voice & chat' },
    { name: 'Tool Integration', tag: 'API Execution', detail: 'Invokes CRM, ERP & internal webhooks' },
    { name: 'Human-in-the-Loop', tag: 'Verified Control', detail: 'Escalates high-stakes approvals' },
  ];

  return (
    <div className="relative w-full h-[310px] sm:h-[360px] lg:h-[430px] rounded-3xl bg-[#001040]/75 border border-[#6000F0]/40 backdrop-blur-xl overflow-hidden shadow-[0_0_80px_-15px_rgba(96,0,240,0.45)] flex items-center justify-center p-5 sm:p-6">
      {/* Subtle blueprint grid */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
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

      {/* Scene 01: Interactive AI Strategy Blueprint */}
      {index === 0 && (
        <div className="relative z-10 w-full max-w-md flex flex-col items-center gap-4 pt-4">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#8020F0]/50 animate-[spin_22s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border border-white/20 animate-[spin_14s_linear_infinite_reverse]" />
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#6000F0] to-[#3000A0] flex items-center justify-center glow-violet">
              <Layers className="w-8 h-8 text-white" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2.5 w-full">
            {phases.map((p, i) => (
              <button
                key={p.name}
                type="button"
                onClick={() => setSelectedPhase(i)}
                className={`rounded-xl p-2.5 text-center border transition-all cursor-pointer ${
                  selectedPhase === i
                    ? 'bg-[#6000F0]/35 border-[#8020F0] text-white'
                    : 'bg-[#000926]/80 border-white/10 text-white/70 hover:border-[#6000F0]/50'
                }`}
              >
                <div className="font-mono-tech text-[10px] text-[#8020F0] mb-0.5">
                  PHASE 0{i + 1}
                </div>
                <div className="text-xs font-semibold text-white">{p.name}</div>
              </button>
            ))}
          </div>
          <div className="w-full rounded-xl bg-[#000926]/85 border border-white/10 px-3.5 py-2 text-center text-xs text-white/80">
            {phases[selectedPhase].detail}
          </div>
        </div>
      )}

      {/* Scene 02: Interactive Multi-Agent Orchestration Graph */}
      {index === 1 && (
        <div className="relative z-10 w-full max-w-md flex flex-col items-center justify-center gap-4 pt-4">
          <div className="px-4 py-2 rounded-2xl bg-[#6000F0] text-white font-semibold text-xs flex items-center gap-2 glow-violet">
            <Cpu className="w-4 h-4" />
            <span>Orchestrator Agent · {agents[selectedAgent].name}</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 w-full">
            {agents.map((node, i) => (
              <button
                key={node.name}
                type="button"
                onClick={() => setSelectedAgent(i)}
                className={`rounded-xl p-3 text-left flex flex-col gap-1 border transition-all cursor-pointer ${
                  selectedAgent === i
                    ? 'bg-[#6000F0]/30 border-[#8020F0] glow-violet-sm'
                    : 'bg-[#000926]/85 border-[#6000F0]/35 hover:border-[#8020F0]/70'
                }`}
              >
                <span className="font-mono-tech text-[10px] text-[#8020F0] uppercase">
                  {node.tag}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-white">
                  {node.name}
                </span>
              </button>
            ))}
          </div>
          <div className="w-full rounded-xl bg-[#000926]/85 border border-white/10 px-3.5 py-2 text-center text-xs text-white/80">
            {agents[selectedAgent].detail}
          </div>
        </div>
      )}

      {/* Scene 03: Business Process Automation Pipeline */}
      {index === 2 && (
        <div className="relative z-10 w-full max-w-md space-y-2.5 pt-4">
          {[
            { from: 'CRM & ERP', to: 'Intelligent Doc Processing', status: 'Synced' },
            { from: 'Helpdesk Streams', to: 'Automated Routing', status: 'Active' },
            { from: 'Operational Data', to: 'Reports & Approvals', status: 'Real-Time' },
          ].map((pipe, idx) => (
            <div
              key={pipe.from}
              className="rounded-2xl bg-[#000926]/85 border border-white/10 p-3.5 flex items-center justify-between gap-3"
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

      {/* Scene 04: Interactive Custom LLM & Private RAG Core */}
      {index === 3 && (
        <div className="relative z-10 w-full max-w-md flex flex-col items-center gap-3 pt-4">
          <div className="w-full grid grid-cols-2 gap-2">
            {RAG_DEMOS.map((demo, i) => (
              <button
                key={demo.prompt}
                type="button"
                onClick={() => setSelectedRag(i)}
                className={`rounded-xl py-2 px-2.5 text-[11px] font-medium border transition-all cursor-pointer truncate ${
                  selectedRag === i
                    ? 'bg-[#6000F0] border-white/60 text-white'
                    : 'bg-[#000926]/80 border-white/15 text-white/75 hover:border-[#8020F0]'
                }`}
              >
                &ldquo;{demo.prompt}&rdquo;
              </button>
            ))}
          </div>
          <div className="w-full rounded-2xl bg-gradient-to-r from-[#3000A0] via-[#6000F0] to-[#3000A0] p-3.5 flex items-center justify-center gap-2.5 glow-violet">
            <Database className="w-4 h-4 text-white shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-white tracking-wide">
              Private RAG &amp; Fine-Tuned LLM Core
            </span>
          </div>
          <div className="w-full rounded-xl bg-[#000926]/90 border border-[#8020F0]/50 px-4 py-3 text-center text-xs text-white/90 leading-relaxed">
            {RAG_DEMOS[selectedRag].answer}
          </div>
        </div>
      )}
    </div>
  );
}

interface ActIntelligenceCoreProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function ActIntelligenceCore({ onSelectService }: ActIntelligenceCoreProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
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
    });

    return () => mm.revert();
  }, []);

  const activeService = CORE_SERVICES[activeIndex];

  return (
    <section
      id="intelligence-core"
      ref={containerRef}
      className="relative z-10 h-[220vh] lg:h-[320vh]"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center px-4 sm:px-8 pt-20 pb-10">
        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#8020F0] font-semibold">
                ACT 01 · THE INTELLIGENCE CORE
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-[#6000F0]/60 to-transparent" />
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

              {onSelectService && (
                <button
                  type="button"
                  onClick={() => onSelectService(activeService.title)}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#6000F0]/25 hover:bg-[#6000F0] border border-[#8020F0]/50 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  <span>Discuss {activeService.shortTitle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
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
