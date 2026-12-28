import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SiteCopy } from '../data/i18n';
import { StoryFocus } from './StoryFocus';

interface ExperienceProps {
  copy: SiteCopy['experience'];
}

const LINKEDIN_URL = 'https://www.linkedin.com/in/tadeo-lescano/';

export function Experience({ copy }: ExperienceProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [highlight, setHighlight] = useState<{ top: number; height: number; visible: boolean }>({
    top: 0,
    height: 0,
    visible: false,
  });

  const listRef = useRef<HTMLUListElement>(null);
  const rowRefs = useRef<Array<HTMLLIElement | null>>([]);

  const updateHighlight = useCallback((idx: number | null) => {
    if (idx === null) {
      setHighlight((prev) => ({ ...prev, visible: false }));
      return;
    }

    const row = rowRefs.current[idx];
    if (!row) return;

    setHighlight({
      top: row.offsetTop,
      height: row.offsetHeight,
      visible: true,
    });
  }, []);

  useEffect(() => {
    if (hoveredIdx === null) return;
    const onResize = () => updateHighlight(hoveredIdx);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [hoveredIdx, updateHighlight]);

  const handleEnter = (idx: number) => {
    setHoveredIdx(idx);
    updateHighlight(idx);
  };

  const handleLeave = () => {
    setHoveredIdx(null);
    updateHighlight(null);
  };

  return (
    <section
      id="experience"
      className="relative scroll-mt-16 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StoryFocus>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">
                <span className="text-[#FF6B3D]">{copy.label}</span>
              </div>

              <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-[-0.03em] text-[#0B0B0A] dark:text-white sm:text-4xl lg:text-[2.9rem] leading-[1.05]">
                {copy.heading}
              </h2>

              <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#0B0B0A]/70 dark:text-white/70">
                {copy.subtitlePrefix}
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0B0B0A] dark:text-white underline decoration-[#FF6B3D] decoration-2 underline-offset-4 transition-colors hover:text-[#FF6B3D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B3D] rounded-sm"
                >
                  {copy.subtitleLinkText}
                </a>
                {copy.subtitleSuffix}
              </p>
            </div>

            <div className="font-mono text-xs text-[#0B0B0A]/50 dark:text-white/50 sm:text-right shrink-0">
              <span className="tabular-nums font-semibold text-[#0B0B0A] dark:text-white">
                {String(copy.items.length).padStart(2, '0')}
              </span>{' '}
              companies · SaaS / B2C / Fintech
            </div>
          </div>

          <div className="relative mt-12">
            {/* Sliding magnetic hover surface rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 z-0 rounded-xl bg-white/90 dark:bg-white/[0.045] shadow-xs ring-1 ring-[#0B0B0A]/8 dark:ring-white/10 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform hidden sm:block"
              style={{
                transform: `translate3d(0, ${highlight.top}px, 0)`,
                height: `${highlight.height}px`,
                opacity: highlight.visible ? 1 : 0,
              }}
            >
              <span className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-[#FF6B3D]" />
            </div>

            <ul
              ref={listRef}
              onMouseLeave={handleLeave}
              className="relative z-10 border-t border-b border-[#0B0B0A]/12 dark:border-white/12 divide-y divide-[#0B0B0A]/10 dark:divide-white/10"
            >

            {copy.items.map((item, idx) => {
              const isActive = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && !isActive;

              return (
                <li
                  key={`${item.company}-${item.role}`}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => handleEnter(idx)}
                  onClick={() => setHoveredIdx((prev) => (prev === idx ? null : idx))}
                  className={`group relative z-10 grid grid-cols-1 gap-2 py-5 sm:py-6 px-3 sm:px-5 sm:grid-cols-12 sm:items-center sm:gap-6 cursor-default transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isDimmed ? 'sm:opacity-40' : 'opacity-100'
                  } ${
                    isActive
                      ? 'bg-white/80 dark:bg-white/[0.04] sm:bg-transparent sm:dark:bg-transparent rounded-xl sm:rounded-none'
                      : ''
                  }`}
                >
                  {/* Company name with expanding dot & crisp rightward nudge */}
                  <div className="flex items-center gap-3 sm:col-span-4">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B3D] transition-all duration-300 ${
                        isActive ? 'scale-125 opacity-100' : 'scale-75 opacity-30'
                      }`}
                    />
                    <span
                      className={`text-lg sm:text-xl font-semibold tracking-[-0.02em] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive
                          ? 'text-[#FF6B3D] translate-x-1'
                          : 'text-[#0B0B0A] dark:text-white translate-x-0'
                      }`}
                    >
                      {item.company}
                    </span>
                  </div>

                  {/* Role */}
                  <span
                    className={`text-sm sm:text-[15px] leading-snug sm:col-span-5 pl-[18px] sm:pl-0 transition-colors duration-300 ${
                      isActive
                        ? 'text-[#0B0B0A] dark:text-white'
                        : 'text-[#0B0B0A]/70 dark:text-white/70'
                    }`}
                  >
                    {item.role}
                  </span>

                  {/* Right scope / impact note + subtle sliding arrow */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 pl-[18px] sm:pl-0 sm:col-span-3">
                    {item.note ? (
                      <span
                        className={`font-mono text-xs transition-all duration-300 ${
                          isActive
                            ? 'text-[#0B0B0A] dark:text-white font-medium'
                            : 'text-[#FF6B3D]'
                        }`}
                      >
                        {item.note}
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] text-[#0B0B0A]/30 dark:text-white/30">
                        —
                      </span>
                    )}

                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${item.company} on LinkedIn`}
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#FF6B3D]/40 text-[#FF6B3D] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#FF6B3D] hover:text-[#0B0B0A] focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B3D] ${
                        isActive
                          ? 'opacity-100 translate-x-0 translate-y-0 scale-100'
                          : 'opacity-0 -translate-x-2 translate-y-1 scale-90 pointer-events-none sm:pointer-events-auto'
                      }`}
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              );
            })}
            </ul>
          </div>
        </StoryFocus>
      </div>
    </section>
  );
}
