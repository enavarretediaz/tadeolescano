import { SiteCopy } from '../data/i18n';
import { StoryFocus } from './StoryFocus';

interface ExperienceProps {
  copy: SiteCopy['experience'];
}

const LINKEDIN_URL = 'https://www.linkedin.com/in/tadeo-lescano/';

export function Experience({ copy }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="relative scroll-mt-16 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StoryFocus>
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">
            <span className="text-[#FF6B3D]">{copy.label}</span>
          </div>

          <h2 className="mt-6 max-w-3xl text-3xl font-bold tracking-[-0.03em] text-[#0B0B0A] dark:text-white sm:text-4xl lg:text-[2.75rem] leading-[1.06]">
            {copy.heading}
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#0B0B0A]/70 dark:text-white/70">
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

          <ul className="mt-12 divide-y divide-[#0B0B0A]/10 dark:divide-white/10 border-t border-b border-[#0B0B0A]/10 dark:border-white/10">
            {copy.items.map((item) => (
              <li
                key={`${item.company}-${item.role}`}
                className="group relative grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-12 sm:items-center sm:gap-6 transition-colors duration-200 hover:bg-white/60 dark:hover:bg-white/[0.02] px-2 -mx-2 rounded-sm"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-1/2 h-0 w-[2px] -translate-y-1/2 bg-[#FF6B3D] transition-all duration-200 group-hover:h-6"
                />
                <span className="text-base sm:text-lg font-semibold tracking-[-0.01em] text-[#0B0B0A] dark:text-white sm:col-span-3 sm:pl-2">
                  {item.company}
                </span>
                <span className="text-sm sm:text-base text-[#0B0B0A]/75 dark:text-white/75 sm:col-span-6">
                  {item.role}
                </span>
                <span className="font-mono text-xs text-[#FF6B3D] sm:col-span-3 sm:text-right">
                  {item.note}
                </span>
              </li>
            ))}
          </ul>
        </StoryFocus>
      </div>
    </section>
  );
}
