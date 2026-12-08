import { STORY_CHAPTERS } from '../data/genemaxData';

interface TimelineHUDProps {
  activeChapterIndex: number;
  onJumpTo: (id: string) => void;
}

export function TimelineHUD({
  activeChapterIndex,
  onJumpTo,
}: TimelineHUDProps) {
  return (
    <aside
      aria-label="Story timeline"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
    >
      {STORY_CHAPTERS.map((chapter, idx) => {
        const isActive = idx === activeChapterIndex;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => onJumpTo(chapter.id)}
            className="group flex items-center gap-3 cursor-pointer py-1"
          >
            <span
              className={`font-mono-tech text-[10px] tracking-widest uppercase transition-all duration-300 ${
                isActive
                  ? 'text-white opacity-100 translate-x-0'
                  : 'text-white/40 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0'
              }`}
            >
              {chapter.title}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-7 h-1.5 bg-[#8020F0] shadow-[0_0_12px_#8020F0]'
                  : 'w-2.5 h-1.5 bg-white/25 group-hover:bg-[#6000F0]'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
