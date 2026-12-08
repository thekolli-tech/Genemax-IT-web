import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let isHovering = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
        dotRef.current.style.opacity = '1';
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = '1';
      }

      const target = e.target as HTMLElement | null;
      isHovering = Boolean(target?.closest('a, button, input, select, textarea'));
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        const scale = isHovering ? 1.65 : 1;
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
        ringRef.current.style.borderColor = isHovering
          ? 'rgba(128, 32, 240, 0.9)'
          : 'rgba(255, 255, 255, 0.35)';
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="hidden lg:block fixed top-0 left-0 w-9 h-9 rounded-full border border-white/35 pointer-events-none z-[60] opacity-0 transition-[border-color] duration-200 mix-blend-screen"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="hidden lg:block fixed top-0 left-0 w-2 h-2 rounded-full bg-[#8020F0] shadow-[0_0_12px_#8020F0] pointer-events-none z-[60] opacity-0"
      />
    </>
  );
}
