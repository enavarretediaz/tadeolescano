import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

const VIDEO_SRC = 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/1228.mp4';

interface VideoShowcaseProps {
  playAriaLabel: string;
}

export function VideoShowcase({ playAriaLabel }: VideoShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;

    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    let rafId = 0;

    const updateScale = () => {
      rafId = 0;

      if (mqReduced.matches || !mqDesktop.matches) {
        frame.style.transform = 'scale(1)';
        frame.style.borderRadius = mqDesktop.matches ? '0px' : '16px';
        return;
      }

      const rect = section.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;

      // Progress 0 as section top enters bottom of viewport -> 1 when section top reaches top of viewport
      const rawProgress = (viewportH - rect.top) / viewportH;
      const clamped = Math.max(0, Math.min(1, rawProgress));
      // Smooth ease-out curve for natural expansion
      const eased = 1 - Math.pow(1 - clamped, 2.2);

      const scale = 0.85 + 0.15 * eased;
      const radius = (1 - eased) * 20;

      frame.style.transform = `scale(${scale.toFixed(4)})`;
      frame.style.borderRadius = `${radius.toFixed(1)}px`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScale);
      }
    };

    updateScale();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    mqDesktop.addEventListener('change', updateScale);
    mqReduced.addEventListener('change', updateScale);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && !entry.isIntersecting) {
          const video = videoRef.current;
          if (video && !video.paused) {
            video.pause();
          }
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mqDesktop.removeEventListener('change', updateScale);
      mqReduced.removeEventListener('change', updateScale);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePlayClick = () => {
    const video = videoRef.current;
    if (!video) return;
    setHasStarted(true);
    void video.play();
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Video showcase"
      className="relative bg-white dark:bg-[#0B0B0A] transition-colors duration-300"
    >
      {/* Mobile & tablet: clean full-frame 16:9 presentation with zero side cropping or dead scroll gap */}
      <div className="px-4 py-12 sm:px-6 sm:py-16 md:px-10 md:py-20 lg:p-0 lg:min-h-[135vh] flex flex-col">
        <div className="w-full lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-full items-center justify-center lg:overflow-hidden">
          <div
            ref={frameRef}
            className="relative mx-auto w-full max-w-5xl lg:max-w-none aspect-video lg:aspect-auto lg:h-full lg:w-full overflow-hidden rounded-2xl bg-[#0B0B0A] shadow-2xl ring-1 ring-[#0B0B0A]/15 dark:ring-white/10 will-change-transform"
          >
            <video
              ref={videoRef}
              src={VIDEO_SRC}
              playsInline
              preload="metadata"
              controls
              onPlay={() => {
                setIsPlaying(true);
                setHasStarted(true);
              }}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              className="h-full w-full object-contain lg:object-cover"
            />

            {!isPlaying && !hasStarted && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0B0B0A]/30 transition-opacity duration-300">
                <button
                  type="button"
                  onClick={handlePlayClick}
                  aria-label={playAriaLabel}
                  className="pointer-events-auto group inline-flex h-14 w-14 sm:h-16 sm:w-16 lg:h-20 lg:w-20 items-center justify-center rounded-full bg-[#FF6B3D] text-[#0B0B0A] shadow-xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B3D]"
                >
                  <Play
                    className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 translate-x-0.5 fill-current transition-transform duration-300 group-hover:scale-105"
                    aria-hidden="true"
                  />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
