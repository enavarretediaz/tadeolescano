import { useState } from 'react';

type TelemetryTab = 'pipeline' | 'paid' | 'retention';

interface ChartPoint {
  x: number;
  y: number;
  label: string;
  value: string;
}

interface KpiItem {
  value: string;
  label: string;
  source?: string;
}

interface TelemetryView {
  id: TelemetryTab;
  tabLabel: string;
  linePath: string;
  areaPath: string;
  points: ChartPoint[];
  kpis: [KpiItem, KpiItem, KpiItem];
}

const TELEMETRY_VIEWS: Record<TelemetryTab, TelemetryView> = {
  pipeline: {
    id: 'pipeline',
    tabLabel: 'Pipeline',
    linePath:
      'M 4 118 C 56 114, 86 100, 126 90 C 170 79, 200 70, 244 52 C 284 36, 316 26, 354 18',
    areaPath:
      'M 4 118 C 56 114, 86 100, 126 90 C 170 79, 200 70, 244 52 C 284 36, 316 26, 354 18 L 354 132 L 4 132 Z',
    points: [
      { x: 4, y: 118, label: 'M1', value: '$1.8M' },
      { x: 126, y: 90, label: 'M3', value: '$5.4M' },
      { x: 244, y: 52, label: 'M6', value: '$11.9M' },
      { x: 354, y: 18, label: 'M12', value: '$20M' },
    ],
    kpis: [
      { value: '$20M', label: 'Pipeline generated', source: 'Pensero AI' },
      { value: '+75%', label: 'Deliverability lift' },
      { value: '6%', label: 'ABM reply rate' },
    ],
  },
  paid: {
    id: 'paid',
    tabLabel: 'Paid Media',
    linePath:
      'M 4 120 C 52 108, 86 96, 126 78 C 168 59, 200 62, 244 44 C 284 28, 316 24, 354 20',
    areaPath:
      'M 4 120 C 52 108, 86 96, 126 78 C 168 59, 200 62, 244 44 C 284 28, 316 24, 354 20 L 354 132 L 4 132 Z',
    points: [
      { x: 4, y: 120, label: 'Q1', value: '1.6×' },
      { x: 126, y: 78, label: 'Q2', value: '2.8×' },
      { x: 244, y: 44, label: 'Q3', value: '4:1 ROAS' },
      { x: 354, y: 20, label: 'Q4', value: '5×' },
    ],
    kpis: [
      { value: '$300K', label: 'Monthly ad spend', source: 'NotCo' },
      { value: '4:1', label: 'Launch ROAS', source: 'NUK' },
      { value: '5×', label: 'E-comm transactions' },
    ],
  },
  retention: {
    id: 'retention',
    tabLabel: 'Retention',
    linePath:
      'M 4 122 C 56 118, 96 112, 136 96 C 180 78, 214 52, 256 34 C 294 22, 322 18, 354 16',
    areaPath:
      'M 4 122 C 56 118, 96 112, 136 96 C 180 78, 214 52, 256 34 C 294 22, 322 18, 354 16 L 354 132 L 4 132 Z',
    points: [
      { x: 4, y: 122, label: 'M1', value: 'Base' },
      { x: 136, y: 96, label: 'M4', value: '+840%' },
      { x: 256, y: 34, label: 'M8', value: '+3,200%' },
      { x: 354, y: 16, label: 'M12', value: '6,000%' },
    ],
    kpis: [
      { value: '6,000%', label: 'User growth', source: 'Alegra POS' },
      { value: '10+', label: 'Countries scaled' },
      { value: '3,000+', label: 'Students trained', source: 'Coderhouse' },
    ],
  },
};

const TAB_ORDER: TelemetryTab[] = ['pipeline', 'paid', 'retention'];

