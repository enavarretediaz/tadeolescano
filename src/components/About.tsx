import { MouseEvent, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SiteCopy } from '../data/i18n';
import { Parallax } from './Parallax';
import { StoryFocus } from './StoryFocus';

interface AboutProps {
  copy: SiteCopy['about'];
}

function AnimatedStatValue({ value, start }: { value: string; start: boolean }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    const match = value.match(/^([^0-9]*)([0-9][0-9,]*)([^0-9]*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const prefix = match[1];
    const numericStr = match[2];
    const suffix = match[3];
    const target = Number(numericStr.replace(/,/g, ''));
    const hasComma = numericStr.includes(',');

    if (!Number.isFinite(target) || target <= 0) {
      setDisplay(value);
      return;
    }

    const duration = 1150;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      const formatted = hasComma ? current.toLocaleString('en-US') : String(current);
      setDisplay(`${prefix}${formatted}${suffix}`);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [start, value]);

  return <>{display}</>;
}

export function About({ copy }: AboutProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [activeCapIdx, setActiveCapIdx] = useState<number>(0);
  const [statsVisible, setStatsVisible] = useState(false);

  const portraitRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = portraitRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = xPct * 6;
    const rotateX = -yPct * 6;
    el.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
  };

  const handlePortraitLeave = () => {
    const el = portraitRef.current;
    if (!el) return;
    el.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <section
      id="about"
      className="relative scroll-mt-16 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StoryFocus>
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">
            <span className="text-[#FF6B3D]">{copy.label}</span>
          </div>
        </StoryFocus>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left column: Enlarged interactive portrait of Tadeo (pinned top, never shifts) */}
          <Parallax speed={-0.045} clamp={18} className="lg:col-span-5">
            <StoryFocus variant="media" rise={30}>
              <div
                ref={portraitRef}
                onMouseMove={handlePortraitMove}
                onMouseLeave={handlePortraitLeave}
                className="group relative mx-auto w-full max-w-[440px] lg:mx-0 overflow-hidden rounded-2xl aspect-[4/5] bg-white/85 dark:bg-[#0B0B0A]/85 ring-1 ring-[#0B0B0A]/12 dark:ring-white/12 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,107,61,0.2)_0%,transparent_70%)] opacity-75 transition-opacity duration-500 group-hover:opacity-100"
                />

                <Parallax
                  speed={-0.035}
                  clamp={14}
                  className="relative z-10 flex h-full w-full items-end justify-center pt-5 px-2"
                >
                  {!imgFailed ? (
                    <img
                      src="/assets/aistudio/Tadeo_65848f1b.png"
                      alt="Tadeo Lescano"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-contain object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="font-display text-6xl font-bold tracking-tight text-[#0B0B0A]/75 dark:text-white/80">
                        TL
                      </span>
                    </div>
                  )}
                </Parallax>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#0B0B0A]/90 via-[#0B0B0A]/45 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-4 p-5 text-white">
                  <div className="transition-transform duration-300 group-hover:-translate-y-0.5">
                    <p className="text-sm font-semibold">Tadeo Lescano</p>
                    <p className="font-mono text-[11px] text-white/75">
                      Barcelona · ES / EN / PT
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#FF6B3D]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B3D] animate-pulse" />
                    {copy.portraitMetric}
                  </span>
                </div>

              </div>
            </StoryFocus>
          </Parallax>

          {/* Right column: Narrative, interactive capabilities, animated count-up stats */}
          <div className="lg:col-span-7">
            <StoryFocus rise={24}>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0B0B0A] dark:text-white sm:text-4xl lg:text-[2.85rem] leading-[1.06]">
                {copy.heading}
              </h2>
            </StoryFocus>

            <StoryFocus rise={24} stagger={14}>
              <p className="mt-6 max-w-2xl text-base sm:text-lg text-[#0B0B0A]/75 dark:text-white/75 leading-relaxed">
                {copy.body}
              </p>
            </StoryFocus>

            {/* Interactive 6-item capabilities grid (fixed indicator width avoids any text reflow) */}
            <ul className="mt-10 grid grid-cols-1 gap-2.5 border-y border-[#0B0B0A]/12 dark:border-white/12 py-7 sm:grid-cols-2">
              {copy.capabilities.map((capability, idx) => {
                const isActive = activeCapIdx === idx;
                return (
                  <li key={capability}>
                    <StoryFocus rise={18} stagger={(idx % 2) * 18}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveCapIdx(idx)}
                        onClick={() => setActiveCapIdx(idx)}
                        aria-pressed={isActive}
                        className={`group/cap flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm sm:text-[15px] font-medium transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B3D] ${
                          isActive
                            ? 'bg-white dark:bg-[#0B0B0A] text-[#0B0B0A] dark:text-white shadow-xs'
                            : 'text-[#0B0B0A]/80 dark:text-white/80 hover:text-[#0B0B0A] dark:hover:text-white'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span aria-hidden="true" className="relative h-[2px] w-4 shrink-0 overflow-hidden bg-[#0B0B0A]/20 dark:bg-white/20">
                            <span
                              className={`absolute inset-0 origin-left bg-[#FF6B3D] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                isActive ? 'scale-x-100' : 'scale-x-0 group-hover/cap:scale-x-100'
                              }`}
                            />
                          </span>
                          <span className="truncate">{capability}</span>
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 shrink-0 transition-all duration-300 ${
                            isActive
                              ? 'opacity-100 translate-x-0 text-[#FF6B3D]'
                              : 'opacity-0 -translate-x-1 group-hover/cap:opacity-70 group-hover/cap:translate-x-0 text-[#FF6B3D]'
                          }`}
                        />
                      </button>
                    </StoryFocus>
                  </li>
                );
              })}
            </ul>

            {/* 4 key stats row with scroll-triggered count-up */}
            <dl ref={statsRef} className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
              {copy.stats.map((stat, idx) => (
                <StoryFocus key={stat.label} rise={20} stagger={idx * 16}>
                  <div className="group/stat relative pt-1 transition-transform duration-300 hover:-translate-y-0.5">
                    <dt className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B0B0A] dark:text-white tabular-nums transition-colors duration-300 group-hover/stat:text-[#FF6B3D]">
                      <AnimatedStatValue value={stat.value} start={statsVisible} />
                    </dt>
                    <dd className="mt-1.5 text-xs sm:text-sm text-[#0B0B0A]/65 dark:text-white/65 leading-snug">
                      {stat.label}
                    </dd>
                  </div>
                </StoryFocus>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
