import { useEffect, useRef } from 'react';

interface ScrollVideoCanvasProps {
  progressRef: React.MutableRefObject<number>;
  velocityRef: React.MutableRefObject<number>;
}

interface Particle3D {
  x: number;
  y: number;
  z: number;
  size: number;
  violet: boolean;
  phase: number;
}

export function ScrollVideoCanvas({
  progressRef,
  velocityRef,
}: ScrollVideoCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Create 150 3D particles for camera fly-through
    const COUNT = 150;
    const particles: Particle3D[] = Array.from({ length: COUNT }, (_, i) => ({
      x: (Math.random() - 0.5) * 2200,
      y: (Math.random() - 0.5) * 1400,
      z: Math.random() * 1600 + 100,
      size: Math.random() * 2.2 + 0.8,
      violet: i % 3 !== 0,
      phase: Math.random() * Math.PI * 2,
    }));

    let rafId = 0;
    let lastProgress = progressRef.current;
    let smoothProgress = progressRef.current;
    let time = 0;

    const render = () => {
      time += 0.012;
      const targetProgress = progressRef.current;
      smoothProgress += (targetProgress - smoothProgress) * 0.12;
      const progressDelta = smoothProgress - lastProgress;
      lastProgress = smoothProgress;

      const vel = Math.min(Math.abs(velocityRef.current), 40);

      // Base abyssal navy fill (#000926)
      ctx.fillStyle = '#000926';
      ctx.fillRect(0, 0, width, height);

      // Volumetric Logo-Palette Light Fields (scrubbed by scroll)
      const angle = smoothProgress * Math.PI * 2.4 + time * 0.25;
      const cx1 = width * (0.5 + Math.cos(angle) * 0.28);
      const cy1 = height * (0.42 + Math.sin(angle * 0.8) * 0.24);
      const r1 = Math.max(width, height) * (0.55 + Math.sin(smoothProgress * Math.PI) * 0.15);

      const grad1 = ctx.createRadialGradient(cx1, cy1, 0, cx1, cy1, r1);
      grad1.addColorStop(0, 'rgba(96, 0, 240, 0.26)'); // #6000F0
      grad1.addColorStop(0.45, 'rgba(48, 0, 160, 0.14)'); // #3000A0
      grad1.addColorStop(1, 'rgba(0, 9, 38, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const cx2 = width * (0.5 - Math.cos(angle * 0.7) * 0.32);
      const cy2 = height * (0.62 - Math.sin(angle * 0.9) * 0.22);
      const r2 = Math.max(width, height) * 0.48;
      const grad2 = ctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, r2);
      grad2.addColorStop(0, 'rgba(128, 32, 240, 0.18)'); // #8020F0
      grad2.addColorStop(0.5, 'rgba(0, 16, 64, 0.28)'); // #001040
      grad2.addColorStop(1, 'rgba(0, 9, 38, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Morphing Neural Ribbons (inspired by the Genemax "M" ribbon)
      const ribbonCount = 3;
      for (let r = 0; r < ribbonCount; r++) {
        ctx.beginPath();
        const baseY =
          height * (0.52 + (r - 1) * 0.11) +
          Math.sin(smoothProgress * Math.PI * 3 + r) * 40;
        const amp = 36 + r * 18 + Math.sin(smoothProgress * Math.PI * 4) * 22 + vel * 0.6;
        const freq = 0.0028 + r * 0.0009;
        const phaseShift = smoothProgress * 14 + time * (0.7 + r * 0.2) + r * 1.4;

        for (let x = 0; x <= width; x += 18) {
          const y =
            baseY +
            Math.sin(x * freq + phaseShift) * amp +
            Math.cos(x * freq * 0.5 - phaseShift * 0.6) * (amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle =
          r === 0
            ? 'rgba(128, 32, 240, 0.24)'
            : r === 1
              ? 'rgba(96, 0, 240, 0.18)'
              : 'rgba(255, 255, 255, 0.07)';
        ctx.lineWidth = r === 1 ? 2.2 : 1.2;
        ctx.stroke();
      }

      // 3D Particle Camera Fly-Through
      const fov = 520;
      const projected: { x: number; y: number; alpha: number; violet: boolean }[] = [];
      const zTravel = progressDelta * 3400 + 0.65;

      for (let i = 0; i < COUNT; i++) {
        const p = particles[i];
        p.z -= zTravel;

        if (p.z < 40) {
          p.z += 1600;
          p.x = (Math.random() - 0.5) * 2200;
          p.y = (Math.random() - 0.5) * 1400;
        } else if (p.z > 1650) {
          p.z -= 1600;
        }

        const scale = fov / p.z;
        const sx = width / 2 + p.x * scale;
        const sy = height / 2 + p.y * scale;

        if (sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) continue;

        const depthAlpha = Math.max(0, Math.min(1, 1 - p.z / 1650));
        const pulse = 0.7 + 0.3 * Math.sin(time * 2 + p.phase);
        const alpha = depthAlpha * pulse * 0.85;
        const radius = Math.max(0.7, p.size * scale * 1.15);

        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = p.violet
          ? `rgba(128, 32, 240, ${alpha})`
          : `rgba(255, 255, 255, ${alpha * 0.75})`;
        ctx.fill();

        // Subtle motion streak when scrolling fast
        if (vel > 1.5) {
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(
            sx + (sx - width / 2) * 0.02 * Math.min(vel, 12),
            sy + (sy - height / 2) * 0.02 * Math.min(vel, 12)
          );
          ctx.strokeStyle = p.violet
            ? `rgba(96, 0, 240, ${alpha * 0.45})`
            : `rgba(255, 255, 255, ${alpha * 0.3})`;
          ctx.lineWidth = radius * 0.8;
          ctx.stroke();
        }

        if (projected.length < 70 && depthAlpha > 0.35) {
          projected.push({ x: sx, y: sy, alpha, violet: p.violet });
        }
      }

      // Neural constellation connections
      ctx.lineWidth = 0.75;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 19000) {
            const lineAlpha = (1 - distSq / 19000) * Math.min(a.alpha, b.alpha) * 0.28;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(112, 16, 240, ${lineAlpha})`;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [progressRef, velocityRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
