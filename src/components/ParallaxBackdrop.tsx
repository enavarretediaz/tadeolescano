import { useEffect, useRef } from 'react';

interface ParallaxBackdropProps {
  /** Vertical scroll drift factor. Positive moves opposite to upward scroll content. */
  speedY?: number;
  /** Subtle horizontal counter-drift factor for diagonal depth feel. */
  speedX?: number;
  clampY?: number;
  clampX?: number;
  glowPosition?: 'left' | 'right' | 'center';
  subtle?: boolean;
  /** When true, tiles seamlessly across tall multi-section wrappers without clamping. */
  continuous?: boolean;
}

export function ParallaxBackdrop({
  speedY = 0.12,
  speedX = -0.02,
  clampY = 44,
  clampX = 18,
  glowPosition = 'left',
  subtle = false,
  continuous = false,
}: ParallaxBackdropProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const host = hostRef.current;
    if (!layer || !host) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      layer.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    let rafId = 0;
    let isVisible = true;

    const update = () => {
      rafId = 0;
      if (!isVisible) return;

      if (continuous) {
        const y = (window.scrollY * speedY) % 48;
        const x = (window.scrollY * speedX) % 48;
        layer.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        return;
      }

      const rect = host.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const dist = rect.top + rect.height * 0.5 - vh * 0.5;

      const y = Math.max(-clampY, Math.min(clampY, dist * speedY));
      const x = Math.max(-clampX, Math.min(clampX, dist * speedX));

      layer.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) schedule();
      },
      { rootMargin: '240px 0px' }
    );

    observer.observe(host);
    update();

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [speedY, speedX, clampY, clampX, continuous]);

  const glowClass =
    glowPosition === 'right'
      ? 'bg-[radial-gradient(ellipse_at_82%_42%,rgba(255,107,61,0.085)_0%,transparent_58%)] dark:bg-[radial-gradient(ellipse_at_82%_42%,rgba(255,107,61,0.1)_0%,transparent_60%)]'
      : glowPosition === 'center'
        ? 'bg-[radial-gradient(ellipse_at_50%_45%,rgba(255,107,61,0.065)_0%,transparent_60%)] dark:bg-[radial-gradient(ellipse_at_50%_45%,rgba(255,107,61,0.085)_0%,transparent_62%)]'
        : 'bg-[radial-gradient(ellipse_at_16%_46%,rgba(255,107,61,0.085)_0%,transparent_56%)] dark:bg-[radial-gradient(ellipse_at_16%_46%,rgba(255,107,61,0.1)_0%,transparent_58%)]';

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-clip"
    >
      <div
        ref={layerRef}
        className={`absolute -inset-24 blueprint-grid will-change-transform ${
          subtle ? 'opacity-65 dark:opacity-75' : 'opacity-95'
        }`}
      />
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className={`h-full w-full ${glowClass}`} />
      </div>
    </div>
  );
}
