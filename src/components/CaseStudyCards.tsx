import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SelectedWorkProject } from '../data/i18n';

const FUNNEL_WIDTHS = ['100%', '72%', '46%'];

export function FunnelSystemCard({
  data,
}: {
  data: NonNullable<SelectedWorkProject['funnelCard']>;
}) {
  const { label, rows, closing } = data;
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % rows.length);
    }, 3000);

    return () => window.clearInterval(id);
  }, [paused, rows.length]);

  const selectRow = (idx: number) => {
    setActiveIdx(idx);
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="group/card relative w-full md:max-w-[600px] md:mx-auto lg:ml-auto lg:mr-0 overflow-hidden rounded-2xl border border-[#0B0B0A]/12 dark:border-white/12 bg-white/95 dark:bg-[#10100F]/95 shadow-[0_24px_60px_-30px_rgba(11,11,10,0.22)] dark:shadow-[0_28px_70px_-28px_rgba(0,0,0,0.75)] transition-shadow duration-500 hover:shadow-[0_30px_70px_-26px_rgba(255,107,61,0.2)]"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#FF6B3D]/14 dark:bg-[#FF6B3D]/16 blur-3xl transition-opacity duration-500 group-hover/card:opacity-100"
      />

      {/* Top accent bar */}
      <div aria-hidden="true" className="relative z-10 flex h-[2px] w-full bg-[#0B0B0A]/8 dark:bg-white/10 overflow-hidden">
        <div
          key={`progress-${activeIdx}-${paused ? 'p' : 'r'}`}
          className={`h-full w-full origin-left bg-[#FF6B3D] ${
            paused ? 'scale-x-100' : 'animate-timer-fill'
          }`}
          style={{ animationDuration: '3000ms' }}
        />
      </div>

      <div className="relative z-10 p-5 sm:p-7">
        {/* Card header */}
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inset-0 rounded-full bg-[#FF6B3D] animate-node-ripple" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF6B3D]" />
            </span>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF6B3D]">
              {label}
            </span>
          </div>

          <span className="font-mono text-[11px] tabular-nums text-[#0B0B0A]/45 dark:text-white/45">
            {rows[activeIdx]?.step} / {String(rows.length).padStart(2, '0')}
          </span>
        </div>

        {/* Interactive stacked funnel stages with connected vertical spine */}
        <div className="relative mt-5 space-y-2.5">
          {rows.map((row, idx) => {
            const isActive = idx === activeIdx;
            const tokens = row.detail
              .split('·')
              .map((s) => s.trim())
              .filter(Boolean);
            const barWidth = FUNNEL_WIDTHS[idx] ?? '55%';

            return (
              <div key={row.step} className="relative">
                {/* Vertical connector line bridging cards */}
                {idx < rows.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-[29px] sm:left-[31px] top-[calc(100%+1px)] h-[10px] w-[1.5px] transition-colors duration-500 ${
                      idx < activeIdx
                        ? 'bg-[#FF6B3D]'
                        : 'bg-[#0B0B0A]/18 dark:bg-white/18'
                    }`}
                  />
                )}

                <button
                  type="button"
                  onMouseEnter={() => selectRow(idx)}
                  onClick={() => selectRow(idx)}
                  aria-pressed={isActive}
                  className={`group/row relative flex w-full flex-col gap-2.5 rounded-xl border p-3.5 sm:px-4 sm:py-4 text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B3D] ${
                    isActive
                      ? 'border-[#FF6B3D]/55 bg-white dark:bg-[#171715] shadow-[0_12px_28px_-18px_rgba(255,107,61,0.45)] translate-x-1'
                      : 'border-[#0B0B0A]/8 dark:border-white/8 bg-[#F5F5F4]/65 dark:bg-white/[0.025] hover:border-[#0B0B0A]/20 dark:hover:border-white/20'
                  }`}
                >
                  {/* Active left orange rail */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-[#FF6B3D] transition-all duration-300 ${
                      isActive ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-50'
                    }`}
                  />

                  <div className="flex items-start sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Signal node */}
                      <span
                        className={`relative z-10 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-semibold tabular-nums transition-all duration-300 ${
                          isActive
                            ? 'border-[#FF6B3D] bg-[#FF6B3D] text-[#0B0B0A] scale-105'
                            : idx < activeIdx
                              ? 'border-[#FF6B3D]/60 bg-[#FF6B3D]/12 text-[#FF6B3D]'
                              : 'border-[#0B0B0A]/15 dark:border-white/15 bg-white dark:bg-[#0B0B0A] text-[#0B0B0A]/55 dark:text-white/55'
                        }`}
                      >
                        {row.step}
                      </span>

                      <span
                        className={`text-sm sm:text-[15px] font-semibold tracking-[-0.015em] transition-colors duration-300 ${
                          isActive
                            ? 'text-[#0B0B0A] dark:text-white'
                            : 'text-[#0B0B0A]/75 dark:text-white/75'
                        }`}
                      >
                        {row.title}
                      </span>
                    </div>

                    <ArrowRight
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'text-[#FF6B3D] opacity-100 translate-x-0'
                          : 'text-[#0B0B0A]/30 dark:text-white/30 opacity-0 -translate-x-1 group-hover/row:opacity-60 group-hover/row:translate-x-0'
                      }`}
                    />
                  </div>

                  {/* Detail tokens + geometric funnel taper bar */}
                  <div className="pl-10 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {tokens.map((token) => (
                        <span
                          key={token}
                          className={`rounded-md px-2 py-0.5 font-mono text-[11px] transition-colors duration-300 ${
                            isActive
                              ? 'bg-[#FF6B3D]/12 text-[#0B0B0A] dark:text-white ring-1 ring-[#FF6B3D]/25'
                              : 'bg-[#0B0B0A]/[0.045] dark:bg-white/[0.05] text-[#0B0B0A]/60 dark:text-white/55'
                          }`}
                        >
                          {token}
                        </span>
                      ))}
                    </div>

                    {/* Visual funnel taper track */}
                    <div
                      aria-hidden="true"
                      className="h-[3px] w-full overflow-hidden rounded-full bg-[#0B0B0A]/8 dark:bg-white/8"
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isActive
                            ? 'bg-gradient-to-r from-[#FF6B3D] to-[#FF926E]'
                            : idx < activeIdx
                              ? 'bg-[#FF6B3D]/45'
                              : 'bg-[#0B0B0A]/20 dark:bg-white/20'
                        }`}
                        style={{ width: barWidth }}
                      />
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* High-contrast editorial closing punchline band */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-t border-[#0B0B0A]/10 dark:border-white/10 bg-[#0B0B0A] dark:bg-white/[0.045] px-5 sm:px-7 py-4 sm:py-5">
        <p className="text-lg sm:text-xl font-bold tracking-[-0.025em] text-white leading-tight">
          {closing}
        </p>
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FF6B3D] shadow-[0_0_12px_rgba(255,107,61,0.8)]"
        />
      </div>
    </div>
  );
}

