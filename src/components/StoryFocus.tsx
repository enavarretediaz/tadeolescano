import { ReactNode, useEffect, useRef } from 'react';

interface StoryFocusProps {
  children: ReactNode;
  variant?: 'section' | 'footer';
  className?: string;
}

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

export function StoryFocus({
  children,
  variant = 'section',
  className = '',
}: StoryFocusProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.filter = 'none';
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const docBottomReached =
        window.scrollY + vh >= document.documentElement.scrollHeight - 24;

      let focus = 1;
      let offsetY = 0;

      if (variant === 'footer') {
        const enterRaw = clamp((vh * 0.98 - rect.top) / (vh * 0.34), 0, 1);
        const eased = enterRaw * enterRaw * (3 - 2 * enterRaw);
        focus = docBottomReached ? 1 : eased;
        offsetY = (1 - focus) * 28;
      } else {
        // Enter smoothly from bottom (0.98vh -> 0.50vh)
        const enterRaw = clamp((vh * 0.98 - rect.top) / (vh * 0.48), 0, 1);
        // Exit smoothly at top (0.50vh -> 0.02vh)
        const exitRaw = clamp((rect.bottom - vh * 0.02) / (vh * 0.48), 0, 1);

        const raw = Math.min(enterRaw, exitRaw);
        const eased = raw * raw * (3 - 2 * raw);
        focus = eased;

        if (enterRaw < exitRaw) {
          offsetY = (1 - eased) * 34;
        } else if (exitRaw < enterRaw) {
          offsetY = -(1 - eased) * 30;
        }
      }

      const scale = 0.965 + 0.035 * focus;
      const blur = (1 - focus) * 2.5;

      el.style.opacity = focus.toFixed(3);
      el.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      el.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : 'none';
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [variant]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
