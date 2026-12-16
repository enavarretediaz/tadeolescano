import { useEffect, useRef } from 'react';

interface FloatingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number; // 0.3 to 1.6 for parallax layering
  alpha: number;
  color: string;
  phase: number;
}

const PARTICLE_COLORS = [
  '56, 189, 248',  // #38BDF8 Electric Cyan
  '129, 140, 248', // #818CF8 Soft Violet
  '226, 232, 240', // Crisp Slate Highlight
];

export function ParallaxBackground() {
  const gridRef = useRef<HTMLDivElement>(null);
  const orbPrimaryRef = useRef<HTMLDivElement>(null);
  const orbSecondaryRef = useRef<HTMLDivElement>(null);
  const orbAccentRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Normalized pointer / gyro target (-1 to 1)
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let gyroBaselineBeta: number | null = null;
    let gyroBaselineGamma: number | null = null;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const createParticles = (): FloatingParticle[] => {
      const count = width < 640 ? 28 : 52;
      return Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.1 - Math.random() * 0.25,
        radius: 0.9 + Math.random() * 1.9,
        depth: 0.35 + Math.random() * 1.25,
        alpha: 0.16 + Math.random() * 0.45,
        color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
        phase: Math.random() * Math.PI * 2,
      }));
    };

    let particles = createParticles();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles();
    };

    resize();
    window.addEventListener('resize', resize);

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      target.x = (e.clientX / Math.max(width, 1) - 0.5) * 2;
      target.y = (e.clientY / Math.max(height, 1) - 0.5) * 2;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (prefersReducedMotion || e.touches.length === 0) return;
      const touch = e.touches[0];
      target.x = (touch.clientX / Math.max(width, 1) - 0.5) * 2;
      target.y = (touch.clientY / Math.max(height, 1) - 0.5) * 2;
    };

    const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (prefersReducedMotion || e.beta === null || e.gamma === null) return;
      if (gyroBaselineBeta === null) gyroBaselineBeta = e.beta;
      if (gyroBaselineGamma === null) gyroBaselineGamma = e.gamma;

      const deltaGamma = Math.max(-30, Math.min(30, e.gamma - gyroBaselineGamma));
      const deltaBeta = Math.max(-30, Math.min(30, e.beta - gyroBaselineBeta));
      target.x = deltaGamma / 30;
      target.y = deltaBeta / 30;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('deviceorientation', handleDeviceOrientation, { passive: true });

    let rafId = 0;
    let time = 0;

    const render = () => {
      time += 0.016;

      // Smooth lerp damping physics
      const damping = 0.055;
      current.x += (target.x - current.x) * damping;
      current.y += (target.y - current.y) * damping;

      if (!prefersReducedMotion) {
        // Layer 1: Geometric grid parallax
        if (gridRef.current) {
          const gx = current.x * -14;
          const gy = current.y * -14;
          gridRef.current.style.transform = `translate3d(${gx.toFixed(2)}px, ${gy.toFixed(2)}px, 0)`;
        }

        // Layer 2: Blurred gradient light orbs at independent depths
        if (orbPrimaryRef.current) {
          const ox = current.x * -36 + Math.sin(time * 0.35) * 14;
          const oy = current.y * -30 + Math.cos(time * 0.28) * 12;
          orbPrimaryRef.current.style.transform = `translate3d(${ox.toFixed(2)}px, ${oy.toFixed(2)}px, 0)`;
        }

        if (orbSecondaryRef.current) {
          const sx = current.x * 28 + Math.cos(time * 0.3) * 16;
          const sy = current.y * 24 + Math.sin(time * 0.32) * 12;
          orbSecondaryRef.current.style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0)`;
        }

        if (orbAccentRef.current) {
          const ax = current.x * -18 + Math.sin(time * 0.25) * 10;
          const ay = current.y * 20 + Math.cos(time * 0.22) * 10;
          orbAccentRef.current.style.transform = `translate3d(${ax.toFixed(2)}px, ${ay.toFixed(2)}px, 0)`;
        }
      }

      // Layer 3: Floating luminous particles canvas
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const parallaxOffsetX = current.x * 34 * p.depth;
        const parallaxOffsetY = current.y * 34 * p.depth;
        const drawX = p.x + parallaxOffsetX;
        const drawY = p.y + parallaxOffsetY;

        const twinkle = 0.72 + 0.28 * Math.sin(time * 1.8 + p.phase);
        const alpha = p.alpha * twinkle;

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (p.depth > 1.15) {
          ctx.beginPath();
          ctx.arc(drawX, drawY, p.radius * 3.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${(alpha * 0.14).toFixed(3)})`;
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Base canvas backdrop */}
      <div className="absolute inset-0 bg-[#0B0F19]" />

      {/* Layer 1: Soft gradient light orbs */}
      <div
        ref={orbPrimaryRef}
        className="absolute -top-[18%] -left-[10%] h-[560px] w-[560px] rounded-full opacity-35 blur-[130px] will-change-transform sm:h-[680px] sm:w-[680px]"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.42) 0%, rgba(56,189,248,0.08) 55%, transparent 78%)',
        }}
      />
      <div
        ref={orbSecondaryRef}
        className="absolute -right-[12%] -bottom-[16%] h-[520px] w-[520px] rounded-full opacity-35 blur-[130px] will-change-transform sm:h-[660px] sm:w-[660px]"
        style={{
          background:
            'radial-gradient(circle, rgba(129,140,248,0.42) 0%, rgba(129,140,248,0.08) 55%, transparent 78%)',
        }}
      />
      <div
        ref={orbAccentRef}
        className="absolute top-[38%] left-[44%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[110px] will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(129,140,248,0.18) 50%, transparent 75%)',
        }}
      />

      {/* Layer 2: Subtle geometric architectural grid with radial vignette */}
      <div
        ref={gridRef}
        className="absolute -inset-8 will-change-transform"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(148, 163, 184, 0.055) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(148, 163, 184, 0.055) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage:
            'radial-gradient(ellipse 75% 70% at 50% 45%, rgba(0,0,0,0.95) 20%, transparent 90%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 70% at 50% 45%, rgba(0,0,0,0.95) 20%, transparent 90%)',
        }}
      />

      {/* Layer 3: Interactive floating particles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
