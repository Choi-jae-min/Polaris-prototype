// nova-character.jsx — The Nova star creature SVG, across growth stages,
// with slot-based accessories (HEAD, FACE, BODY, EFFECT).

function ShardIcon({ size = 14, color = '#f4c870', line = '#241b3d' }) {
  // 4-pointed sparkle star
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      <path d="M16 2 L19 13 L30 16 L19 19 L16 30 L13 19 L2 16 L13 13 Z"
        fill={color} stroke={line} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function Glyph({ char, size = 14, color }) {
  return <span style={{ fontFamily: 'Times, serif', fontSize: size, color, lineHeight: 1 }}>{char}</span>;
}

// Nova as cute "star-cloud" creature.  Stage controls form, accessories add slot items.
function NovaCreature({
  stage = 'HATCHLING',
  size = 200,
  accessories = {},  // { HEAD, FACE, BODY, BACKGROUND, EFFECT }
  bgColor = null,
  theme,
  reaction = null,   // 'blink', 'happy', 'sad'
}) {
  const t = theme || window.NOVA.THEMES.midnight;
  const id = React.useId();
  const w = size;
  const h = size;

  // Background panel
  const bgFill = bgColor || 'transparent';

  // Eye state
  const blink = reaction === 'blink' || reaction === 'happy';

  // ── EGG stage ─────────────────────────────────
  if (stage === 'EGG') {
    return (
      <svg viewBox="0 0 200 200" width={w} height={h}>
        {bgFill !== 'transparent' && <rect x="0" y="0" width="200" height="200" fill={bgFill} />}
        {/* stars in bg */}
        <g opacity="0.7">
          <circle cx="30"  cy="35" r="1.6" fill={t.star} />
          <circle cx="170" cy="50" r="1.2" fill={t.ink} />
          <circle cx="160" cy="160" r="1.6" fill={t.star} />
          <circle cx="40"  cy="170" r="1.2" fill={t.ink} />
        </g>
        {/* glow */}
        <ellipse cx="100" cy="115" rx="62" ry="48" fill={t.nova} opacity="0.18" />
        {/* egg body */}
        <path d="M100 30 C 60 30, 40 90, 50 135 C 60 175, 140 175, 150 135 C 160 90, 140 30, 100 30 Z"
          fill={t.nova} stroke={t.ink} strokeWidth="2.5" strokeLinejoin="round" />
        {/* cracks */}
        <path d="M76 70 L80 78 L74 86 L80 96" fill="none" stroke={t.ink} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M120 88 L114 95 L122 102" fill="none" stroke={t.ink} strokeWidth="1.6" strokeLinecap="round" />
        {/* speckles */}
        <circle cx="85"  cy="58" r="2.4" fill={t.novaCore} />
        <circle cx="118" cy="62" r="2"   fill={t.novaCore} />
        <circle cx="78"  cy="110" r="2.4" fill={t.novaCore} />
        <circle cx="125" cy="120" r="2"   fill={t.novaCore} />
        <circle cx="100" cy="135" r="2.6" fill={t.novaCore} />
      </svg>
    );
  }

  // ── HATCHLING / LITTLE_STAR / COMPANION ─────────
  // Body is a soft "cloud-blob" star.  COMPANION has visible star arms.
  const isCompanion = stage === 'COMPANION';
  const isStar = stage === 'LITTLE_STAR' || isCompanion;

  return (
    <svg viewBox="0 0 200 220" width={w} height={size * 220 / 200}>
      {bgFill !== 'transparent' && <rect x="0" y="0" width="200" height="220" fill={bgFill} />}

      {/* Background — EFFECT or star scatter */}
      {accessories.EFFECT === 'i_fx_orbit' && (
        <g>
          <ellipse cx="100" cy="120" rx="92" ry="30" fill="none" stroke={t.success} strokeWidth="1.4" strokeDasharray="3 4" opacity="0.65" />
          <circle cx="14"  cy="120" r="4" fill={t.success} stroke={t.ink} strokeWidth="1.2" />
        </g>
      )}

      {/* faint stars */}
      <g opacity="0.85">
        <circle cx="22"  cy="30" r="1.6" fill={t.star} />
        <circle cx="178" cy="42" r="1.4" fill={t.ink} />
        <circle cx="180" cy="170" r="1.6" fill={t.star} />
        <circle cx="20"  cy="180" r="1.2" fill={t.ink} />
        <path d="M40 60 L43 67 L50 70 L43 73 L40 80 L37 73 L30 70 L37 67 Z" fill={t.star} opacity="0.5" />
        <path d="M168 110 L170 116 L176 118 L170 120 L168 126 L166 120 L160 118 L166 116 Z" fill={t.star} opacity="0.5" />
      </g>

      {/* aura glow */}
      <radialGradient id={`${id}-aura`} cx="50%" cy="55%" r="55%">
        <stop offset="0%" stopColor={t.novaCore} stopOpacity="0.55" />
        <stop offset="55%" stopColor={t.nova} stopOpacity="0.22" />
        <stop offset="100%" stopColor={t.nova} stopOpacity="0" />
      </radialGradient>
      <ellipse cx="100" cy="125" rx="78" ry="68" fill={`url(#${id}-aura)`} />

      {/* Shine FX effect */}
      {accessories.EFFECT === 'i_fx_shine' && (
        <g>
          {[
            [40, 60], [160, 50], [55, 170], [155, 175], [30, 120], [172, 130]
          ].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y} L${x + 2} ${y + 6} L${x + 8} ${y + 8} L${x + 2} ${y + 10} L${x} ${y + 16} L${x - 2} ${y + 10} L${x - 8} ${y + 8} L${x - 2} ${y + 6} Z`}
              fill={t.star} opacity="0.8" />
          ))}
        </g>
      )}

      {/* BODY accessory drawn behind */}
      {accessories.BODY === 'i_blanket' && (
        <path d="M55 145 Q 100 175, 145 145 Q 145 195, 100 195 Q 55 195, 55 145 Z"
          fill={t.sky} stroke={t.ink} strokeWidth="2" strokeLinejoin="round" />
      )}

      {/* Star body */}
      {isStar ? (
        // Classic 5-point star outline
        <path d="M100 35 L118 88 L174 92 L130 124 L146 178 L100 148 L54 178 L70 124 L26 92 L82 88 Z"
          fill={t.nova} stroke={t.ink} strokeWidth="2.5" strokeLinejoin="round" />
      ) : (
        // Soft blob (HATCHLING)
        <path d="M100 50 C 60 50, 36 80, 38 115 C 40 155, 70 175, 100 175 C 130 175, 160 155, 162 115 C 164 80, 140 50, 100 50 Z"
          fill={t.nova} stroke={t.ink} strokeWidth="2.5" />
      )}

      {/* cheeks */}
      <ellipse cx="74" cy="125" rx="9" ry="5" fill={t.cheek} opacity="0.85" />
      <ellipse cx="126" cy="125" rx="9" ry="5" fill={t.cheek} opacity="0.85" />

      {/* eyes */}
      {accessories.FACE === 'i_sleepy' ? (
        <g stroke={t.ink} strokeWidth="2.4" strokeLinecap="round" fill="none">
          <path d="M76 110 Q 84 117, 92 110" />
          <path d="M108 110 Q 116 117, 124 110" />
        </g>
      ) : accessories.FACE === 'i_sparkle' ? (
        <g>
          <circle cx="84" cy="112" r="6" fill={t.ink} />
          <circle cx="116" cy="112" r="6" fill={t.ink} />
          <path d="M82 102 L84 107 L89 109 L84 111 L82 116 L80 111 L75 109 L80 107 Z" fill={t.star} />
          <path d="M114 102 L116 107 L121 109 L116 111 L114 116 L112 111 L107 109 L112 107 Z" fill={t.star} />
        </g>
      ) : (
        <g fill={t.ink}>
          {blink ? (
            <>
              <path d="M78 112 Q 84 117, 90 112" stroke={t.ink} strokeWidth="2.4" fill="none" strokeLinecap="round" />
              <path d="M110 112 Q 116 117, 122 112" stroke={t.ink} strokeWidth="2.4" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="84" cy="112" rx="4.5" ry="6" />
              <ellipse cx="116" cy="112" rx="4.5" ry="6" />
              <circle cx="86" cy="110" r="1.5" fill={t.nova} />
              <circle cx="118" cy="110" r="1.5" fill={t.nova} />
            </>
          )}
        </g>
      )}

      {/* mouth */}
      {reaction === 'happy' ? (
        <path d="M88 138 Q 100 150, 112 138" fill="none" stroke={t.ink} strokeWidth="2.3" strokeLinecap="round" />
      ) : reaction === 'sad' ? (
        <path d="M88 144 Q 100 134, 112 144" fill="none" stroke={t.ink} strokeWidth="2.3" strokeLinecap="round" />
      ) : (
        <path d="M93 137 Q 100 144, 107 137" fill="none" stroke={t.ink} strokeWidth="2.3" strokeLinecap="round" />
      )}

      {/* HEAD accessories */}
      {accessories.HEAD === 'i_star_hat' && (
        <g>
          {/* 4-point star perched on top */}
          <path d="M100 28 L106 50 L128 56 L106 62 L100 84 L94 62 L72 56 L94 50 Z"
            fill={t.star} stroke={t.ink} strokeWidth="2" strokeLinejoin="round" />
        </g>
      )}
      {accessories.HEAD === 'i_dream_cap' && (
        <g>
          <path d="M68 70 Q 70 38, 100 32 Q 130 38, 132 70 Z"
            fill={t.sky} stroke={t.ink} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="100" cy="30" r="6" fill={t.nova} stroke={t.ink} strokeWidth="2" />
          <circle cx="100" cy="60" r="5" fill="#fff" opacity="0.85" />
        </g>
      )}

      {/* BODY accessory — scarf overlays */}
      {accessories.BODY === 'i_scarf' && (
        <g>
          <path d="M60 145 Q 100 165, 140 145 L 142 158 Q 100 178, 58 158 Z"
            fill={t.accent} stroke={t.ink} strokeWidth="2" strokeLinejoin="round" />
          <path d="M138 156 L 156 188 L 142 188 L 134 162 Z"
            fill={t.accent} stroke={t.ink} strokeWidth="2" strokeLinejoin="round" />
        </g>
      )}

      {/* COMPANION extra — small constellation around */}
      {isCompanion && (
        <g stroke={t.star} strokeWidth="1.4" strokeDasharray="2 3" opacity="0.7" fill="none">
          <path d="M20 60 L50 80" />
          <path d="M180 80 L150 100" />
          <circle cx="20" cy="60" r="2.6" fill={t.star} />
          <circle cx="180" cy="80" r="2.6" fill={t.star} />
        </g>
      )}
    </svg>
  );
}

// Background scene wrapper — when BACKGROUND slot equipped, draw a scene under Nova
function NovaStage({ stage, accessories, theme, reaction, onTap, size = 200, dim = false }) {
  const bg = accessories.BACKGROUND;
  let bgFill = 'transparent';
  let bgGradient = null;
  if (bg === 'i_bg_dawn') bgFill = '#e2c9a8';
  if (bg === 'i_bg_field') bgGradient = 'linear-gradient(180deg, #1d2860 0%, #3d57b8 65%, #6a8ed1 100%)';
  if (bg === 'i_bg_neb')   bgGradient = 'linear-gradient(180deg, #2a1c4a 0%, #7d4b9c 60%, #c47fb8 100%)';

  return (
    <button onClick={onTap} aria-label="토닥토닥" style={{
      appearance: 'none', font: 'inherit', cursor: onTap ? 'pointer' : 'default',
      background: bgGradient || bgFill || 'transparent',
      border: 'none', padding: 0, position: 'relative',
      borderRadius: 16, overflow: 'hidden',
      width: size, height: size * 1.1,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {/* sparkle particles in background */}
      {bg && (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {[[20,30],[80,15],[150,40],[35,75],[170,80],[60,90]].map(([x,y], i) => (
            <span key={i} style={{
              position: 'absolute', left: `${x}%`, top: `${y}%`,
              width: 4, height: 4, borderRadius: 2,
              background: 'rgba(255,255,255,0.85)',
              boxShadow: '0 0 6px rgba(255,255,255,0.9)',
              animation: `nova-twinkle 2.4s ${i * 0.3}s infinite ease-in-out`,
            }} />
          ))}
        </div>
      )}
      <div style={{
        animation: reaction === 'happy' ? 'nova-wiggle 0.6s ease' :
                   reaction === 'blink' ? 'nova-pop 0.35s ease' :
                   reaction === 'sad' ? 'nova-shake 0.4s ease' :
                   undefined,
        opacity: dim ? 0.5 : 1,
      }}>
        <NovaCreature stage={stage} accessories={accessories} theme={theme} reaction={reaction} size={size} />
      </div>
    </button>
  );
}

window.NOVA_VISUAL = { NovaCreature, NovaStage, ShardIcon, Glyph };
