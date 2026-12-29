import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SiteCopy, WORKED_WITH_MARQUEE } from '../data/i18n';
import { GrowthTelemetryCard } from './GrowthTelemetryCard';
import { Magnetic } from './Magnetic';
import { Parallax } from './Parallax';
import { ParallaxBackdrop } from './ParallaxBackdrop';

interface HeroProps {
  copy: SiteCopy['hero'];
  onSelectStudy: (targetId: string) => void;
}

export function Hero({ copy, onSelectStudy }: HeroProps) {
  const rotatingWords = copy.rotatingWords;
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(rotatingWords[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const heroBodyRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  // Reset typewriter cleanly when switching languages
  useEffect(() => {
    setWordIndex(0);
    setDisplayedText(rotatingWords[0]);
    setIsDeleting(false);
  }, [rotatingWords]);

  // Smooth scroll-exit animation as the hero approaches the header / leaves viewport
  useEffect(() => {
    const section = sectionRef.current;
    const body = heroBodyRef.current;
    const marquee = marqueeRef.current;
    if (!section || !body || !marquee) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      body.style.opacity = '1';
      body.style.transform = 'none';
      body.style.filter = 'none';
      marquee.style.opacity = '1';
      marquee.style.transform = 'none';
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const headerBottom =
        document.querySelector('header')?.getBoundingClientRect().height || 66;
      const sectionHeight = Math.max(rect.height, 1);

      // Start fading hero body smoothly once scrolled down past 8% of its height
      const scrolled = Math.max(0, headerBottom - rect.top);
      const bodyRaw = Math.max(0, Math.min(1, scrolled / (sectionHeight * 0.62)));
      const bodyEased = bodyRaw * bodyRaw * (3 - 2 * bodyRaw);
      const bodyOpacity = 1 - bodyEased;
      const bodyY = -bodyEased * 44;
      const bodyScale = 1 - bodyEased * 0.035;
      const bodyBlur = bodyEased * 2;

      body.style.opacity = bodyOpacity.toFixed(3);
      body.style.transform = `translate3d(0, ${bodyY.toFixed(1)}px, 0) scale(${bodyScale.toFixed(4)})`;
      body.style.filter = bodyBlur > 0.12 ? `blur(${bodyBlur.toFixed(2)}px)` : 'none';

      // Fade marquee out softly as it nears the bottom of the sticky header
      const mRect = marquee.getBoundingClientRect();
      const mExit = Math.max(0, Math.min(1, (mRect.bottom - headerBottom) / 140));
      const mEased = mExit * mExit * (3 - 2 * mExit);
      marquee.style.opacity = mEased.toFixed(3);
      marquee.style.transform = `translate3d(0, ${(-(1 - mEased) * 14).toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayedText(rotatingWords[0]);
      return;
    }

    const currentWord = rotatingWords[wordIndex] ?? rotatingWords[0];
    let timeoutId: number;

    if (!isDeleting && displayedText === currentWord) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === '') {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % rotatingWords.length);
      }, 180);
    } else {
      const nextText = isDeleting
        ? currentWord.slice(0, displayedText.length - 1)
        : currentWord.slice(0, displayedText.length + 1);
      const speed = isDeleting ? 45 : 85;
      timeoutId = window.setTimeout(() => setDisplayedText(nextText), speed);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedText, isDeleting, wordIndex, rotatingWords]);

  const jumpFromCompany = (companyName: string) => {
    const q = companyName.toLowerCase();
    if (q.includes('alegra')) {
      onSelectStudy('alegra-pos');
    } else if (q.includes('tul')) {
      onSelectStudy('tul');
    } else if (q.includes('notco')) {
      onSelectStudy('notco');
    } else if (q.includes('pedidosya')) {
      onSelectStudy('pedidosya');
    } else if (q.includes('nuk')) {
      onSelectStudy('nuk');
    } else if (q.includes('product hackers') || q.includes('broadband')) {
      onSelectStudy('product-hackers');
    } else {
      onSelectStudy('experience');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[calc(100svh-4.125rem)] flex flex-col justify-between overflow-hidden bg-white dark:bg-[#0B0B0A] text-[#0B0B0A] dark:text-white transition-colors duration-300"
    >
      <ParallaxBackdrop speedY={0.13} speedX={-0.025} glowPosition="left" />

      <div
        ref={heroBodyRef}
        className="relative z-10 flex-1 flex items-center py-10 sm:py-14 lg:py-16 will-change-[transform,opacity]"
      >
        <div className="w-full mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-8 xl:gap-10">
            <div className="flex flex-col justify-center lg:col-span-6 xl:col-span-7">
              <div
                className="animate-fade-up inline-flex items-center gap-3"
                style={{ animationDelay: '40ms' }}
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-6 bg-[#FF6B3D]"
                />
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6B3D]">
                  {copy.eyebrow}
                </p>
              </div>

              <h1 className="mt-5 max-w-3xl text-[2.25rem] leading-[1.02] font-bold tracking-[-0.035em] text-[#0B0B0A] dark:text-white [text-wrap:normal] sm:text-[3.5rem] lg:text-[4rem] xl:text-[4.5rem]">
                <span
                  className="animate-fade-up block"
                  style={{ animationDelay: '110ms' }}
                >
                  {copy.h1Lines[0]}
                </span>
                <span
                  className="animate-fade-up block"
                  style={{ animationDelay: '180ms' }}
                >
                  {copy.h1Lines[1]}
                </span>
                <span
                  className="animate-fade-up block"
                  style={{ animationDelay: '250ms' }}
                >
                  {copy.h1Lines[2]}
                </span>
                <span
                  className="animate-fade-up block whitespace-nowrap"
                  style={{ animationDelay: '320ms' }}
                >
                  {copy.h1Prefix}{' '}
                  <span className="text-[#FF6B3D]">{displayedText}</span>
                  <span
                    aria-hidden="true"
                    className="ml-1 inline-block h-[0.82em] w-[3px] align-baseline bg-[#FF6B3D] animate-pulse"
                  />
                </span>
              </h1>

              <p
                className="animate-fade-up mt-6 max-w-xl text-base text-[#0B0B0A]/70 dark:text-white/70 sm:text-lg leading-relaxed"
                style={{ animationDelay: '420ms' }}
              >
                {copy.subtitle}
              </p>

              {/* Profile metadata badges */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                {copy.quickRoutes.map((route, idx) => (
                  <span
                    key={route.label}
                    className="animate-fade-up rounded-full border border-[#0B0B0A]/15 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#0B0B0A]/80 dark:text-white/80 hover:border-[#FF6B3D]/60 dark:hover:border-[#FF6B3D]/60 transition-colors whitespace-nowrap shrink-0"
                    style={{ animationDelay: `${480 + idx * 55}ms` }}
                  >
                    {route.label}
                  </span>
                ))}
              </div>

              <div
                className="animate-fade-up mt-8 flex flex-wrap items-center gap-6"
                style={{ animationDelay: '650ms' }}
              >
                <Magnetic>
                  <a
                    href="#contact"
                    className="group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-[#FF6B3D] px-7 py-3.5 text-sm font-semibold text-[#0B0B0A] hover:bg-[#FF825C] transition-all active:scale-[0.96] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0A] dark:focus-visible:outline-[#FF6B3D]"
                  >
                    <span
                      aria-hidden="true"
                      className="animate-sheen-hover pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/40 blur-sm -translate-x-[150%]"
                    />
                    <span className="relative z-10 flex items-center gap-2">
                      <span>{copy.ctaPrimary}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5" />
                    </span>
                  </a>
                </Magnetic>

                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-[#0B0B0A]/85 dark:text-white/85 hover:text-[#FF6B3D] dark:hover:text-[#FF6B3D] underline decoration-transparent hover:decoration-[#FF6B3D] decoration-2 underline-offset-8 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B3D] rounded-sm"
                >
                  <span>{copy.ctaSecondary}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5" />
                </a>
              </div>
            </div>

            <div
              className="animate-fade-up lg:col-span-6 xl:col-span-5"
              style={{ animationDelay: '280ms' }}
            >
              <Parallax speed={-0.045} speedX={0.012} clamp={18}>
                <GrowthTelemetryCard copy={copy.telemetry} />
              </Parallax>
            </div>
          </div>
        </div>
      </div>

      {/* Seamless infinite worked-with marquee strip anchored at bottom of Hero */}
      <div
        ref={marqueeRef}
        className="relative z-10 will-change-[transform,opacity]"
      >
        <div
          className="animate-fade-up flex items-center overflow-hidden border-y border-[#0B0B0A]/10 dark:border-white/10 bg-[#F5F5F4]/90 dark:bg-[#111110]/85 py-3.5"
          style={{ animationDelay: '520ms' }}
        >
          <div className="relative z-20 shrink-0 border-r border-[#0B0B0A]/12 dark:border-white/12 bg-[#F5F5F4] dark:bg-[#111110] px-4 sm:px-6 py-0.5 font-mono text-xs font-semibold text-[#FF6B3D] whitespace-nowrap">
            {copy.workedWithLabel}
          </div>

          <div className="relative flex-1 overflow-hidden">
            <div className="flex w-max animate-marquee font-mono text-xs text-[#0B0B0A]/75 dark:text-white/75">
              {[0, 1].map((trackIdx) => (
                <div
                  key={trackIdx}
                  aria-hidden={trackIdx === 1}
                  className="flex shrink-0 items-center"
                >
                  {[...WORKED_WITH_MARQUEE, ...WORKED_WITH_MARQUEE].map((company, idx) => (
                    <button
                      key={`${trackIdx}-${company}-${idx}`}
                      type="button"
                      tabIndex={trackIdx === 1 ? -1 : undefined}
                      onClick={() => jumpFromCompany(company)}
                      className="inline-flex items-center gap-6 px-4 whitespace-nowrap transition-colors hover:text-[#FF6B3D] cursor-pointer"
                    >
                      <span>{company}</span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B3D]"
                      />
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
