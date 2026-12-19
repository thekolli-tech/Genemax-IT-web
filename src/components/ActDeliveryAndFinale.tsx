import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DELIVERY_STEPS, INDUSTRIES } from '../data/genemaxData';
import { ArrowUpRight, Compass, PenTool, Hammer, Rocket, Mail, MessageCircle, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STEP_ICONS = [Compass, PenTool, Hammer, Rocket];

interface ActDeliveryAndFinaleProps {
  onOpenContact: () => void;
}

export function ActDeliveryAndFinale({ onOpenContact }: ActDeliveryAndFinaleProps) {
  const deliveryRef = useRef<HTMLElement | null>(null);
  const deliveryStageRef = useRef<HTMLDivElement | null>(null);
  const industriesStageRef = useRef<HTMLDivElement | null>(null);
  const beamRef = useRef<HTMLDivElement | null>(null);
  const stepCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const finaleRef = useRef<HTMLElement | null>(null);
  const finaleCoreRef = useRef<HTMLDivElement | null>(null);
  const finaleRingRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean };

        // ACT 04: Pinned scroll-scrubbed Delivery Beam + Industries Zoom Transition
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: deliveryRef.current,
            start: 'top top',
            end: isDesktop ? '+=220%' : '+=150%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        if (beamRef.current) {
          tl.fromTo(
            beamRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.5, ease: 'none' },
            0
          );
        }

        DELIVERY_STEPS.forEach((_, idx) => {
          const card = stepCardRefs.current[idx];
          if (!card) return;
          tl.fromTo(
            card,
            { scale: 0.86, opacity: 0.15, filter: 'blur(6px)', y: 24 },
            {
              scale: 1,
              opacity: 1,
              filter: 'blur(0px)',
              y: 0,
              duration: 0.16,
              ease: 'power3.out',
            },
            idx * 0.11
          );
        });

        // Zoom out Delivery Stage & Zoom in Industries Stage
        tl.to(
          deliveryStageRef.current,
          {
            scale: 1.2,
            opacity: 0,
            filter: 'blur(12px)',
            duration: 0.25,
            ease: 'power2.in',
          },
          0.55
        ).fromTo(
          industriesStageRef.current,
          { scale: 0.78, opacity: 0, filter: 'blur(12px)', y: 30 },
          { scale: 1, opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.3, ease: 'power3.out' },
          0.65
        );

        // ACT 05: Finale Portal Zoom-In
        if (finaleCoreRef.current && finaleRingRef.current) {
          const fTl = gsap.timeline({
            scrollTrigger: {
              trigger: finaleRef.current,
              start: 'top 80%',
              end: 'center center',
              scrub: 1,
            },
          });

          fTl.fromTo(
            finaleCoreRef.current,
            { scale: 0.84, opacity: 0.15, filter: 'blur(8px)', y: 36 },
            { scale: 1, opacity: 1, filter: 'blur(0px)', y: 0, ease: 'power3.out' },
            0
          ).fromTo(
            finaleRingRef.current,
            { scale: 0.65, rotation: -35, opacity: 0.1 },
            { scale: 1.05, rotation: 25, opacity: 0.75, ease: 'none' },
            0
          );
        }
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <>
      {/* ACT 04: PINNED HOW WE DELIVER -> INDUSTRIES CINEMA STAGE */}
      <section
        id="delivery"
        ref={deliveryRef}
        className="relative z-10 h-screen w-full overflow-hidden flex items-center justify-center px-4 sm:px-8 pt-16 pb-10"
      >
        {/* Stage A: How We Deliver */}
        <div
          ref={deliveryStageRef}
          className="max-w-7xl w-full mx-auto relative z-10"
        >
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2.5">
            <span className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#8020F0] font-semibold">
              ACT 04 · HOW WE DELIVER
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
              Precision Execution, Four Stages.
            </h2>
            <p className="text-xs sm:text-base text-white/65">
              Project scope, integrations, compliance requirements, and delivery
              timelines tailored to every engagement.
            </p>
          </div>

          <div className="relative">
            {/* Scroll-Scrubbed Energy Beam */}
            <div className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-0.5 bg-white/10 overflow-hidden">
              <div
                ref={beamRef}
                className="w-full h-full bg-gradient-to-r from-[#3000A0] via-[#6000F0] to-[#FFFFFF] origin-left"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {DELIVERY_STEPS.map((step, idx) => {
                const Icon = STEP_ICONS[idx % STEP_ICONS.length];
                return (
                  <div
                    key={step.number}
                    ref={(el) => {
                      stepCardRefs.current[idx] = el;
                    }}
                    className="relative rounded-3xl bg-[#001040]/85 border border-[#6000F0]/35 p-6 backdrop-blur-xl flex flex-col justify-between gap-5 shadow-[0_0_50px_-15px_rgba(96,0,240,0.4)]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-11 h-11 rounded-2xl bg-[#6000F0] text-white flex items-center justify-center glow-violet-sm">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono-tech text-2xl font-bold text-white/25">
                          {step.number}
                        </span>
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-wide mb-2">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                      {step.deliverables.map((d) => (
                        <span
                          key={d}
                          className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[#000926] border border-[#6000F0]/40 text-white/85"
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
        </div>

        {/* Stage B: Solutions Across Industries */}
        <div
          ref={industriesStageRef}
          className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-8 pointer-events-none opacity-0"
        >
          <div className="max-w-7xl w-full mx-auto space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#8020F0] font-semibold">
                SOLUTIONS ACROSS INDUSTRIES
              </span>
              <h3 className="font-display text-3xl sm:text-5xl font-bold text-white">
                Tailored for High-Impact Sectors.
              </h3>
              <p className="text-sm sm:text-base text-white/70">
                GENEMAX tailors AI, engineering, and operational services to each
                industry&apos;s compliance, integration, and scale demands.
              </p>
            </div>

            {/* Dual-track Marquee */}
            <div className="relative overflow-hidden py-4 space-y-4">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#000926] to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#000926] to-transparent z-10" />

              <div className="flex gap-4 w-max animate-marquee-left">
                {[...INDUSTRIES, ...INDUSTRIES].map((ind, i) => (
                  <div
                    key={`${ind}-1-${i}`}
                    className="px-6 py-3.5 rounded-full bg-[#001040]/90 border border-[#6000F0]/45 text-sm font-semibold text-white whitespace-nowrap shadow-[0_0_30px_-8px_rgba(96,0,240,0.45)]"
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
                      className="px-6 py-3.5 rounded-full bg-white/8 border border-white/15 text-sm font-medium text-white/90 whitespace-nowrap backdrop-blur-md"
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

      {/* ACT 05: FINALE PORTAL & FOOTER */}
      <section
        id="finale"
        ref={finaleRef}
        className="relative z-10 min-h-screen flex flex-col items-center justify-between px-4 sm:px-8 pt-28 pb-10 text-center overflow-hidden"
      >
        <div
          ref={finaleRingRef}
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[620px] sm:h-[620px] rounded-full border border-[#6000F0]/35 shadow-[0_0_150px_rgba(96,0,240,0.3)]"
        />

        <div className="flex-1 flex items-center justify-center w-full">
          <div
            ref={finaleCoreRef}
            className="relative z-10 max-w-4xl mx-auto space-y-8"
          >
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

            <div className="flex items-center justify-center pt-2">
              <button
                type="button"
                onClick={onOpenContact}
                className="group flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#6000F0] hover:bg-[#7010F0] text-white font-semibold text-sm sm:text-base glow-violet transition-all duration-300 cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FULL SITE FOOTER */}
      <footer className="relative z-10 bg-[#00061a]/90 backdrop-blur-xl border-t border-[#6000F0]/30 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-4">
              <img
                src="/genemax-logo-dark.png"
                alt="GENEMAX IT SOLUTION"
                className="h-8 w-auto object-contain"
              />
              <p className="text-sm text-white/65 leading-relaxed max-w-sm">
                Bringing together software engineering, advanced AI, automation,
                digital marketing, IT infrastructure, and business support services.
              </p>
            </div>

            {/* Navigation Column */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-[#8020F0] font-semibold">
                Explore
              </h4>
              <ul className="space-y-2 text-sm text-white/75">
                <li>
                  <a href="#intelligence-core" className="hover:text-white transition-colors">
                    Intelligence Core (01–04)
                  </a>
                </li>
                <li>
                  <a href="#engineering-foundry" className="hover:text-white transition-colors">
                    Engineering Foundry (05–08)
                  </a>
                </li>
                <li>
                  <a href="#enterprise-scale" className="hover:text-white transition-colors">
                    Enterprise Scale (09–16)
                  </a>
                </li>
                <li>
                  <a href="#delivery" className="hover:text-white transition-colors">
                    How We Deliver
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-[#8020F0] font-semibold">
                Connect
              </h4>
              <div className="space-y-2.5 text-sm text-white/80">
                <a
                  href="mailto:genemaxitsolution@gmail.com"
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#8020F0]" />
                  <span>genemaxitsolution@gmail.com</span>
                </a>
                <a
                  href="https://wa.me/918884430619"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#8020F0]" />
                  <span>WhatsApp: +91 8884430619</span>
                </a>
                <div className="flex items-start gap-2.5 text-white/75">
                  <MapPin className="w-4 h-4 text-[#8020F0] shrink-0 mt-0.5" />
                  <span>
                    Ward no 1, 4th floor, above Axis Bank, Nehru Nagar, Yelahanka,
                    Karnataka 560064
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenContact}
                className="mt-3 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#6000F0] hover:bg-[#7010F0] text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <span>Send Enquiry</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
            <span>© {new Date().getFullYear()} GENEMAX IT SOLUTION. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
