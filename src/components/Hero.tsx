import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SiteCopy, WORKED_WITH_MARQUEE } from '../data/i18n';
import { GrowthTelemetryCard } from './GrowthTelemetryCard';
import { Magnetic } from './Magnetic';
import { Parallax } from './Parallax';
import { ParallaxBackdrop } from './ParallaxBackdrop';
import { SignalCircuit } from './SignalCircuit';

const ROTATING_WORDS = ['pays back', 'compounds', 'converts', 'scales'];

interface HeroProps {
  copy: SiteCopy['hero'];
  onSelectStudy: (targetId: string) => void;
}

export function Hero({ copy, onSelectStudy }: HeroProps) {
  const [hoveredRoute, setHoveredRoute] = useState<number | null>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(ROTATING_WORDS[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayedText(ROTATING_WORDS[0]);
      return;
    }

    const currentWord = ROTATING_WORDS[wordIndex];
    let timeoutId: number;

    if (!isDeleting && displayedText === currentWord) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === '') {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
      }, 180);
    } else {
      const nextText = isDeleting
        ? currentWord.slice(0, displayedText.length - 1)
        : currentWord.slice(0, displayedText.length + 1);
      const speed = isDeleting ? 45 : 85;
      timeoutId = window.setTimeout(() => setDisplayedText(nextText), speed);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedText, isDeleting, wordIndex]);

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
      id="hero"
      className="relative overflow-hidden bg-white dark:bg-[#0B0B0A] text-[#0B0B0A] dark:text-white pt-0 pb-12 sm:pb-16 lg:pt-20 lg:pb-20 transition-colors duration-300"
    >
      <ParallaxBackdrop speedY={0.13} speedX={-0.025} glowPosition="left" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center">
        {/* Left full-bleed converging signal circuit on desktop */}
        <div className="hidden lg:block lg:w-[24%] xl:w-[27%] shrink-0">
          <Parallax speed={-0.055} speedX={0.015} clamp={24}>
            <SignalCircuit activePath={hoveredRoute} className="w-full h-auto" />
          </Parallax>
        </div>

        {/* Main hero content + telemetry */}
        <div className="w-full max-w-6xl mx-auto lg:mx-0 lg:flex-1 px-4 sm:px-6 lg:pl-4 lg:pr-10 xl:pr-16">
          {/* Vertical top-down circuit banner on mobile/tablet */}
          <div className="mb-5 mx-auto w-60 sm:w-72 lg:hidden">
            <SignalCircuit
              orientation="vertical"
              activePath={hoveredRoute}
              className="w-full h-auto"
            />
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-8 xl:gap-10">
            <div className="flex flex-col justify-center lg:col-span-6 xl:col-span-7">
              <div
                className="animate-fade-up inline-flex items-center gap-3"
                style={{ animationDelay: '30ms' }}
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
                <span className="block">Traffic is the</span>
                <span className="block">easy part.</span>
                <span className="block">I build growth</span>
                <span className="block whitespace-nowrap">
                  that <span className="text-[#FF6B3D]">{displayedText}</span>
                  <span
                    aria-hidden="true"
                    className="ml-1 inline-block h-[0.82em] w-[3px] align-baseline bg-[#FF6B3D] animate-pulse"
                  />
                </span>
              </h1>

              <p
                className="animate-fade-up mt-6 max-w-xl text-base text-[#0B0B0A]/70 dark:text-white/70 sm:text-lg leading-relaxed"
                style={{ animationDelay: '390ms' }}
              >
                {copy.subtitle}
              </p>

              {/* Interactive quick-route selector nodes matching the circuit style */}
              <div
                className="animate-fade-up mt-7 flex flex-wrap items-center gap-2.5"
                style={{ animationDelay: '440ms' }}
              >
                {copy.quickRoutes.map((route, idx) => (
                  <button
                    key={route.targetId}
                    type="button"
                    onMouseEnter={() => setHoveredRoute(idx)}
                    onMouseLeave={() => setHoveredRoute(null)}
                    onFocus={() => setHoveredRoute(idx)}
                    onBlur={() => setHoveredRoute(null)}
                    onClick={() => onSelectStudy(route.targetId)}
                    className="rounded-full border border-[#0B0B0A]/15 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#0B0B0A]/80 dark:text-white/80 hover:border-[#FF6B3D] dark:hover:border-[#FF6B3D] hover:text-[#FF6B3D] dark:hover:text-[#FF6B3D] hover:-translate-y-0.5 transition-all active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B3D]"
                  >
                    {route.label}
                  </button>
                ))}
              </div>

              <div
                className="animate-fade-up mt-8 flex flex-wrap items-center gap-6"
                style={{ animationDelay: '500ms' }}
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
              style={{ animationDelay: '260ms' }}
            >
              <Parallax speed={-0.045} speedX={0.012} clamp={18}>
                <GrowthTelemetryCard />
              </Parallax>
            </div>
          </div>
        </div>
      </div>

      {/* Seamless infinite worked-with marquee strip */}
      <div className="relative z-10 mt-14 flex items-center overflow-hidden border-y border-[#0B0B0A]/10 dark:border-white/10 bg-[#F5F5F4]/90 dark:bg-[#111110]/85 py-3.5">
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
    </section>
  );
}
