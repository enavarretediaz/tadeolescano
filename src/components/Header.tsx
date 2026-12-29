import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Language, SiteCopy } from '../data/i18n';
import { Magnetic } from './Magnetic';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  copy: SiteCopy['nav'];
}

export function Header({
  theme,
  onToggleTheme,
  lang,
  onChangeLang,
  copy,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinks = [
    { id: 'about', label: copy.about, href: '#about' },
    { id: 'work', label: copy.work, href: '#work' },
    { id: 'experience', label: copy.experience, href: '#experience' },
  ];

  useEffect(() => {
    const sections = ['about', 'work', 'experience']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer =
      sections.length > 0
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  setActiveId(entry.target.id);
                }
              }
            },
            { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
          )
        : null;

    for (const section of sections) {
      observer?.observe(section);
    }

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const pct = Math.max(0, Math.min(1, window.scrollY / docHeight));
      setScrollProgress(pct);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#FF6B3D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0B0A]"
      >
        {copy.skipToContent}
      </a>

      <header className="sticky top-0 z-40 border-b border-[#0B0B0A]/10 dark:border-white/10 bg-white/90 dark:bg-[#0B0B0A]/90 backdrop-blur-md transition-colors duration-300">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#hero"
            aria-label="Tadeo Lescano"
            className="inline-flex items-center justify-self-start shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B0B0A] dark:focus-visible:outline-[#FF6B3D] rounded-sm"
          >
            <img
              src={
                theme === 'light'
                  ? '/assets/aistudio/image_99cef47e.png'
                  : '/assets/aistudio/image_36d51bf0.png'
              }
              alt="Tadeo Lescano"
              className="h-4 sm:h-5 w-auto max-w-[180px] sm:max-w-[220px] object-contain"
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center justify-center justify-self-center gap-7"
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`text-sm font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B0B0A] dark:focus-visible:outline-[#FF6B3D] rounded-sm underline-offset-8 decoration-2 ${
                    isActive
                      ? 'text-[#0B0B0A] dark:text-white underline decoration-[#FF6B3D]'
                      : 'text-[#0B0B0A]/65 dark:text-white/70 hover:text-[#0B0B0A] dark:hover:text-white hover:underline hover:decoration-[#FF6B3D]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center justify-self-end gap-3 shrink-0">
            <div
              role="group"
              aria-label={copy.langLabel}
              className="inline-flex items-center rounded-lg border border-[#0B0B0A]/12 dark:border-white/15 p-0.5 text-xs font-mono"
            >
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`rounded-md px-2 py-1 transition-all whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-[#0B0B0A] text-[#FF6B3D] dark:bg-[#FF6B3D] dark:text-[#0B0B0A] font-semibold'
                    : 'text-[#0B0B0A]/65 dark:text-white/65 hover:text-[#0B0B0A] dark:hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('es')}
                aria-pressed={lang === 'es'}
                className={`rounded-md px-2 py-1 transition-all whitespace-nowrap shrink-0 ${
                  lang === 'es'
                    ? 'bg-[#0B0B0A] text-[#FF6B3D] dark:bg-[#FF6B3D] dark:text-[#0B0B0A] font-semibold'
                    : 'text-[#0B0B0A]/65 dark:text-white/65 hover:text-[#0B0B0A] dark:hover:text-white'
                }`}
              >
                ES
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={copy.themeLabel}
              aria-pressed={theme === 'dark'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B0B0A]/12 dark:border-white/15 text-[#0B0B0A] dark:text-white hover:border-[#FF6B3D] hover:text-[#FF6B3D] dark:hover:text-[#FF6B3D] transition-all active:scale-90 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B3D]"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4 transition-transform duration-300 hover:-rotate-12" />
              ) : (
                <Sun className="h-4 w-4 transition-transform duration-300 hover:rotate-45" />
              )}
            </button>

            <Magnetic strength={0.18}>
              <a
                href="https://www.linkedin.com/in/tadeo-lescano/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-[#FF6B3D] px-4 py-2 text-sm font-semibold text-[#0B0B0A] hover:bg-[#FF825C] transition-all active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0A] dark:focus-visible:outline-[#FF6B3D]"
              >
                {copy.bookCall}
              </a>
            </Magnetic>
          </div>

          <div className="flex md:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onChangeLang(lang === 'en' ? 'es' : 'en')}
              aria-label={copy.langLabel}
              className="inline-flex h-9 items-center justify-center rounded-lg border border-[#0B0B0A]/15 dark:border-white/15 px-2.5 font-mono text-xs font-semibold text-[#0B0B0A] dark:text-white"
            >
              {lang.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={copy.themeLabel}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#0B0B0A]/15 dark:border-white/15 text-[#0B0B0A] dark:text-white"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <a
              href="https://www.linkedin.com/in/tadeo-lescano/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-[#FF6B3D] px-3 py-2 text-xs font-semibold text-[#0B0B0A] whitespace-nowrap shrink-0"
            >
              {copy.bookCall}
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#0B0B0A] dark:text-white hover:bg-[#0B0B0A]/5 dark:hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div aria-hidden="true" className="h-[2px] w-full bg-transparent overflow-hidden">
          <div
            className="h-full bg-[#FF6B3D] origin-left transition-transform duration-75"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className="border-t border-[#0B0B0A]/10 dark:border-white/10 bg-white dark:bg-[#0B0B0A] px-4 py-3 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#0B0B0A]/85 dark:text-white/85 hover:bg-[#0B0B0A]/5 dark:hover:bg-white/10 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
