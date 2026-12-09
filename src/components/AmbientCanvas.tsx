import { useEffect, useRef } from 'react';

interface AmbientParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  opacity: number;
  isHeart: boolean;
  hue: string;
  phase: number;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  hue: string;
}

export function triggerHeartBurst(x: number, y: number, count = 26) {
  window.dispatchEvent(new CustomEvent('cp-heart-burst', { detail: { x, y, count } }));
}

export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const createParticle = (randomY: boolean): AmbientParticle => {
      const isHeart = Math.random() < 0.24;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 24,
        size: isHeart ? Math.random() * 5 + 4.5 : Math.random() * 2.2 + 0.8,
        speedY: Math.random() * 0.42 + 0.16,
        driftX: (Math.random() - 0.5) * 0.32,
        opacity: Math.random() * 0.4 + 0.14,
        isHeart,
        hue: Math.random() < 0.55 ? '223, 192, 138' : '224, 122, 144',
        phase: Math.random() * Math.PI * 2,
      };
    };

    const particleCount = prefersReducedMotion
      ? 14
      : Math.min(58, Math.floor((width * height) / 23000) + 22);
    const particles: AmbientParticle[] = Array.from({ length: particleCount }, () =>
      createParticle(true)
    );
    const burstParticles: BurstParticle[] = [];

    const drawHeart = (x: number, y: number, size: number, color: string, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(${color}, ${alpha})`;
      ctx.beginPath();
      const s = size * 0.55;
      ctx.moveTo(0, s * 0.6);
      ctx.bezierCurveTo(-s * 1.3, -s * 0.4, -s * 0.7, -s * 1.5, 0, -s * 0.6);
      ctx.bezierCurveTo(s * 0.7, -s * 1.5, s * 1.3, -s * 0.4, 0, s * 0.6);
      ctx.fill();
      ctx.restore();
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleBurst = (event: Event) => {
      if (prefersReducedMotion) return;
      const custom = event as CustomEvent<{ x: number; y: number; count: number }>;
      const { x, y, count } = custom.detail;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.35;
        const velocity = Math.random() * 3.6 + 1.6;
        burstParticles.push({
          x,
          y,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity - 1.3,
          size: Math.random() * 6 + 5,
          alpha: 0.95,
          hue: Math.random() < 0.52 ? '223, 192, 138' : '224, 122, 144',
        });
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('cp-heart-burst', handleBurst);

    let rafId = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.y -= p.speedY;
          p.phase += 0.015;
          p.x += p.driftX + Math.sin(p.phase) * 0.2;
          if (p.y < -26) {
            particles[i] = createParticle(false);
            continue;
          }
        }
        if (p.isHeart) {
          drawHeart(p.x, p.y, p.size, p.hue, p.opacity);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.hue}, ${p.opacity})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = `rgba(${p.hue}, 0.45)`;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const b = burstParticles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.045;
        b.alpha -= 0.014;
        if (b.alpha <= 0) {
          burstParticles.splice(i, 1);
        } else {
          drawHeart(b.x, b.y, b.size, b.hue, b.alpha);
        }
      }

      if (!prefersReducedMotion || burstParticles.length > 0) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('cp-heart-burst', handleBurst);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2]"
        style={{
          background:
            'radial-gradient(circle at center, transparent 46%, rgba(5, 3, 5, 0.72) 100%)',
        }}
      />
    </>
  );
}
