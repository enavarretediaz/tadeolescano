import { useEffect, useRef, useState } from 'react';
import { SelectedWorkProject, SiteCopy } from '../data/i18n';
import { MediaSlot } from './MediaSlot';
import { StoryFocus } from './StoryFocus';

interface CaseStudiesProps {
  copy: SiteCopy['work'];
}

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

function easeInOutCubic(t: number) {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

interface ConveyorState {
  visible: boolean;
  translateYVh: number;
}

function computeConveyorState(
  progress: number,
  index: number,
  total: number
): ConveyorState {
  // Strictly partition [0, 1] into `total` non-overlapping slots
  const activeSlot = Math.min(total - 1, Math.floor(clamp(progress, 0, 0.999999) * total));
  if (activeSlot !== index) {
    return { visible: false, translateYVh: index < activeSlot ? -100 : 100 };
  }

  const localProgress = clamp(progress * total - index, 0, 1);

  // First case is already centered at progress=0 (its entrance is the sticky block scrolling into view)
  if (index === 0) {
    if (localProgress <= 0.75) {
      return { visible: true, translateYVh: 0 };
    }
    const exitT = easeInOutCubic((localProgress - 0.75) / 0.25);
    return { visible: true, translateYVh: -100 * exitT };
  }

  // Last case enters from bottom (0.00 -> 0.25) and remains pinned in center until sticky unpins cleanly
  if (index === total - 1) {
    if (localProgress < 0.25) {
      const enterT = easeInOutCubic(localProgress / 0.25);
      return { visible: true, translateYVh: 100 * (1 - enterT) };
    }
    return { visible: true, translateYVh: 0 };
  }

  // Middle cases: strictly 0.00->0.25 enter (+100vh -> 0vh), 0.25->0.75 pinned (0vh), 0.75->1.00 exit (0vh -> -100vh)
  if (localProgress < 0.25) {
    const enterT = easeInOutCubic(localProgress / 0.25);
    return { visible: true, translateYVh: 100 * (1 - enterT) };
  }

  if (localProgress <= 0.75) {
    return { visible: true, translateYVh: 0 };
  }

  const exitT = easeInOutCubic((localProgress - 0.75) / 0.25);
  return { visible: true, translateYVh: -100 * exitT };
}

function ProjectVisual({ project }: { project: SelectedWorkProject }) {
  if (project.visualType === 'vertical-videos' && project.mediaItems) {
    const colClass =
      project.mediaItems.length >= 3
        ? 'grid-cols-3 gap-3 sm:gap-5'
        : 'grid-cols-2 gap-4 sm:gap-5';
    return (
      <div className={`grid ${colClass}`}>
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
      <div className="grid grid-cols-2 gap-4 sm:gap-5">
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
      <MediaSlot
        src={item.src}
        label={item.label}
        alt={item.alt}
        kind="image"
        aspectClass="aspect-[4/3] sm:aspect-[16/10]"
        roundedClass="rounded-2xl"
      />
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
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
      <div className="flex flex-col justify-center lg:col-span-5">
        <div className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.1em]">
          <span className="text-[#FF6B3D] font-semibold">
            {project.companyRole}
          </span>
        </div>

        <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[2.65rem] xl:text-[3rem] font-bold tracking-[-0.032em] text-[#0B0B0A] dark:text-white leading-[1.05]">
          {project.title}
        </h2>

        <p className="mt-5 text-base sm:text-lg text-[#0B0B0A]/75 dark:text-white/75 leading-relaxed">
          {project.description}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-[#0B0B0A]/60 dark:text-white/60">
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
  const trackRef = useRef<HTMLElement>(null);
  const layerRefs = useRef<Array<HTMLElement | null>>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const lastActiveRef = useRef(0);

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

  useEffect(() => {
    if (!isDesktop) return;

    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const scrollable = Math.max(1, rect.height - vh);
      const progress = clamp(-rect.top / scrollable, 0, 1);

      const nextIdx = Math.min(total - 1, Math.floor(clamp(progress, 0, 0.999999) * total));
      if (nextIdx !== lastActiveRef.current) {
        lastActiveRef.current = nextIdx;
        setActiveIndex(nextIdx);
      }

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.max(1 / total, progress).toFixed(4)})`;
      }

      for (let i = 0; i < total; i++) {
        const el = layerRefs.current[i];
        if (!el) continue;

        const state = computeConveyorState(progress, i, total);

        if (!state.visible) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          el.style.visibility = 'hidden';
          el.style.zIndex = '0';
          el.style.transform = `translate3d(0, ${state.translateYVh}vh, 0) scale(1)`;
        } else {
          el.style.opacity = '1';
          el.style.pointerEvents = 'auto';
          el.style.visibility = 'visible';
          el.style.zIndex = '10';
          el.style.transform = `translate3d(0, ${state.translateYVh.toFixed(3)}vh, 0) scale(1)`;
        }
      }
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
  }, [isDesktop, total]);

  if (!isDesktop) {
    return (
      <section id="work" className="relative scroll-mt-16 py-20">
        <div className="mx-auto max-w-6xl px-4">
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
      ref={trackRef}
      className="relative scroll-mt-0 h-[900vh]"
    >
      {/* Scroll-stop anchors landing directly in the center lock phase of each case */}
      {projects.map((project, idx) => {
        const targetProgress = idx === 0 ? 0 : (idx + 0.5) / total;
        const topPercent = (targetProgress * ((total * 1.5 - 1) / (total * 1.5))) * 100;
        return (
          <div
            key={`anchor-${project.id}`}
            id={project.anchorId ?? project.id}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 h-px w-px"
            style={{ top: `${topPercent.toFixed(2)}%` }}
          />
        );
      })}

      {/* Pinned fullscreen stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Top subtle section eyebrow */}
        <div className="pointer-events-none absolute inset-x-0 top-20 z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">
            <span className="text-[#FF6B3D]">{copy.label}</span>
          </div>
        </div>

        {/* Strict non-overlapping vertical conveyor */}
        {projects.map((project, idx) => (
          <article
            key={project.id}
            ref={(el) => {
              layerRefs.current[idx] = el;
            }}
            aria-hidden={activeIndex !== idx}
            className="absolute inset-0 flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 pb-14 will-change-transform"
          >
            <div className="w-full max-w-6xl">
              <ProjectBody project={project} />
            </div>
          </article>
        ))}

        {/* Minimal bottom progress indicator (01 / 06 + hairline progress bar) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-semibold tabular-nums text-[#0B0B0A] dark:text-white">
              {String(activeIndex + 1).padStart(2, '0')}
              <span className="text-[#0B0B0A]/40 dark:text-white/40">
                {' '}
                / {String(total).padStart(2, '0')}
              </span>
            </span>

            <div className="relative h-px flex-1 overflow-hidden bg-[#0B0B0A]/15 dark:bg-white/15">
              <div
                ref={barRef}
                className="h-full w-full origin-left bg-[#FF6B3D] will-change-transform"
                style={{ transform: `scaleX(${1 / total})` }}
              />
            </div>

            <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.1em] text-[#0B0B0A]/50 dark:text-white/50">
              {projects[activeIndex]?.id}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