export function RegionalEngineCard({
  data,
}: {
  data: NonNullable<SelectedWorkProject['regionalCard']>;
}) {
  const { label, layers, markets } = data;
  const [activeMarketIdx, setActiveMarketIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = window.setInterval(() => {
      setActiveMarketIdx((prev) => (prev + 1) % markets.length);
    }, 2600);

    return () => window.clearInterval(id);
  }, [paused, markets.length]);

  const branchTargets = [66, 200, 334];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="group/card relative w-full md:max-w-[600px] md:mx-auto lg:ml-auto lg:mr-0 overflow-hidden rounded-2xl border border-[#0B0B0A]/12 dark:border-white/12 bg-white/95 dark:bg-[#10100F]/95 shadow-[0_24px_60px_-30px_rgba(11,11,10,0.22)] dark:shadow-[0_28px_70px_-28px_rgba(0,0,0,0.75)] transition-shadow duration-500 hover:shadow-[0_30px_70px_-26px_rgba(255,107,61,0.2)]"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-[#FF6B3D]/14 dark:bg-[#FF6B3D]/16 blur-3xl"
      />

      {/* Top accent timer bar */}
      <div aria-hidden="true" className="relative z-10 flex h-[2px] w-full bg-[#0B0B0A]/8 dark:bg-white/10 overflow-hidden">
        <div
          key={`reg-progress-${activeMarketIdx}-${paused ? 'p' : 'r'}`}
          className={`h-full w-full origin-left bg-[#FF6B3D] ${
            paused ? 'scale-x-100' : 'animate-timer-fill'
          }`}
          style={{ animationDuration: '2600ms' }}
        />
      </div>

      <div className="relative z-10 p-5 sm:p-7">
        {/* Card header */}
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inset-0 rounded-full bg-[#FF6B3D] animate-node-ripple" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF6B3D]" />
            </span>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF6B3D]">
              {label}
            </span>
          </div>

          <span className="font-mono text-[11px] font-semibold text-[#0B0B0A]/55 dark:text-white/55">
            {markets[activeMarketIdx]?.code}
          </span>
        </div>

        {/* Two stacked system layers with animated spine */}
        <div className="mt-5 space-y-0">
          {layers.map((layer, idx) => {
            const tokens = layer.detail
              .split('·')
              .map((s) => s.trim())
              .filter(Boolean);
            const isPrimary = idx === 0;

            return (
              <div key={layer.title} className="relative">
                <div
                  className={`relative rounded-xl border p-4 transition-all duration-300 ${
                    isPrimary
                      ? 'border-[#0B0B0A]/14 dark:border-white/14 bg-[#0B0B0A] dark:bg-white/[0.06] text-white'
                      : 'border-[#0B0B0A]/10 dark:border-white/10 bg-[#F5F5F4]/85 dark:bg-[#171715]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={`font-mono text-[11px] font-semibold uppercase tracking-[0.12em] ${
                        isPrimary
                          ? 'text-[#FF6B3D]'
                          : 'text-[#0B0B0A] dark:text-white'
                      }`}
                    >
                      {layer.title}
                    </p>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        isPrimary
                          ? 'bg-[#FF6B3D]'
                          : 'bg-[#0B0B0A]/25 dark:bg-white/25'
                      }`}
                    />
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {tokens.map((token) => (
                      <span
                        key={token}
                        className={`rounded-md px-2 py-1 font-mono text-[11px] leading-none ${
                          isPrimary
                            ? 'bg-white/10 text-white/90 ring-1 ring-white/10'
                            : 'bg-white dark:bg-[#0B0B0A]/75 text-[#0B0B0A]/75 dark:text-white/75 ring-1 ring-[#0B0B0A]/8 dark:ring-white/10'
                        }`}
                      >
                        {token}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Vertical signal connector between Regional and Per country */}
                {idx === 0 && (
                  <div aria-hidden="true" className="flex justify-center">
                    <svg className="h-5 w-8 overflow-visible" viewBox="0 0 32 20" fill="none">
                      <path
                        d="M16 0 V20"
                        className="stroke-[#0B0B0A]/18 dark:stroke-white/20"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M16 0 V20"
                        stroke="#FF6B3D"
                        strokeWidth="1.8"
                        strokeDasharray="6 14"
                        className="animate-signal-dash"
                      />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Radiating signal branching lines into the 3 markets */}
        <div aria-hidden="true" className="w-full">
          <svg
            className="h-7 w-full overflow-visible"
            viewBox="0 0 400 28"
            preserveAspectRatio="none"
            fill="none"
          >
            {branchTargets.map((tx, idx) => {
              const isSelected = idx === activeMarketIdx;
              const d = `M200 0 C200 14, ${tx} 12, ${tx} 28`;
              return (
                <g key={tx}>
                  <path
                    d={d}
                    className="stroke-[#0B0B0A]/14 dark:stroke-white/15 transition-colors duration-300"
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                  />
                  {isSelected && (
                    <>
                      <path
                        d={d}
                        stroke="#FF6B3D"
                        strokeWidth="1.8"
                        strokeOpacity="0.45"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d={d}
                        stroke="#FF6B3D"
                        strokeWidth="2.2"
                        strokeDasharray="10 26"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        className="animate-signal-dash"
                      />
                    </>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Interactive market cards */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          {markets.map((market, idx) => {
            const isSelected = idx === activeMarketIdx;
            return (
              <button
                key={market.code}
                type="button"
                onMouseEnter={() => setActiveMarketIdx(idx)}
                onClick={() => setActiveMarketIdx(idx)}
                aria-pressed={isSelected}
                className={`group/market relative overflow-hidden rounded-xl border px-3 py-3 sm:px-3.5 sm:py-3.5 text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B3D] ${
                  isSelected
                    ? 'border-[#FF6B3D] bg-white dark:bg-[#171715] -translate-y-0.5 shadow-[0_12px_24px_-14px_rgba(255,107,61,0.5)]'
                    : 'border-[#0B0B0A]/10 dark:border-white/10 bg-[#F5F5F4]/60 dark:bg-white/[0.025] hover:border-[#FF6B3D]/55'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] bg-[#FF6B3D] transition-transform duration-300 origin-left ${
                    isSelected ? 'scale-x-100' : 'scale-x-0 group-hover/market:scale-x-100'
                  }`}
                />

                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-lg sm:text-xl font-bold tracking-tight text-[#FF6B3D]">
                    {market.code}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                      isSelected
                        ? 'bg-[#FF6B3D] scale-110'
                        : 'bg-[#0B0B0A]/18 dark:bg-white/20 scale-75'
                    }`}
                  />
                </div>
                <span
                  className={`mt-1 block text-xs font-medium transition-colors duration-300 ${
                    isSelected
                      ? 'text-[#0B0B0A] dark:text-white'
                      : 'text-[#0B0B0A]/65 dark:text-white/60'
                  }`}
                >
                  {market.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
