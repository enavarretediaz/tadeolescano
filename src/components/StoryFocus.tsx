import { ReactNode, useEffect, useRef } from 'react';

export type StoryFocusVariant = 'item' | 'media' | 'section' | 'footer';

interface StoryFocusProps {
  children: ReactNode;
  variant?: StoryFocusVariant;
  /** Subtle extra bottom-edge stagger offset (px) so sibling items cascade smoothly as you scroll. */
  stagger?: number;
  /** Starting vertical offset (px) when entering from below. */
  rise?: number;
  className?: string;
}

interface Subscriber {
  el: HTMLDivElement;
  variant: StoryFocusVariant;
  stagger: number;
  rise: number;
}

const subscribers = new Set<Subscriber>();
let rafId = 0;
let listenersBound = false;

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

function smoothstep(t: number) {
  return t * t * (3 - 2 * t);
}

function getHeaderBottom() {
  const header = document.querySelector('header');
  if (header) {
    const h = header.getBoundingClientRect().height;
    if (h > 0) return h;
  }
  return 66;
}

function flushUpdates() {
  rafId = 0;
  if (subscribers.size === 0) return;

  const vh = window.innerHeight || 1;
  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight;
  const docBottomReached = scrollY + vh >= docHeight - 28;
  const headerBottom = getHeaderBottom();

  // Read phase: batch all layout reads to prevent forced reflow
  const items: Array<{ sub: Subscriber; rect: DOMRect }> = [];
  subscribers.forEach((sub) => {
    items.push({ sub, rect: sub.el.getBoundingClientRect() });
  });

  // Write phase: apply smooth compositor-friendly transforms
  for (let i = 0; i < items.length; i++) {
    const { sub, rect } = items[i];
    const { el, variant, stagger, rise } = sub;

    let focus = 1;
    let offsetY = 0;
    let scale = 1;

    if (variant === 'footer') {
      // Footer enters gently from the bottom and never stays stuck transparent at page end
      const startTop = vh * 0.98 - stagger * 0.35;
      const enterDistance = Math.max(120, Math.min(vh * 0.28, 240));
      const enterRaw = clamp((startTop - rect.top) / enterDistance, 0, 1);
      const eased = smoothstep(enterRaw);

      focus = docBottomReached ? 1 : eased;
      offsetY = (1 - focus) * Math.min(rise, 24);
      scale = 0.982 + 0.018 * focus;
    } else if (variant === 'section') {
      const enterDistance = Math.max(180, vh * 0.36);
      const enterRaw = clamp((vh * 0.97 - rect.top) / enterDistance, 0, 1);
      const exitZone = Math.min(Math.max(rect.height * 0.45, 160), vh * 0.32);
      const exitRaw = clamp((rect.bottom - (headerBottom + 10)) / exitZone, 0, 1);

      const raw = Math.min(enterRaw, exitRaw);
      focus = smoothstep(raw);

      if (enterRaw < exitRaw) {
        offsetY = (1 - focus) * rise;
      } else if (exitRaw < enterRaw) {
        offsetY = -(1 - focus) * (rise * 0.78);
      }
      scale = 0.978 + 0.022 * focus;
    } else if (variant === 'media') {
      // Taller cards/portraits linger longer before dissolving softly under the header
      const enterDistance = Math.max(160, Math.min(vh * 0.32, 280));
      const startTop = vh * 0.96 - stagger * 0.5;
      const enterRaw = clamp((startTop - rect.top) / enterDistance, 0, 1);

      const exitZone = Math.min(Math.max(rect.height * 0.5, 150), vh * 0.36);
      const exitStart = headerBottom + exitZone;
      const exitEnd = headerBottom - 36;
      const exitRaw = clamp((rect.bottom - exitEnd) / (exitStart - exitEnd), 0, 1);

      const raw = Math.min(enterRaw, exitRaw);
      focus = smoothstep(raw);

      if (enterRaw < exitRaw) {
        offsetY = (1 - focus) * (rise + 6);
      } else if (exitRaw < enterRaw) {
        offsetY = -(1 - focus) * (rise * 0.85);
      }
      scale = 0.968 + 0.032 * focus;
    } else {
      // Crisp per-element reveal: fades in from below and dissolves as it nears the header
      const enterDistance = Math.max(115, Math.min(vh * 0.24, 210));
      const startTop = vh * 0.96 - stagger;
      const enterRaw = clamp((startTop - rect.top) / enterDistance, 0, 1);

      const exitZone = Math.min(Math.max(rect.height * 0.75 + 90, 110), 210);
      const exitEnd = headerBottom + 8;
      const exitStart = exitEnd + exitZone;
      const exitRaw = clamp((rect.bottom - exitEnd) / (exitStart - exitEnd), 0, 1);

      const raw = Math.min(enterRaw, exitRaw);
      focus = smoothstep(raw);

      // Keep elements at the very bottom of the page fully visible once scrolled to bottom
      if (docBottomReached && exitRaw >= 0.99) {
        focus = 1;
      }

      if (enterRaw < exitRaw) {
        offsetY = (1 - focus) * rise;
      } else if (exitRaw < enterRaw) {
        offsetY = -(1 - focus) * Math.min(rise * 0.8, 22);
      }
      scale = 0.98 + 0.02 * focus;
    }

    const blur = (1 - focus) * 1.8;

    el.style.opacity = focus.toFixed(3);
    el.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    el.style.filter = blur > 0.12 ? `blur(${blur.toFixed(2)}px)` : 'none';
    el.style.pointerEvents = focus < 0.08 ? 'none' : '';
  }
}

function scheduleUpdate() {
  if (!rafId) {
    rafId = window.requestAnimationFrame(flushUpdates);
  }
}

function bindListeners() {
  if (listenersBound) return;
  listenersBound = true;
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  window.addEventListener('load', scheduleUpdate, { passive: true });
}

function unbindListenersIfEmpty() {
  if (!listenersBound || subscribers.size > 0) return;
  listenersBound = false;
  window.removeEventListener('scroll', scheduleUpdate);
  window.removeEventListener('resize', scheduleUpdate);
  window.removeEventListener('load', scheduleUpdate);
  if (rafId) {
    window.cancelAnimationFrame(rafId);
    rafId = 0;
  }
}

export function StoryFocus({
  children,
  variant = 'item',
  stagger = 0,
  rise = 26,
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
      el.style.pointerEvents = '';
      return;
    }

    const sub: Subscriber = { el, variant, stagger, rise };
    subscribers.add(sub);
    bindListeners();
    flushUpdates();

    return () => {
      subscribers.delete(sub);
      unbindListenersIfEmpty();
    };
  }, [variant, stagger, rise]);

  return (
    <div ref={ref} className={`will-change-[transform,opacity] ${className}`}>
      {children}
    </div>
  );
}
