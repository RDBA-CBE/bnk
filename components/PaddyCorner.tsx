export default function PaddyCorner({ className = "" }: { className?: string }) {
  const stalks = [
    { x: 36, h: 40, lean: -6 },
    { x: 58, h: 52, lean: 4 },
    { x: 80, h: 44, lean: -3 },
    { x: 102, h: 56, lean: 6 },
    { x: 124, h: 46, lean: -5 },
  ];

  return (
    <svg
      viewBox="0 0 240 170"
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMaxYMax slice"
    >
      <defs>
        <linearGradient id="paddySky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2F7EC" stopOpacity="0" />
          <stop offset="100%" stopColor="#E2CFA4" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="paddyField1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7FBE55" />
          <stop offset="100%" stopColor="#4C9A2A" />
        </linearGradient>
        <linearGradient id="paddyField2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4C9A2A" />
          <stop offset="100%" stopColor="#1A6B35" />
        </linearGradient>
        <linearGradient id="paddyField3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A6B35" />
          <stop offset="100%" stopColor="#0C5402" />
        </linearGradient>
        <linearGradient id="paddyStalk" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#0C5402" />
          <stop offset="100%" stopColor="#CFEF54" />
        </linearGradient>
        <radialGradient id="paddySandGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E2CFA4" stopOpacity="0.85" />
          <stop offset="60%" stopColor="#DCC79B" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#DCC79B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sand glow base */}
      <ellipse cx="150" cy="150" rx="130" ry="72" fill="url(#paddySandGlow)" />

      {/* Sun */}
      <circle cx="186" cy="42" r="18" fill="#E2CFA4" opacity="0.55" />
      <circle cx="186" cy="42" r="10" fill="#D9BE86" opacity="0.5" />

      {/* Distant hills */}
      <path
        d="M6 96 C 46 70, 82 74, 118 90 C 152 104, 188 96, 234 76 L234 170 L6 170 Z"
        fill="url(#paddyField1)"
        opacity="0.5"
      />

      {/* Paddy terraces */}
      <path
        d="M6 116 C 52 96, 96 104, 138 116 C 176 127, 208 120, 234 108 L234 170 L6 170 Z"
        fill="url(#paddyField2)"
        opacity="0.72"
      />
      <path
        d="M6 138 C 54 122, 104 132, 148 142 C 186 150, 214 146, 234 138 L234 170 L6 170 Z"
        fill="url(#paddyField3)"
        opacity="0.9"
      />

      {/* Water / paddy-flood lines */}
      <g stroke="#CFEF54" strokeWidth="1.1" strokeLinecap="round" opacity="0.28">
        <path d="M28 124 C 60 116, 96 122, 128 130" fill="none" />
        <path d="M60 146 C 96 138, 138 144, 176 152" fill="none" />
      </g>

      {/* Rice stalks in the foreground */}
      <g>
        {stalks.map((s, i) => (
          <g key={i}>
            <path
              d={`M${s.x} 170 C ${s.x + s.lean} ${170 - s.h * 0.55}, ${s.x + s.lean * 1.6} ${170 - s.h * 0.85}, ${s.x + s.lean * 2} ${170 - s.h}`}
              fill="none"
              stroke="url(#paddyStalk)"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.9"
            />
            {[0, 1, 2].map((k) => {
              const t = 0.45 + k * 0.2;
              const gx = s.x + s.lean * 2 * t;
              const gy = 170 - s.h * t;
              return (
                <ellipse
                  key={k}
                  cx={gx + (k % 2 === 0 ? -3.2 : 3.2)}
                  cy={gy}
                  rx="2.6"
                  ry="5"
                  fill="url(#paddyStalk)"
                  opacity="0.85"
                  transform={`rotate(${k % 2 === 0 ? -32 : 32} ${gx} ${gy})`}
                />
              );
            })}
          </g>
        ))}
      </g>

      {/* Foreground soil line */}
      <path
        d="M6 158 C 58 150, 116 156, 170 160 C 198 162, 220 160, 234 156 L234 170 L6 170 Z"
        fill="#0C5402"
        opacity="0.35"
      />
    </svg>
  );
}