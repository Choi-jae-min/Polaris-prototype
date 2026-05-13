// cat.jsx — 백수 고양이 캐릭터
// All shapes are circles/ellipses/rounded rects. Mood drives expression.

function CatChar({ mood = 'idle', size = 220, palette, accessory = null, hat = null }) {
  // palette: { body, bodyShadow, ear, cheek, line }
  const p = palette || {
    body: '#f5d9b8', bodyShadow: '#e9c195', ear: '#f8c7a4',
    cheek: '#ff9bb3', line: '#3d2e1f',
  };

  // Eyes per mood
  let eyeL, eyeR, mouth, extra = null;
  const stroke = { stroke: p.line, strokeWidth: 4.5, strokeLinecap: 'round', fill: 'none' };

  if (mood === 'happy') {
    // ^^
    eyeL = <path d="M 76 108 Q 84 100 92 108" {...stroke} />;
    eyeR = <path d="M 128 108 Q 136 100 144 108" {...stroke} />;
    mouth = <path d="M 100 130 Q 105 138 110 130 Q 115 138 120 130" {...stroke} strokeWidth={3.5} />;
  } else if (mood === 'sleep') {
    // closed lines with z
    eyeL = <path d="M 74 110 Q 84 116 94 110" {...stroke} />;
    eyeR = <path d="M 126 110 Q 136 116 146 110" {...stroke} />;
    mouth = <path d="M 105 128 Q 110 132 115 128" {...stroke} strokeWidth={3} />;
    extra = (
      <g style={{ animation: 'catZ 2.4s ease-in-out infinite' }}>
        <text x="170" y="60" fontFamily="Jua, sans-serif" fontSize="22" fill={p.line} opacity="0.7">z</text>
        <text x="186" y="44" fontFamily="Jua, sans-serif" fontSize="16" fill={p.line} opacity="0.5">z</text>
      </g>
    );
  } else if (mood === 'eat') {
    // closed happy + bowl
    eyeL = <path d="M 76 110 Q 84 104 92 110" {...stroke} />;
    eyeR = <path d="M 128 110 Q 136 104 144 110" {...stroke} />;
    mouth = <ellipse cx="110" cy="132" rx="6" ry="4" fill={p.line} />;
  } else if (mood === 'play') {
    // sparkly eyes (open circle + dot)
    eyeL = <g>
      <circle cx="84" cy="108" r="7" fill={p.line} />
      <circle cx="86" cy="105" r="2.2" fill="#fff" />
    </g>;
    eyeR = <g>
      <circle cx="136" cy="108" r="7" fill={p.line} />
      <circle cx="138" cy="105" r="2.2" fill="#fff" />
    </g>;
    mouth = <path d="M 100 128 Q 110 138 120 128" {...stroke} strokeWidth={3.5} />;
  } else if (mood === 'sad') {
    // > <
    eyeL = <path d="M 74 105 L 94 113 M 74 113 L 94 105" {...stroke} strokeWidth={3.5} />;
    eyeR = <path d="M 126 105 L 146 113 M 126 113 L 146 105" {...stroke} strokeWidth={3.5} />;
    mouth = <path d="M 100 134 Q 110 128 120 134" {...stroke} strokeWidth={3} />;
  } else {
    // idle — half-lidded sleepy default (백수)
    eyeL = <path d="M 74 110 Q 84 114 94 110" {...stroke} />;
    eyeR = <path d="M 126 110 Q 136 114 146 110" {...stroke} />;
    mouth = <path d="M 104 128 Q 110 132 116 128" {...stroke} strokeWidth={3} />;
  }

  return (
    <div style={{ width: size, height: size, position: 'relative' }}>
      <style>{`
        @keyframes catBreathe { 0%,100% { transform: scaleY(1) } 50% { transform: scaleY(1.025) } }
        @keyframes catZ { 0% { opacity: 0; transform: translate(0,0) } 30% { opacity: 0.8 } 100% { opacity: 0; transform: translate(8px,-18px) } }
        @keyframes catWobble { 0%,100% { transform: rotate(-1.5deg) } 50% { transform: rotate(1.5deg) } }
        .cat-body { transform-origin: 110px 145px; animation: catBreathe 3.2s ease-in-out infinite; }
        .cat-bounce { animation: catWobble 0.6s ease-in-out infinite; }
      `}</style>
      <svg viewBox="0 0 220 220" width={size} height={size}
        className={mood === 'play' ? 'cat-bounce' : ''}>
        {/* shadow */}
        <ellipse cx="110" cy="200" rx="62" ry="7" fill="rgba(0,0,0,0.08)" />

        <g className="cat-body">
          {/* tail */}
          <path d="M 165 165 Q 195 150 188 120 Q 184 108 174 112"
            stroke={p.bodyShadow} strokeWidth="22" strokeLinecap="round" fill="none" />
          <path d="M 165 165 Q 195 150 188 120 Q 184 108 174 112"
            stroke={p.body} strokeWidth="14" strokeLinecap="round" fill="none" />

          {/* body blob */}
          <ellipse cx="110" cy="160" rx="62" ry="42" fill={p.bodyShadow} />
          <ellipse cx="110" cy="156" rx="60" ry="40" fill={p.body} />

          {/* legs */}
          <ellipse cx="82" cy="192" rx="14" ry="9" fill={p.bodyShadow} />
          <ellipse cx="138" cy="192" rx="14" ry="9" fill={p.bodyShadow} />
          <ellipse cx="82" cy="190" rx="13" ry="8" fill={p.body} />
          <ellipse cx="138" cy="190" rx="13" ry="8" fill={p.body} />

          {/* ears (rounded triangle via path) */}
          <path d="M 58 65 Q 56 38 78 52 Q 80 70 70 78 Z" fill={p.bodyShadow} />
          <path d="M 162 65 Q 164 38 142 52 Q 140 70 150 78 Z" fill={p.bodyShadow} />
          <path d="M 62 64 Q 62 44 76 56 Q 76 68 70 74 Z" fill={p.body} />
          <path d="M 158 64 Q 158 44 144 56 Q 144 68 150 74 Z" fill={p.body} />
          <path d="M 65 62 Q 66 50 73 58 Q 73 65 70 70 Z" fill={p.ear} />
          <path d="M 155 62 Q 154 50 147 58 Q 147 65 150 70 Z" fill={p.ear} />

          {/* head */}
          <circle cx="110" cy="105" r="52" fill={p.bodyShadow} />
          <circle cx="110" cy="103" r="50" fill={p.body} />

          {/* cheeks */}
          <ellipse cx="76" cy="123" rx="9" ry="5.5" fill={p.cheek} opacity="0.7" />
          <ellipse cx="144" cy="123" rx="9" ry="5.5" fill={p.cheek} opacity="0.7" />

          {/* eyes & mouth */}
          {eyeL}
          {eyeR}
          {mouth}

          {/* nose */}
          <path d="M 106 119 Q 110 122 114 119 Q 110 123 106 119 Z" fill={p.cheek} />

          {/* whiskers */}
          <path d="M 64 124 L 50 121 M 64 128 L 50 130" stroke={p.line} strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
          <path d="M 156 124 L 170 121 M 156 128 L 170 130" stroke={p.line} strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />

          {/* hat layer */}
          {hat === 'beanie' && (
            <g>
              <ellipse cx="110" cy="62" rx="48" ry="14" fill={p.cheek} />
              <path d="M 64 60 Q 110 20 156 60 Z" fill={p.cheek} />
              <circle cx="110" cy="22" r="8" fill="#fff" opacity="0.9" />
            </g>
          )}
          {hat === 'crown' && (
            <g>
              <path d="M 72 60 L 80 32 L 95 50 L 110 26 L 125 50 L 140 32 L 148 60 Z"
                fill="#ffd966" stroke={p.line} strokeWidth="2.5" strokeLinejoin="round" />
              <circle cx="110" cy="40" r="3.5" fill="#ff7ea8" />
            </g>
          )}
          {hat === 'cap' && (
            <g>
              <path d="M 60 64 Q 110 36 160 64 L 160 70 L 60 70 Z" fill="#5b8fc7" />
              <ellipse cx="110" cy="68" rx="50" ry="6" fill="#3d6d9e" />
              <path d="M 154 68 Q 184 70 180 86 L 160 80 Z" fill="#3d6d9e" />
            </g>
          )}

          {/* accessory layer */}
          {accessory === 'scarf' && (
            <g>
              <ellipse cx="110" cy="148" rx="50" ry="9" fill="#d05a72" />
              <path d="M 130 152 L 138 184 L 148 178 L 142 150 Z" fill="#b94c64" />
            </g>
          )}
          {accessory === 'bowtie' && (
            <g transform="translate(110 146)">
              <path d="M -16 -6 L -16 6 L -2 0 Z" fill="#5b8fc7" />
              <path d="M 16 -6 L 16 6 L 2 0 Z" fill="#5b8fc7" />
              <rect x="-3" y="-4" width="6" height="8" rx="1.5" fill="#3d6d9e" />
            </g>
          )}
        </g>

        {extra}
      </svg>
    </div>
  );
}

window.CatChar = CatChar;
