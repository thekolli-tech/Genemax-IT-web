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
    let mouseNormX = 0;
    let mouseNormY = 0;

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

    const onMouseMove = (e: MouseEvent) => {
      mouseNormX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      mouseNormY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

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
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let time = 0;

    const render = () => {
      time += 0.012;
      const targetProgress = progressRef.current;
      smoothProgress += (targetProgress - smoothProgress) * 0.12;
      smoothMouseX += (mouseNormX - smoothMouseX) * 0.06;
      smoothMouseY += (mouseNormY - smoothMouseY) * 0.06;

      const progressDelta = smoothProgress - lastProgress;
      lastProgress = smoothProgress;
      const vel = Math.min(Math.abs(velocityRef.current), 40);

      // Base abyssal navy (#000926)
      ctx.fillStyle = '#000926';
      ctx.fillRect(0, 0, width, height);

      // Volumetric Logo-Palette Light Fields (cursor + scroll reactive)
      const angle = smoothProgress * Math.PI * 2.6 + time * 0.25;
      const cx1 = width * (0.5 + Math.cos(angle) * 0.26 + smoothMouseX * 0.08);
      const cy1 = height * (0.44 + Math.sin(angle * 0.8) * 0.22 + smoothMouseY * 0.08);
      const r1 = Math.max(width, height) * (0.58 + Math.sin(smoothProgress * Math.PI) * 0.16);

      const grad1 = ctx.createRadialGradient(cx1, cy1, 0, cx1, cy1, r1);
      grad1.addColorStop(0, 'rgba(96, 0, 240, 0.28)');
      grad1.addColorStop(0.45, 'rgba(48, 0, 160, 0.15)');
      grad1.addColorStop(1, 'rgba(0, 9, 38, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      // Morphing 3D Torus-Helix Lattice (morphs shape continuously as you scroll)
      const helixPoints = 64;
      const centerX = width * 0.5 + smoothMouseX * 30;
      const centerY = height * 0.5 + smoothMouseY * 24;
      const majorR = Math.min(width, height) * (0.32 + Math.sin(smoothProgress * Math.PI * 2) * 0.07);
      const minorR = Math.min(width, height) * (0.11 + smoothProgress * 0.08);

      ctx.beginPath();
      for (let i = 0; i <= helixPoints; i++) {
        const t = (i / helixPoints) * Math.PI * 2;
        const twist = 3 + Math.floor(smoothProgress * 4);
        const rot = smoothProgress * Math.PI * 3 + time * 0.35;
        const x3d = (majorR + minorR * Math.cos(t * twist + rot)) * Math.cos(t + rot * 0.3);
        const y3d = (majorR + minorR * Math.cos(t * twist + rot)) * Math.sin(t + rot * 0.3);
        const z3d = minorR * Math.sin(t * twist + rot);

        const persp = 650 / (650 + z3d);
        const px = centerX + x3d * persp;
        const py = centerY + y3d * persp * 0.72;

        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(128, 32, 240, 0.22)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Morphing Neural Ribbons
      for (let r = 0; r < 3; r++) {
        ctx.beginPath();
        const baseY =
          height * (0.52 + (r - 1) * 0.11) +
          Math.sin(smoothProgress * Math.PI * 3 + r) * 40 +
          smoothMouseY * (18 * (r + 1));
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
            ? 'rgba(128, 32, 240, 0.22)'
            : r === 1
              ? 'rgba(96, 0, 240, 0.16)'
              : 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = r === 1 ? 2 : 1.1;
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
        const sx = width / 2 + (p.x + smoothMouseX * 80) * scale;
        const sy = height / 2 + (p.y + smoothMouseY * 60) * scale;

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
      window.removeEventListener('mousemove', onMouseMove);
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
