interface SignalCircuitProps {
  activePath?: number | null;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

const HORIZONTAL_PATHS = [
  {
    id: 'trace-1',
    d: 'M 0 42 H 114 C 166 42, 166 180, 218 180 H 358',
    nodeX: 114,
    nodeY: 42,
    delay: '0s',
  },
  {
    id: 'trace-2',
    d: 'M 0 112 H 68 C 128 112, 132 180, 192 180 H 358',
    nodeX: 68,
    nodeY: 112,
    delay: '0.55s',
  },
  {
    id: 'trace-3',
    d: 'M 0 248 H 82 C 138 248, 142 180, 192 180 H 358',
    nodeX: 82,
    nodeY: 248,
    delay: '1.1s',
  },
  {
    id: 'trace-4',
    d: 'M 0 318 H 144 C 186 318, 186 180, 224 180 H 358',
    nodeX: 144,
    nodeY: 318,
    delay: '1.65s',
  },
];

const VERTICAL_PATHS = [
  {
    id: 'v-trace-1',
    d: 'M 36 0 V 44 C 36 82, 160 82, 160 116 V 150',
    nodeX: 36,
    nodeY: 44,
    delay: '0s',
  },
  {
    id: 'v-trace-2',
    d: 'M 106 0 V 28 C 106 70, 160 72, 160 108 V 150',
    nodeX: 106,
    nodeY: 28,
    delay: '0.55s',
  },
  {
    id: 'v-trace-3',
    d: 'M 214 0 V 36 C 214 72, 160 74, 160 108 V 150',
    nodeX: 214,
    nodeY: 36,
    delay: '1.1s',
  },
  {
    id: 'v-trace-4',
    d: 'M 284 0 V 52 C 284 86, 160 86, 160 118 V 150',
    nodeX: 284,
    nodeY: 52,
    delay: '1.65s',
  },
];

export function SignalCircuit({
  activePath = null,
  orientation = 'horizontal',
  className = '',
}: SignalCircuitProps) {
  const isVertical = orientation === 'vertical';
  const paths = isVertical ? VERTICAL_PATHS : HORIZONTAL_PATHS;
  const filterId = isVertical ? 'circuit-glow-vertical' : 'circuit-glow-horizontal';

  return (
    <svg
      aria-hidden="true"
      viewBox={isVertical ? '0 0 320 198' : '0 0 420 360'}
      fill="none"
      className={`select-none overflow-visible ${className}`}
    >
      <defs>
        <filter id={filterId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {paths.map((trace, idx) => {
        const isHighlighted = activePath === idx;
        return (
          <g key={trace.id}>
            <path
              d={trace.d}
              stroke="#FF6B3D"
              strokeWidth={isHighlighted ? 2.2 : 1.5}
              strokeOpacity={activePath !== null && !isHighlighted ? 0.35 : 0.72}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
            <path
              d={trace.d}
              stroke="#FF6B3D"
              strokeWidth={isHighlighted ? 3 : 2.2}
              strokeDasharray="18 280"
              strokeLinecap="round"
              filter={`url(#${filterId})`}
              style={{ animationDelay: trace.delay }}
              className="animate-signal-dash"
            />
            <circle
              cx={trace.nodeX}
              cy={trace.nodeY}
              r={isHighlighted ? 6 : 4.5}
              className="fill-white dark:fill-[#0B0B0A] stroke-[#FF6B3D] transition-all duration-300"
              strokeWidth="2"
            />
          </g>
        );
      })}

      {/* Focal convergence node with concentric ring + pulse */}
      <g transform={isVertical ? 'translate(160, 150)' : 'translate(358, 180)'}>
        <circle
          cx="0"
          cy="0"
          r="15"
          stroke="#FF6B3D"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          className="animate-node-ripple"
        />
        <circle
          cx="0"
          cy="0"
          r="15"
          stroke="#FF6B3D"
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />
        <circle
          cx="0"
          cy="0"
          r="6.5"
          fill="#FF6B3D"
          filter={`url(#${filterId})`}
        />
      </g>

      {/* Trailing telemetry dots pointing toward the headline */}
      {isVertical ? (
        <>
          <circle cx="160" cy="172" r="1.5" fill="#FF6B3D" fillOpacity="0.8" />
          <circle cx="160" cy="181" r="1.5" fill="#FF6B3D" fillOpacity="0.55" />
          <circle cx="160" cy="190" r="1.5" fill="#FF6B3D" fillOpacity="0.32" />
          <circle cx="160" cy="199" r="1.5" fill="#FF6B3D" fillOpacity="0.16" />
        </>
      ) : (
        <>
          <circle cx="384" cy="180" r="1.5" fill="#FF6B3D" fillOpacity="0.8" />
          <circle cx="395" cy="180" r="1.5" fill="#FF6B3D" fillOpacity="0.55" />
          <circle cx="406" cy="180" r="1.5" fill="#FF6B3D" fillOpacity="0.32" />
          <circle cx="417" cy="180" r="1.5" fill="#FF6B3D" fillOpacity="0.16" />
        </>
      )}
    </svg>
  );
}
