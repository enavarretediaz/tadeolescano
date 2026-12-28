import { useCallback, useEffect, useRef, useState } from 'react';
import { SelectedWorkProject, SiteCopy } from '../data/i18n';
import { MediaSlot } from './MediaSlot';
import { StoryFocus } from './StoryFocus';

interface CaseStudiesProps {
  copy: SiteCopy['work'];
}

function easeOutQuart(t: number) {
  return 1 - Math.pow(1 - t, 4);
}

function ProjectVisual({ project }: { project: SelectedWorkProject }) {
  if (project.visualType === 'vertical-videos' && project.mediaItems) {
    const isThree = project.mediaItems.length >= 3;
    const colClass = isThree
      ? 'grid-cols-3 gap-3 sm:gap-4 lg:gap-5 md:max-w-[calc(58vh*27/16+2.5rem)] md:mx-auto lg:ml-auto lg:mr-0'
      : 'grid-cols-2 gap-4 sm:gap-5 md:max-w-[min(540px,calc(60vh*9/8+1.25rem))] md:mx-auto lg:ml-auto lg:mr-0';
    return (
      <div className={`grid ${colClass} w-full`}>
        {project.mediaItems.map((item) => (
          <MediaSlot
            key={item.src}
            src={item.src}
            poster={item.poster}
            label={item.label}
            kind="video"
            aspectClass="aspect-[9/16]"
            roundedClass="rounded-2xl"
          />
        ))}
      </div>
    );
  }

  if (project.visualType === 'square-videos' && project.mediaItems) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:gap-5 w-full md:max-w-[min(640px,calc(58vh*2+1.25rem))] md:mx-auto lg:ml-auto lg:mr-0">
        {project.mediaItems.map((item) => (
          <MediaSlot
            key={item.src}
            src={item.src}
            poster={item.poster}
            label={item.label}
            kind="video"
            aspectClass="aspect-square"
            roundedClass="rounded-xl"
          />
        ))}
      </div>
    );
  }

  if (project.visualType === 'image' && project.mediaItems && project.mediaItems[0]) {
    const item = project.mediaItems[0];
    return (
      <div className="w-full md:max-w-[min(100%,calc(60vh*16/10))] md:mx-auto lg:ml-auto lg:mr-0">
        <MediaSlot
          src={item.src}
          label={item.label}
          alt={item.alt}
          kind="image"
          aspectClass="aspect-[4/3] sm:aspect-[16/10]"
          roundedClass="rounded-2xl"
        />
      </div>
    );
  }

  if (project.visualType === 'funnel-card' && project.funnelCard) {
    const { label, rows, closing } = project.funnelCard;
    return (
      <div className="rounded-2xl border border-[#0B0B0A]/12 dark:border-white/12 bg-[#F5F5F4]/85 dark:bg-[#111110] p-6 sm:p-8">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FF6B3D]">
          <span>{label}</span>
        </div>

        <div className="mt-6 divide-y divide-[#0B0B0A]/10 dark:divide-white/10 border-t border-b border-[#0B0B0A]/10 dark:border-white/10">
          {rows.map((row) => (
            <div
              key={row.step}
              className="group/row grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-center sm:gap-4 transition-colors duration-200 hover:bg-[#0B0B0A]/[0.02] dark:hover:bg-white/[0.02]"
            >
              <span className="font-mono text-xs font-semibold text-[#FF6B3D] tabular-nums sm:col-span-2">
                {row.step}
              </span>
              <span className="text-sm font-semibold text-[#0B0B0A] dark:text-white sm:col-span-4">
                {row.title}
              </span>
              <span className="font-mono text-xs text-[#0B0B0A]/65 dark:text-white/60 sm:col-span-6">
                {row.detail}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0B0B0A] dark:text-white">
          {closing}
        </p>
      </div>
    );
  }

  if (project.visualType === 'regional-card' && project.regionalCard) {
    const { label, layers, markets } = project.regionalCard;
    return (
      <div className="rounded-2xl border border-[#0B0B0A]/12 dark:border-white/12 bg-[#F5F5F4]/85 dark:bg-[#111110] p-6 sm:p-8">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FF6B3D]">
          <span>{label}</span>
        </div>

        <div className="mt-6 space-y-4">
          {layers.map((layer) => (
            <div
              key={layer.title}
              className="rounded-xl border border-[#0B0B0A]/10 dark:border-white/10 bg-white dark:bg-[#0B0B0A]/85 p-4"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#0B0B0A] dark:text-white">
                {layer.title}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-[#0B0B0A]/70 dark:text-white/70 leading-relaxed">
                {layer.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {markets.map((market) => (
            <div
              key={market.code}
              className="group/market rounded-xl border border-[#0B0B0A]/10 dark:border-white/10 bg-white dark:bg-[#0B0B0A]/85 px-3.5 py-3 transition-colors duration-200 hover:border-[#FF6B3D]"
            >
              <span className="block font-mono text-lg font-bold text-[#FF6B3D]">
                {market.code}
              </span>
              <span className="mt-0.5 block text-xs font-medium text-[#0B0B0A]/80 dark:text-white/80">
                {market.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

function ProjectBody({ project }: { project: SelectedWorkProject }) {
  return (
    <div className="grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-12 lg:items-center lg:gap-14 xl:gap-16">
      <div className="flex flex-col justify-center lg:col-span-5">
        <div className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.1em]">
          <span className="text-[#FF6B3D] font-semibold">
            {project.companyRole}
          </span>
        </div>

        <h2 className="mt-4 sm:mt-5 text-3xl sm:text-4xl lg:text-[2.5rem] xl:text-[2.9rem] font-bold tracking-[-0.032em] text-[#0B0B0A] dark:text-white leading-[1.06]">
          {project.title}
        </h2>

        <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#0B0B0A]/75 dark:text-white/75 leading-relaxed">
          {project.description}
        </p>

        <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-[#0B0B0A]/60 dark:text-white/60">
          {project.tags.map((tag, tagIdx) => (
            <span key={tag} className="inline-flex items-center gap-3">
              {tagIdx > 0 && (
                <span aria-hidden="true" className="text-[#FF6B3D]">
                  ·
                </span>
              )}
              <span>{tag}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="lg:col-span-7">
        <ProjectVisual project={project} />
      </div>
    </div>
  );
}

export function CaseStudies({ copy }: CaseStudiesProps) {
  const projects = copy.projects;
  const total = projects.length;

  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const wide = window.matchMedia('(min-width: 768px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return wide && !reduced;
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [enteredMap, setEnteredMap] = useState<Record<number, boolean>>({ 0: true });

  const sectionRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const activeIndexRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const animRafRef = useRef(0);
  const lastWheelRef = useRef(0);
  const lockUntilRef = useRef(0);
  const gestureLockedRef = useRef(false);
  const accumDeltaRef = useRef(0);
  const lastAbsDeltaRef = useRef(0);

  useEffect(() => {
    const mqWide = window.matchMedia('(min-width: 768px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setIsDesktop(mqWide.matches && !mqReduced.matches);
    };

    sync();
    mqWide.addEventListener('change', sync);
    mqReduced.addEventListener('change', sync);
    return () => {
      mqWide.removeEventListener('change', sync);
      mqReduced.removeEventListener('change', sync);
    };
  }, []);

  const cancelAnimation = useCallback(() => {
    if (animRafRef.current) {
      window.cancelAnimationFrame(animRafRef.current);
      animRafRef.current = 0;
    }
    isAnimatingRef.current = false;
  }, []);

  const scrollToSlide = useCallback(
    (index: number) => {
      const clampedIdx = Math.max(0, Math.min(total - 1, index));
      const targetEl = slideRefs.current[clampedIdx];
      if (!targetEl) return;

      cancelAnimation();

      const startY = window.scrollY;
      const targetY = Math.round(targetEl.getBoundingClientRect().top + startY);
      const distance = targetY - startY;

      activeIndexRef.current = clampedIdx;
      setActiveIndex(clampedIdx);
      setEnteredMap((prev) => (prev[clampedIdx] ? prev : { ...prev, [clampedIdx]: true }));

      if (Math.abs(distance) < 2) {
        return;
      }

      const duration = 560;
      const startTime = performance.now();
      isAnimatingRef.current = true;
      gestureLockedRef.current = true;
      accumDeltaRef.current = 0;
      lockUntilRef.current = startTime + duration + 320;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        const eased = easeOutQuart(t);
        window.scrollTo({
          top: Math.round(startY + distance * eased),
          behavior: 'instant',
        });

        if (t < 1) {
          animRafRef.current = window.requestAnimationFrame(step);
        } else {
          animRafRef.current = 0;
          isAnimatingRef.current = false;
        }
      };

      animRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelAnimation, total]
  );

  // Track which slide is currently active in the viewport & trigger crisp entry animation
  useEffect(() => {
    if (!isDesktop) return;

    const slides = slideRefs.current.filter((el): el is HTMLElement => el !== null);
    if (slides.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;

        for (const entry of entries) {
          const idx = Number((entry.target as HTMLElement).dataset.slideIndex);
          if (!Number.isFinite(idx)) continue;

          if (entry.isIntersecting && entry.intersectionRatio >= 0.12) {
            setEnteredMap((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
          }

          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestIdx = idx;
          }
        }

        if (bestIdx !== -1 && bestRatio >= 0.35 && !isAnimatingRef.current) {
          activeIndexRef.current = bestIdx;
          setActiveIndex(bestIdx);
        }
      },
      { threshold: [0.12, 0.35, 0.55, 0.75] }
    );

    for (const slide of slides) {
      observer.observe(slide);
    }

    return () => observer.disconnect();
  }, [isDesktop, total]);

  // Step-by-step wheel snap controller strictly while inside #work
  // Enforces strictly ONE slide transition per scroll gesture (handles trackpad inertia cleanly)
  useEffect(() => {
    if (!isDesktop) return;

    const GESTURE_RESET_MS = 240;
    const DELTA_THRESHOLD = 42;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;

      const absDelta = Math.abs(e.deltaY);
      if (absDelta < 2) return;

      const section = sectionRef.current;
      if (!section) return;

      const now = performance.now();
      const sRect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const gap = now - lastWheelRef.current;
      const prevAbsDelta = lastAbsDeltaRef.current;

      lastWheelRef.current = now;
      lastAbsDeltaRef.current = absDelta;

      // A genuine pause in wheel events starts a brand new scroll gesture
      if (gap > GESTURE_RESET_MS) {
        gestureLockedRef.current = false;
        accumDeltaRef.current = 0;
      }

      // Determine if #work is actively occupying the viewport
      const insideWork = sRect.top <= vh * 0.15 && sRect.bottom >= vh * 0.85;
      if (!insideWork) {
        return;
      }

      // Compute closest slide index to viewport top right now
      let closestIdx = 0;
      let minDist = Infinity;
      for (let i = 0; i < total; i++) {
        const slide = slideRefs.current[i];
        if (!slide) continue;
        const dist = Math.abs(slide.getBoundingClientRect().top);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = i;
        }
      }

      const direction = e.deltaY > 0 ? 1 : -1;

      // Hard block during animation or post-snap cooldown
      if (isAnimatingRef.current || now < lockUntilRef.current) {
        e.preventDefault();
        return;
      }

      // If this gesture already advanced a slide, suppress trailing trackpad inertia
      // unless the user starts a clear new deliberate acceleration spike
      if (gestureLockedRef.current) {
        const isFreshIntent = absDelta >= 48 && absDelta > prevAbsDelta * 2.4 && gap > 70;
        if (!isFreshIntent) {
          e.preventDefault();
          return;
        }
        gestureLockedRef.current = false;
        accumDeltaRef.current = 0;
      }

      // Allow clean natural exit above slide 1 (back toward About / video showcase)
      if (direction === -1 && closestIdx === 0 && sRect.top >= -36) {
        return;
      }

      // Allow clean natural exit below slide 6 (forward into Experience)
      if (direction === 1 && closestIdx === total - 1 && sRect.bottom <= vh + 36) {
        return;
      }

      // Prevent native drift while accumulating deliberate gesture delta inside #work
      e.preventDefault();

      // Reset accumulator if user reverses direction mid-gesture
      if (accumDeltaRef.current !== 0 && Math.sign(accumDeltaRef.current) !== direction) {
        accumDeltaRef.current = 0;
      }

      // Normalize line/page wheel modes to approximate pixels
      const unitScale = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? vh : 1;
      accumDeltaRef.current += e.deltaY * unitScale;

      if (Math.abs(accumDeltaRef.current) < DELTA_THRESHOLD) {
        return;
      }

      // Ensure entering slide 0 from above or slide 5 from below centers it before advancing
      if (direction === 1 && sRect.top > 32) {
        scrollToSlide(0);
        return;
      }

      if (direction === -1 && sRect.bottom < vh - 32) {
        scrollToSlide(total - 1);
        return;
      }

      const nextIdx = Math.max(0, Math.min(total - 1, closestIdx + direction));
      if (nextIdx === closestIdx) {
        if (minDist > 12) {
          scrollToSlide(closestIdx);
        }
        return;
      }

      scrollToSlide(nextIdx);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', onWheel);
      cancelAnimation();
    };
  }, [cancelAnimation, isDesktop, scrollToSlide, total]);

  // Mobile (< 768px) or prefers-reduced-motion: clean stacked vertical flow with no scroll-snap trapping
  if (!isDesktop) {
    return (
      <section id="work" className="relative scroll-mt-16 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <StoryFocus>
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">
              <span className="text-[#FF6B3D]">{copy.label}</span>
            </div>
          </StoryFocus>

          <div className="mt-12 space-y-24">
            {projects.map((project) => (
              <article
                key={project.id}
                id={project.anchorId ?? project.id}
                className="scroll-mt-20"
              >
                <StoryFocus>
                  <ProjectBody project={project} />
                </StoryFocus>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative scroll-mt-0"
    >
      {/* Sticky HUD overlay pinned strictly across the 6 full-viewport slides */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <div className="sticky top-0 h-screen w-full">
          {/* Top section label */}
          <div className="absolute inset-x-0 top-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">
              <span className="text-[#FF6B3D]">{copy.label}</span>
            </div>
          </div>

          {/* Right-edge clickable vertical dots */}
          <nav
            aria-label="Case study slides"
            className="pointer-events-auto absolute right-4 lg:right-7 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-3"
          >
            {projects.map((project, idx) => {
              const isCurrent = activeIndex === idx;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`${String(idx + 1).padStart(2, '0')} — ${project.companyRole}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className="group/dot relative flex h-5 w-5 items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B3D] rounded-full"
                >
                  <span
                    className={`block w-[3px] rounded-full transition-all duration-300 ${
                      isCurrent
                        ? 'h-5 bg-[#FF6B3D]'
                        : 'h-2 bg-[#0B0B0A]/25 dark:bg-white/25 group-hover/dot:h-3 group-hover/dot:bg-[#FF6B3D]/70'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Bottom minimal clickable index & hairline progress */}
          <div className="absolute inset-x-0 bottom-6 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4">
              <div className="pointer-events-auto flex items-center gap-1.5 font-mono text-xs tabular-nums">
                <span className="font-semibold text-[#0B0B0A] dark:text-white">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="text-[#0B0B0A]/35 dark:text-white/35">
                  / {String(total).padStart(2, '0')}
                </span>
              </div>

              <div className="pointer-events-auto flex flex-1 items-center gap-1.5">
                {projects.map((project, idx) => {
                  const isFilled = idx <= activeIndex;
                  return (
                    <button
                      key={`bar-${project.id}`}
                      type="button"
                      onClick={() => scrollToSlide(idx)}
                      aria-label={`Jump to ${project.companyRole}`}
                      className="group/seg flex-1 py-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B3D] rounded-sm"
                    >
                      <span
                        className={`block h-[2px] w-full transition-colors duration-300 ${
                          isFilled
                            ? 'bg-[#FF6B3D]'
                            : 'bg-[#0B0B0A]/15 dark:bg-white/15 group-hover/seg:bg-[#FF6B3D]/50'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.1em] text-[#0B0B0A]/50 dark:text-white/50">
                {projects[activeIndex]?.id}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Back-to-back full-viewport slides (zero gaps, zero overlaps, zero blank spaces) */}
      {projects.map((project, idx) => {
        const isVisible = activeIndex === idx || Boolean(enteredMap[idx]);
        return (
          <article
            key={project.id}
            id={project.anchorId ?? project.id}
            data-slide-index={idx}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            className="relative z-10 h-screen w-full md:snap-start md:snap-always overflow-hidden flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-24 pb-16"
          >
            <div
              className={`w-full max-w-6xl md:pr-8 lg:pr-10 transition-all duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-6'
              }`}
            >
              <ProjectBody project={project} />
            </div>
          </article>
        );
      })}
    </section>
  );
}