export function GrowthTelemetryCard() {
  const [activeTab, setActiveTab] = useState<TelemetryTab>('pipeline');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const view = TELEMETRY_VIEWS[activeTab];
  const focusIdx = hoveredIdx !== null ? hoveredIdx : view.points.length - 1;
  const focusPoint = view.points[focusIdx] ?? view.points[view.points.length - 1];
  const isEndPoint = focusIdx === view.points.length - 1;

  return (
    <div className="w-full">
      {/* 1 & 2. Open header row with status + minimal underline tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B0B0A]/12 dark:border-white/12">
        <div className="inline-flex items-center gap-2 pb-3">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF6B3D] animate-pulse"
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#0B0B0A]/60 dark:text-white/60">
            Live telemetry
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Growth telemetry views"
          className="flex items-center gap-5 sm:gap-6"
        >
          {TAB_ORDER.map((tabKey) => {
            const tab = TELEMETRY_VIEWS[tabKey];
            const isSelected = activeTab === tabKey;
            return (
              <button
                key={tabKey}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveTab(tabKey);
                  setHoveredIdx(null);
                }}
                className={`-mb-[1px] border-b-2 pb-3 text-xs sm:text-[13px] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B3D] ${
                  isSelected
                    ? 'border-[#FF6B3D] font-semibold text-[#0B0B0A] dark:text-white'
                    : 'border-transparent font-medium text-[#0B0B0A]/45 dark:text-white/45 hover:text-[#0B0B0A] dark:hover:text-white'
                }`}
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Open Full-Bleed SVG Chart directly on canvas */}
      <div className="pt-6 pb-4">
        <svg
          key={activeTab}
          viewBox="0 0 364 140"
          className="h-36 sm:h-40 w-full overflow-visible"
          role="img"
          aria-label={`${view.tabLabel} growth trajectory chart`}
        >
          <defs>
            <linearGradient id={`telemetry-open-fill-${activeTab}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF6B3D" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#FF6B3D" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Subtle horizontal reference hairlines */}
          {[24, 58, 92, 126].map((yPos) => (
            <line
              key={yPos}
              x1="0"
              y1={yPos}
              x2="360"
              y2={yPos}
              stroke="currentColor"
              strokeOpacity="0.08"
              strokeWidth="1"
            />
          ))}

          {/* Faint vertical hairline at focused node */}
          <line
            x1={focusPoint.x}
            y1={focusPoint.y}
            x2={focusPoint.x}
            y2="132"
            stroke="#FF6B3D"
            strokeOpacity="0.3"
            strokeWidth="1"
            strokeDasharray="2 3"
          />

          {/* Subtle fading area gradient */}
          <path d={view.areaPath} fill={`url(#telemetry-open-fill-${activeTab})`} />

          {/* Smooth animated trajectory line */}
          <path
            d={view.linePath}
            fill="none"
            stroke="#FF6B3D"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="animate-chart-draw"
          />

          {/* Interactive nodes + minimal inline peak callout */}
          {view.points.map((pt, idx) => {
            const isFocus = idx === focusIdx;
            return (
              <g
                key={pt.label}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                {isFocus && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="9"
                    fill="#FF6B3D"
                    fillOpacity="0.2"
                    className="animate-pulse"
                  />
                )}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isFocus ? 4 : 2.5}
                  className={
                    isFocus
                      ? 'fill-[#FF6B3D] stroke-white dark:stroke-[#0B0B0A]'
                      : 'fill-white dark:fill-[#0B0B0A] stroke-[#FF6B3D]'
                  }
                  strokeWidth="1.75"
                />
              </g>
            );
          })}

          {/* Minimal sharp inline readout next to the focused dot */}
          <text
            x={isEndPoint ? focusPoint.x - 8 : focusPoint.x + 8}
            y={Math.max(12, focusPoint.y - 10)}
            textAnchor={isEndPoint ? 'end' : 'start'}
            className="font-mono text-[11px] font-semibold fill-[#0B0B0A] dark:fill-white"
          >
            {focusPoint.label} · {focusPoint.value}
          </text>
        </svg>
      </div>

      {/* 4. Hairline-divided KPI row (open columns, no boxes) */}
      <dl className="grid grid-cols-3 divide-x divide-[#0B0B0A]/12 dark:divide-white/12 border-t border-[#0B0B0A]/12 dark:border-white/12 pt-5">
        {view.kpis.map((kpi, idx) => (
          <div
            key={kpi.label}
            className={
              idx === 0
                ? 'pr-3 sm:pr-4'
                : idx === 1
                  ? 'px-3 sm:px-4'
                  : 'pl-3 sm:pl-4'
            }
          >
            <dt className="text-2xl sm:text-3xl lg:text-[2rem] font-medium tracking-[-0.03em] text-[#0B0B0A] dark:text-white tabular-nums leading-none">
              {kpi.value}
            </dt>
            <dd className="mt-2 text-xs text-[#0B0B0A]/65 dark:text-white/65 leading-snug">
              <span className="block">{kpi.label}</span>
              {kpi.source && (
                <span className="mt-0.5 block font-mono text-[10.5px] text-[#FF6B3D]">
                  {kpi.source}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>

      {/* 5. Minimal monospace footer line */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#0B0B0A]/50 dark:text-white/50">
        <span>HubSpot · Clay · Apollo · n8n · GA4</span>
        <span>Interactive preview</span>
      </div>
    </div>
  );
}
