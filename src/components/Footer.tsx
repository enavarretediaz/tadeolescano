import { SiteCopy } from '../data/i18n';
import { Parallax } from './Parallax';
import { StoryFocus } from './StoryFocus';

export type LegalRoute = 'aviso-legal' | 'politica-privacidad';

interface FooterProps {
  copy: SiteCopy['footer'];
  theme: 'light' | 'dark';
  onOpenLegal: (page: LegalRoute) => void;
}

const LINKEDIN_URL = 'https://www.linkedin.com/in/tadeo-lescano/';

export function Footer({ copy, theme, onOpenLegal }: FooterProps) {
  return (
    <footer
      id="contact"
      className="relative scroll-mt-16 pt-16 pb-10 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StoryFocus variant="footer" rise={20}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between font-mono text-xs sm:text-sm">
            <p className="text-[#0B0B0A]/65 dark:text-white/65">{copy.copyright}</p>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0B0B0A] dark:text-white hover:text-[#FF6B3D] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B3D] rounded-sm"
            >
              {copy.sendMessage}
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0B0B0A] dark:text-white hover:text-[#FF6B3D] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B3D] rounded-sm"
            >
              {copy.linkedin}
            </a>
          </div>
        </StoryFocus>

        {/* LESCANO. PNG logo with orange dot */}
        <StoryFocus variant="footer" rise={28} stagger={14}>
          <Parallax speed={-0.03} clamp={14} className="mt-10 sm:mt-14 select-none flex justify-center">
            <img
              src={
                theme === 'light'
                  ? '/assets/aistudio/image_4ab43dd5.png'
                  : '/assets/aistudio/image_6304a3fd.png'
              }
              alt="Lescano."
              className="w-full h-auto object-contain"
            />
          </Parallax>
        </StoryFocus>

        {/* Design credit & EU legal links */}
        <StoryFocus variant="footer" rise={16} stagger={20}>
          <div className="mt-10 flex flex-col gap-3 border-t border-[#0B0B0A]/10 dark:border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between font-mono text-xs text-[#0B0B0A]/60 dark:text-white/60">
            <p>
              {copy.designByPrefix}
              <a
                href="https://www.ericknavarrete.com/webs"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0B0B0A] dark:text-white underline decoration-[#FF6B3D] decoration-2 underline-offset-4 hover:text-[#FF6B3D] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B3D] rounded-sm"
              >
                {copy.designByName}
              </a>
            </p>

            <nav aria-label="Legal navigation" className="flex flex-wrap items-center gap-5">
              <a
                href="#aviso-legal"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegal('aviso-legal');
                }}
                className="hover:text-[#FF6B3D] transition-colors underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B3D] rounded-sm"
              >
                {copy.legalNotice}
              </a>
              <a
                href="#politica-privacidad"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegal('politica-privacidad');
                }}
                className="hover:text-[#FF6B3D] transition-colors underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B3D] rounded-sm"
              >
                {copy.privacyPolicy}
              </a>
            </nav>
          </div>
        </StoryFocus>
      </div>
    </footer>
  );
}
