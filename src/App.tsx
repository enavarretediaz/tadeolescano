/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { About } from './components/About';
import { BackToTop } from './components/BackToTop';
import { CaseStudies } from './components/CaseStudies';
import { CursorAura } from './components/CursorAura';
import { Experience } from './components/Experience';
import { Footer, LegalRoute } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LegalPage } from './components/LegalPage';
import { ParallaxBackdrop } from './components/ParallaxBackdrop';
import { VideoShowcase } from './components/VideoShowcase';
import { Language, SITE_COPY } from './data/i18n';

function parseLegalHash(hash: string): LegalRoute | null {
  if (hash === '#aviso-legal') return 'aviso-legal';
  if (hash === '#politica-privacidad') return 'politica-privacidad';
  return null;
}

function safeGetStorage(key: string): string | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeSetStorage(key: string, value: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Ignore storage restrictions in sandboxed iframes
  }
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return safeGetStorage('tadeo-theme-preference') === 'dark' ? 'dark' : 'light';
  });

  const [lang, setLang] = useState<Language>(() => {
    return safeGetStorage('tadeo-lang') === 'es' ? 'es' : 'en';
  });

  const [legalPage, setLegalPage] = useState<LegalRoute | null>(() => {
    if (typeof window === 'undefined') return null;
    return parseLegalHash(window.location.hash);
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    safeSetStorage('tadeo-theme-preference', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    safeSetStorage('tadeo-lang', lang);
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      const nextLegal = parseLegalHash(window.location.hash);
      setLegalPage(nextLegal);
      if (nextLegal) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const copy = SITE_COPY[lang];

  const handleOpenLegal = (page: LegalRoute) => {
    window.location.hash = page;
    setLegalPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseLegal = () => {
    setLegalPage(null);
    window.history.pushState(null, '', window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectStudy = (targetId: string) => {
    if (legalPage) {
      setLegalPage(null);
    }
    window.requestAnimationFrame(() => {
      const target =
        document.getElementById(targetId) ??
        (targetId === 'pensero-ai' ||
        targetId === 'coderhouse' ||
        targetId === 'cryptomate'
          ? document.getElementById('experience')
          : document.getElementById('work'));
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0B0A] text-[#0B0B0A] dark:text-white transition-colors duration-300">
      <CursorAura />
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        lang={lang}
        onChangeLang={setLang}
        copy={copy.nav}
      />
      {legalPage ? (
        <>
          <main id="main-content">
            <LegalPage
              page={legalPage}
              lang={lang}
              onClose={handleCloseLegal}
              onSwitchPage={handleOpenLegal}
            />
          </main>
          <Footer copy={copy.footer} theme={theme} onOpenLegal={handleOpenLegal} />
        </>
      ) : (
        <>
          <main id="main-content">
            <Hero copy={copy.hero} onSelectStudy={handleSelectStudy} />
            <VideoShowcase playAriaLabel={copy.hero.playVideoLabel} />
            <div className="relative bg-white dark:bg-[#0B0B0A] transition-colors duration-300">
              <ParallaxBackdrop
                continuous
                speedY={0.22}
                speedX={-0.06}
                glowPosition="center"
              />
              <div className="relative z-10">
                <About copy={copy.about} />
                <CaseStudies copy={copy.work} />
                <Experience copy={copy.experience} />
                <Footer copy={copy.footer} theme={theme} onOpenLegal={handleOpenLegal} />
              </div>
            </div>
          </main>
        </>
      )}
      <BackToTop label={copy.footer.backToTopLabel} />
    </div>
  );
}
