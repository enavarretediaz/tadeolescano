import { ReactNode, useEffect, useRef } from 'react';

interface ParallaxProps {
  children: ReactNode;
  /** Vertical parallax factor relative to viewport center. Positive = moves slower/down, negative = moves faster/up. */
  speed?: number;
  /** Optional subtle horizontal drift factor relative to viewport center. */
  speedX?: number;
  /** Maximum vertical pixel shift in either direction */
  clamp?: number;
  /** Maximum horizontal pixel shift in either direction */
  clampX?: number;
  className?: string;
}

export function Parallax({
  children,
  speed = 0.06,
  speedX = 0,
  clamp = 28,
  clampX = 14,
  className = '',
}: ParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      el.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    let rafId = 0;
    let isVisible = true;

    const updateTransform = () => {
      rafId = 0;
      if (!isVisible) return;

      const rect = el.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const elementCenter = rect.top + rect.height * 0.5;
      const distanceFromCenter = elementCenter - viewportCenter;
      const rawOffsetY = distanceFromCenter * speed;
      const clampedY = Math.max(-clamp, Math.min(clamp, rawOffsetY));
      const rawOffsetX = distanceFromCenter * speedX;
      const clampedX = Math.max(-clampX, Math.min(clampX, rawOffsetX));

      el.style.transform = `translate3d(${clampedX.toFixed(2)}px, ${clampedY.toFixed(2)}px, 0)`;
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateTransform);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) scheduleUpdate();
      },
      { rootMargin: '200px 0px' }
    );

    observer.observe(el);
    updateTransform();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [speed, speedX, clamp, clampX]);

  return (
    <div ref={containerRef} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
