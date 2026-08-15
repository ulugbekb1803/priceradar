"use client";

// Фирменный сигнатурный элемент дизайна: радар, который «сканирует» рынок
// и подсвечивает найденные предложения (blips) по мере прохода луча.

export default function RadarScan({ size = 420, blips = DEFAULT_BLIPS, className }) {
  const c = size / 2;
  const rings = [0.28, 0.52, 0.76, 1].map((f) => f * c * 0.94);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Радар сканирует рынок в поисках лучшей цены"
    >
      <defs>
        <radialGradient id="radarBg" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="rgba(0,230,168,0.10)" />
          <stop offset="70%" stopColor="rgba(0,230,168,0.02)" />
          <stop offset="100%" stopColor="rgba(0,230,168,0)" />
        </radialGradient>
        <linearGradient id="sweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(0,230,168,0)" />
          <stop offset="100%" stopColor="rgba(0,230,168,0.55)" />
        </linearGradient>
        <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle cx={c} cy={c} r={c * 0.96} fill="url(#radarBg)" />

      {rings.map((r, i) => (
        <circle
          key={i}
          cx={c}
          cy={c}
          r={r}
          fill="none"
          stroke="rgba(0,230,168,0.22)"
          strokeWidth="1"
          strokeDasharray={i === rings.length - 1 ? "0" : "2 6"}
        />
      ))}

      <line x1={c} y1={c - rings[3]} x2={c} y2={c + rings[3]} stroke="rgba(0,230,168,0.12)" strokeWidth="1" />
      <line x1={c - rings[3]} y1={c} x2={c + rings[3]} y2={c} stroke="rgba(0,230,168,0.12)" strokeWidth="1" />

      {/* Sweeping beam */}
      <g style={{ transformOrigin: `${c}px ${c}px`, animation: "radarSpin 4.5s linear infinite" }}>
        <path
          d={`M ${c} ${c} L ${c} ${c - rings[3]} A ${rings[3]} ${rings[3]} 0 0 1 ${c + rings[3] * Math.sin(0.9)} ${c - rings[3] * Math.cos(0.9)} Z`}
          fill="url(#sweepGrad)"
          opacity="0.5"
        />
        <line x1={c} y1={c} x2={c} y2={c - rings[3]} stroke="var(--signal, #00e6a8)" strokeWidth="1.5" filter="url(#glow)" />
      </g>

      {blips.map((b, i) => {
        const angle = (b.angle * Math.PI) / 180;
        const r = b.r * rings[3];
        const x = c + r * Math.cos(angle);
        const y = c + r * Math.sin(angle);
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={b.big ? 5 : 3.2} fill={b.big ? "var(--signal, #00e6a8)" : "var(--scan, #3aa8ff)"} filter="url(#glow)">
              <animate attributeName="opacity" values="1;0.35;1" dur={`${2 + i * 0.4}s`} repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}

      <circle cx={c} cy={c} r="4" fill="var(--signal, #00e6a8)" filter="url(#glow)" />

      <style>{`
        @keyframes radarSpin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </svg>
  );
}

const DEFAULT_BLIPS = [
  { angle: 40, r: 0.5, big: true },
  { angle: 120, r: 0.78 },
  { angle: 200, r: 0.35 },
  { angle: 260, r: 0.9 },
  { angle: 300, r: 0.62, big: true },
  { angle: 10, r: 0.88 },
];
