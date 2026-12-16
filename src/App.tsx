/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ParallaxBackground } from './components/ParallaxBackground';
import { PulseCatchGame } from './components/PulseCatchGame';

export default function App() {
  return (
    <div className="relative min-h-dvh w-full bg-[#0B0F19] text-slate-100 flex flex-col justify-between overflow-x-hidden">
      {/* Multi-layer interactive parallax background */}
      <ParallaxBackground />

      {/* Main centered composition */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pt-10 pb-8 sm:px-8 sm:py-12">
        <div className="w-full max-w-3xl mx-auto flex flex-col items-center text-center">
          {/* Animated top domain badge with pulsing indicator */}
          <div className="animate-stagger-1 mb-6 inline-flex items-center gap-2.5 rounded-full border border-slate-700/60 bg-slate-900/55 px-4 py-1.5 backdrop-blur-md shadow-[0_0_24px_rgba(56,189,248,0.1)]">
            <span className="relative flex h-2.5 w-2.5 items-center justify-center" aria-hidden="true">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#38BDF8]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
            </span>
            <span className="text-xs sm:text-sm font-medium tracking-wide text-slate-200 whitespace-nowrap">
              tadeolescano.com
            </span>
          </div>

          {/* Primary headline */}
          <h1
            className="animate-stagger-2 text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.1] tracking-[-0.03em] text-slate-50 max-w-2xl"
            style={{ textWrap: 'balance' }}
          >
            Sitio en diseño y{' '}
            <span className="bg-gradient-to-r from-[#38BDF8] via-sky-200 to-[#818CF8] bg-clip-text text-transparent">
              producción
            </span>
          </h1>

          {/* Brief subtitle */}
          <p className="animate-stagger-3 mt-4 mb-8 sm:mb-10 max-w-xl text-sm sm:text-base leading-relaxed text-slate-400 tracking-[0.005em]">
            Estamos construyendo una nueva experiencia digital. Mientras tanto, pon a prueba tus reflejos.
          </p>

          {/* Integrated HTML5 Canvas Arcade Minigame */}
          <PulseCatchGame />
        </div>
      </main>

      {/* Mandatory discrete footer */}
      <footer className="relative z-10 animate-stagger-5 w-full px-5 pb-6 pt-2 text-center">
        <p className="text-xs sm:text-sm text-slate-400/90 tracking-wide">
          Sitio Web en diseño por{' '}
          <a
            href="https://ericknavarrete.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-block font-medium text-slate-200 transition-colors duration-200 hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
          >
            Erick
            <span
              aria-hidden="true"
              className="absolute left-0 -bottom-0.5 h-[1.5px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#38BDF8] to-[#818CF8] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />
          </a>
        </p>
      </footer>
    </div>
  );
}
