import { ArrowUpRight } from 'lucide-react';
import { STORY_CHAPTERS } from '../data/genemaxData';

interface CinematicHeaderProps {
  activeChapterIndex: number;
  onJumpTo: (id: string) => void;
  onOpenContact: () => void;
}

export function CinematicHeader({
  activeChapterIndex,
  onJumpTo,
  onOpenContact,
}: CinematicHeaderProps) {
  const current = STORY_CHAPTERS[activeChapterIndex] ?? STORY_CHAPTERS[0];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo Pill */}
        <a
          href="#prologue"
          onClick={(e) => {
            e.preventDefault();
            onJumpTo('prologue');
          }}
          className="pointer-events-auto group flex items-center gap-3 px-4 py-2 rounded-full bg-[#000926]/75 backdrop-blur-xl border border-white/10 hover:border-[#6000F0]/60 transition-all duration-300"
        >
          <img
            src="/genemax-logo-dark.png"
            alt="Genemax IT Solution"
            className="h-6 sm:h-7 w-auto object-contain"
          />
        </a>

        {/* Center Chapter Indicator */}
        <div className="hidden lg:flex pointer-events-auto items-center gap-2 px-4 py-2 rounded-full bg-[#000926]/75 backdrop-blur-xl border border-white/10">
          <span className="w-2 h-2 rounded-full bg-[#8020F0] animate-pulse" />
          <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#8020F0] font-semibold">
            {current.act}
          </span>
          <span className="text-white/25">/</span>
          <span className="text-xs font-medium text-white/90 tracking-wide">
            {current.title}
          </span>
        </div>

        {/* Right CTA */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenContact}
            className="group flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-xs font-semibold bg-white text-[#001040] hover:bg-[#6000F0] hover:text-white transition-all duration-300 cursor-pointer shadow-lg"
          >
            <span>Build Next</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
