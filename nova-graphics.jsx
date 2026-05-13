(function(){
// nova-visual.jsx — Nova creature SVG + stage wrapper + shard icon
const { useState: useNV, useEffect: useNVE } = React;

// ─── Tiny shard icon used everywhere ─────────
function ShardIcon({ size = 14, color = '#F5C66E', line = '#1a1a1a' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z"
        fill={color} stroke={line} strokeWidth={1.2} strokeLinejoin="round" />
    </svg>
  );
}

// ─── The Nova creature itself (SVG, by stage) ─────────
// stage ids: EGG, HATCHLING, FLEDGLING, COMET, NEBULA, NOVA
function NovaCreature({ stage = 'HATCHLING', accessories = {}, theme, size = 160, reaction = 'idle' }) {
  // Reaction influences eye shape + tilt
  const blink = reaction === 'blink';
  const happy = reaction === 'happy';

  // Color palette pulled from theme
  const body = theme?.nova || '#dcd1ff';
  const bodyDk = theme?.novaDk || '#a99cff';
  const cheek = '#ff9eb7';
  const eye = theme?.bgDeep || '#181a26';
  const sparkle = theme?.star || '#F5C66E';

  // Choose silhouette per stage
  let shape;
  if (stage === 'EGG') {
    shape = (
      <g>
        <ellipse cx="100" cy="115" rx="62" ry="78" fill={body} stroke={bodyDk} strokeWidth="3" />
        {/* speckles */}
        <circle cx="78"  cy="90"  r="4" fill={sparkle} opacity="0.7" />
        <circle cx="120" cy="120" r="3" fill={sparkle} opacity="0.7" />
        <circle cx="90"  cy="140" r="3" fill={sparkle} opacity="0.7" />
        <circle cx="115" cy="80"  r="2.5" fill={sparkle} opacity="0.7" />
        {/* shimmer */}
        <path d="M70 80 Q90 60 110 80" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      </g>
    );
  } else if (stage === 'HATCHLING') {
    // Small round creature with a tiny tuft + half-shell base
    shape = (
      <g style={{ transformOrigin: '100px 110px', animation: 'nova-float 2.6s ease-in-out infinite' }}>
        {/* shell halves remnant */}
        <path d="M50 150 Q70 175 100 178 Q130 175 150 150 Q140 165 100 167 Q60 165 50 150 Z"
          fill="#f5f1e6" stroke={bodyDk} strokeWidth="2" />
        {/* body */}
        <ellipse cx="100" cy="115" rx="48" ry="44" fill={body} stroke={bodyDk} strokeWidth="3" />
        {/* belly */}
        <ellipse cx="100" cy="128" rx="26" ry="18" fill="#fff" opacity="0.55" />
        {/* eyes */}
        <ellipse cx="84" cy={blink ? 113 : 108} rx="5" ry={blink ? 0.8 : 7} fill={eye} />
        <ellipse cx="116" cy={blink ? 113 : 108} rx="5" ry={blink ? 0.8 : 7} fill={eye} />
        {!blink && <circle cx="86" cy="106" r="1.6" fill="#fff" />}
        {!blink && <circle cx="118" cy="106" r="1.6" fill="#fff" />}
        {/* mouth */}
        {happy
          ? <path d="M93 122 Q100 130 107 122" fill="none" stroke={eye} strokeWidth="2.5" strokeLinecap="round" />
          : <path d="M96 124 Q100 127 104 124" fill="none" stroke={eye} strokeWidth="2.5" strokeLinecap="round" />}
        {/* cheeks */}
        <circle cx="76" cy="120" r="4" fill={cheek} opacity="0.7" />
        <circle cx="124" cy="120" r="4" fill={cheek} opacity="0.7" />
        {/* tuft */}
        <path d="M100 70 L96 58 L100 64 L104 56 L100 70 Z" fill={sparkle} stroke={bodyDk} strokeWidth="1.5" strokeLinejoin="round" />
      </g>
    );
  } else if (stage === 'FLEDGLING') {
    // Slightly taller, gains tiny ears + arms
    shape = (
      <g style={{ transformOrigin: '100px 110px', animation: 'nova-float 2.8s ease-in-out infinite' }}>
        {/* ears */}
        <path d="M64 72 L60 50 L78 62 Z" fill={body} stroke={bodyDk} strokeWidth="2" strokeLinejoin="round" />
        <path d="M136 72 L140 50 L122 62 Z" fill={body} stroke={bodyDk} strokeWidth="2" strokeLinejoin="round" />
        {/* body */}
        <ellipse cx="100" cy="115" rx="50" ry="52" fill={body} stroke={bodyDk} strokeWidth="3" />
        <ellipse cx="100" cy="130" rx="28" ry="22" fill="#fff" opacity="0.55" />
        {/* arms */}
        <ellipse cx="56" cy="125" rx="9" ry="14" fill={body} stroke={bodyDk} strokeWidth="2" transform="rotate(-20 56 125)" />
        <ellipse cx="144" cy="125" rx="9" ry="14" fill={body} stroke={bodyDk} strokeWidth="2" transform="rotate(20 144 125)" />
        {/* eyes */}
        <ellipse cx="84" cy={blink ? 110 : 105} rx="5.5" ry={blink ? 0.8 : 7.5} fill={eye} />
        <ellipse cx="116" cy={blink ? 110 : 105} rx="5.5" ry={blink ? 0.8 : 7.5} fill={eye} />
        {!blink && <circle cx="86" cy="103" r="1.7" fill="#fff" />}
        {!blink && <circle cx="118" cy="103" r="1.7" fill="#fff" />}
        {happy
          ? <path d="M91 122 Q100 132 109 122" fill="none" stroke={eye} strokeWidth="2.5" strokeLinecap="round" />
          : <path d="M95 124 Q100 127 105 124" fill="none" stroke={eye} strokeWidth="2.5" strokeLinecap="round" />}
        <circle cx="74" cy="120" r="4.5" fill={cheek} opacity="0.7" />
        <circle cx="126" cy="120" r="4.5" fill={cheek} opacity="0.7" />
        {/* small star above */}
        <text x="100" y="48" textAnchor="middle" fontSize="14" fill={sparkle}>✦</text>
      </g>
    );
  } else if (stage === 'COMET') {
    // Trailing tail behind
    shape = (
      <g style={{ transformOrigin: '100px 110px', animation: 'nova-float 3s ease-in-out infinite' }}>
        {/* tail */}
        <path d="M50 130 Q20 150 10 175 Q40 160 70 145 Z"
          fill={sparkle} opacity="0.55" stroke={bodyDk} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M55 135 Q30 155 22 175 Q45 162 72 150 Z"
          fill={body} opacity="0.4" />
        {/* body */}
        <ellipse cx="105" cy="115" rx="52" ry="50" fill={body} stroke={bodyDk} strokeWidth="3" />
        <ellipse cx="105" cy="130" rx="28" ry="20" fill="#fff" opacity="0.55" />
        {/* eyes */}
        <ellipse cx="92"  cy={blink ? 110 : 105} rx="5.5" ry={blink ? 0.8 : 7.5} fill={eye} />
        <ellipse cx="122" cy={blink ? 110 : 105} rx="5.5" ry={blink ? 0.8 : 7.5} fill={eye} />
        {!blink && <circle cx="94"  cy="103" r="1.7" fill="#fff" />}
        {!blink && <circle cx="124" cy="103" r="1.7" fill="#fff" />}
        {happy
          ? <path d="M97 122 Q106 132 115 122" fill="none" stroke={eye} strokeWidth="2.5" strokeLinecap="round" />
          : <path d="M101 124 Q106 127 111 124" fill="none" stroke={eye} strokeWidth="2.5" strokeLinecap="round" />}
        <circle cx="82"  cy="120" r="4.5" fill={cheek} opacity="0.7" />
        <circle cx="132" cy="120" r="4.5" fill={cheek} opacity="0.7" />
        {/* twin stars */}
        <text x="80"  y="60" textAnchor="middle" fontSize="13" fill={sparkle}>✦</text>
        <text x="135" y="48" textAnchor="middle" fontSize="11" fill={sparkle}>✧</text>
      </g>
    );
  } else if (stage === 'NEBULA') {
    // Cloud aura around body
    shape = (
      <g style={{ transformOrigin: '100px 110px', animation: 'nova-float 3.2s ease-in-out infinite' }}>
        {/* aura cloud */}
        <ellipse cx="100" cy="115" rx="80" ry="60" fill={body} opacity="0.25" />
        <ellipse cx="70"  cy="100" rx="22" ry="18" fill={body} opacity="0.35" />
        <ellipse cx="135" cy="100" rx="22" ry="18" fill={body} opacity="0.35" />
        <ellipse cx="100" cy="155" rx="30" ry="14" fill={body} opacity="0.3" />
        {/* body */}
        <ellipse cx="100" cy="115" rx="50" ry="50" fill={body} stroke={bodyDk} strokeWidth="3" />
        <ellipse cx="100" cy="128" rx="28" ry="20" fill="#fff" opacity="0.55" />
        {/* eyes — star-shaped sparkle for higher tier */}
        <ellipse cx="86" cy={blink ? 110 : 105} rx="5.5" ry={blink ? 0.8 : 7.5} fill={eye} />
        <ellipse cx="116" cy={blink ? 110 : 105} rx="5.5" ry={blink ? 0.8 : 7.5} fill={eye} />
        {!blink && <text x="86"  y="108" textAnchor="middle" fontSize="6" fill="#fff">✦</text>}
        {!blink && <text x="116" y="108" textAnchor="middle" fontSize="6" fill="#fff">✦</text>}
        {happy
          ? <path d="M91 122 Q100 134 109 122" fill="none" stroke={eye} strokeWidth="2.5" strokeLinecap="round" />
          : <path d="M95 124 Q100 128 105 124" fill="none" stroke={eye} strokeWidth="2.5" strokeLinecap="round" />}
        <circle cx="76"  cy="120" r="5" fill={cheek} opacity="0.7" />
        <circle cx="124" cy="120" r="5" fill={cheek} opacity="0.7" />
        {/* orbiting stars */}
        <text x="50"  y="80"  textAnchor="middle" fontSize="12" fill={sparkle}>✦</text>
        <text x="150" y="80"  textAnchor="middle" fontSize="10" fill={sparkle}>✧</text>
        <text x="100" y="50"  textAnchor="middle" fontSize="14" fill={sparkle}>✦</text>
      </g>
    );
  } else { // NOVA
    // Crown of stars, golden halo
    shape = (
      <g style={{ transformOrigin: '100px 110px', animation: 'nova-float 3.4s ease-in-out infinite' }}>
        {/* halo */}
        <circle cx="100" cy="115" r="78" fill="none" stroke={sparkle} strokeWidth="2" opacity="0.5" strokeDasharray="3 5" />
        <ellipse cx="100" cy="115" rx="68" ry="60" fill={sparkle} opacity="0.15" />
        {/* body */}
        <ellipse cx="100" cy="120" rx="52" ry="52" fill={body} stroke={bodyDk} strokeWidth="3" />
        <ellipse cx="100" cy="133" rx="30" ry="22" fill="#fff" opacity="0.6" />
        {/* eyes */}
        <ellipse cx="85"  cy={blink ? 115 : 110} rx="6" ry={blink ? 0.8 : 8} fill={eye} />
        <ellipse cx="115" cy={blink ? 115 : 110} rx="6" ry={blink ? 0.8 : 8} fill={eye} />
        {!blink && <text x="85"  y="113" textAnchor="middle" fontSize="6" fill="#fff">✦</text>}
        {!blink && <text x="115" y="113" textAnchor="middle" fontSize="6" fill="#fff">✦</text>}
        {happy
          ? <path d="M90 127 Q100 140 110 127" fill="none" stroke={eye} strokeWidth="2.5" strokeLinecap="round" />
          : <path d="M95 129 Q100 133 105 129" fill="none" stroke={eye} strokeWidth="2.5" strokeLinecap="round" />}
        <circle cx="74"  cy="124" r="5" fill={cheek} opacity="0.7" />
        <circle cx="126" cy="124" r="5" fill={cheek} opacity="0.7" />
        {/* crown of stars */}
        <text x="70"  y="62" textAnchor="middle" fontSize="14" fill={sparkle}>✦</text>
        <text x="100" y="48" textAnchor="middle" fontSize="18" fill={sparkle}>✦</text>
        <text x="130" y="62" textAnchor="middle" fontSize="14" fill={sparkle}>✦</text>
      </g>
    );
  }

  // ─── Accessories overlay ─────────
  const acc = accessories || {};
  const head = acc.HEAD;
  const face = acc.FACE;
  const bodyAcc = acc.BODY;
  const effect = acc.EFFECT;

  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{ overflow: 'visible' }}>
      {/* effect halo behind */}
      {effect === 'fx_stardust' && Array.from({ length: 8 }).map((_, i) => (
        <text key={i}
          x={100 + Math.cos(i / 8 * Math.PI * 2) * 86}
          y={115 + Math.sin(i / 8 * Math.PI * 2) * 76}
          textAnchor="middle" fontSize="10" fill={sparkle} opacity="0.7">✧</text>
      ))}
      {effect === 'fx_glow' && (
        <circle cx="100" cy="115" r="85" fill={sparkle} opacity="0.18" />
      )}

      {shape}

      {/* HEAD acc */}
      {head === 'h_starcap' && (
        <g>
          <path d="M70 62 Q100 30 130 62 L125 70 Q100 50 75 70 Z" fill={sparkle} stroke={bodyDk} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="100" cy="38" r="6" fill="#fff" stroke={bodyDk} strokeWidth="1.5" />
          <text x="100" y="42" textAnchor="middle" fontSize="9" fill={sparkle}>✦</text>
        </g>
      )}
      {head === 'h_moonhat' && (
        <g>
          <path d="M68 70 Q100 40 132 70 L125 78 Q100 60 75 78 Z" fill="#2a3458" stroke={bodyDk} strokeWidth="2" />
          <path d="M90 50 A14 14 0 1 0 110 50 A10 10 0 1 1 90 50 Z" fill="#f5e6c8" />
        </g>
      )}
      {head === 'h_flower' && (
        <g>
          {[0,1,2,3,4].map(i => (
            <circle key={i}
              cx={100 + Math.cos(i / 5 * Math.PI * 2 - Math.PI / 2) * 11}
              cy={56 + Math.sin(i / 5 * Math.PI * 2 - Math.PI / 2) * 11}
              r="6" fill="#f8b4c8" stroke={bodyDk} strokeWidth="1.2" />
          ))}
          <circle cx="100" cy="56" r="4" fill={sparkle} />
        </g>
      )}

      {/* FACE acc */}
      {face === 'f_glasses' && (
        <g>
          <circle cx="84"  cy="108" r="11" fill="none" stroke={eye} strokeWidth="2.5" />
          <circle cx="116" cy="108" r="11" fill="none" stroke={eye} strokeWidth="2.5" />
          <line x1="95" y1="108" x2="105" y2="108" stroke={eye} strokeWidth="2.5" />
        </g>
      )}
      {face === 'f_freckles' && (
        <g fill={bodyDk} opacity="0.7">
          <circle cx="79" cy="118" r="1.4" /><circle cx="85" cy="122" r="1.2" />
          <circle cx="121" cy="118" r="1.4" /><circle cx="115" cy="122" r="1.2" />
        </g>
      )}

      {/* BODY acc — scarf */}
      {bodyAcc === 'b_scarf' && (
        <g>
          <path d="M60 145 Q100 158 140 145 L142 158 Q100 170 58 158 Z" fill="#d96a5a" stroke={bodyDk} strokeWidth="2" />
          <path d="M134 152 L150 175 L138 178 L128 158 Z" fill="#b54a3d" stroke={bodyDk} strokeWidth="1.5" />
        </g>
      )}
      {bodyAcc === 'b_cape' && (
        <path d="M55 130 Q100 200 145 130 L150 178 Q100 192 50 178 Z"
          fill="#5b3fa6" opacity="0.85" stroke={bodyDk} strokeWidth="2" />
      )}
    </svg>
  );
}

// ─── Stage wrapper — creature + background + onTap ─────────
function NovaStage({ stage, accessories, theme, reaction = 'idle', onTap, size = 200 }) {
  const [tapAnim, setTapAnim] = useNV(false);
  const [blinkPulse, setBlinkPulse] = useNV(false);

  // Idle blink loop
  useNVE(() => {
    if (reaction !== 'idle') return;
    const t = setInterval(() => {
      setBlinkPulse(true);
      setTimeout(() => setBlinkPulse(false), 220);
    }, 4500 + Math.random() * 2000);
    return () => clearInterval(t);
  }, [reaction]);

  function handleTap() {
    setTapAnim(true);
    setTimeout(() => setTapAnim(false), 400);
    onTap && onTap();
  }

  const bg = accessories?.BACKGROUND;
  let bgEl = null;
  if (bg === 'bg_meadow') {
    bgEl = (
      <svg viewBox="0 0 200 120" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <rect width="200" height="120" fill={theme.skySoft} opacity="0.35" />
        <path d="M0 95 Q50 80 100 92 T200 90 L200 120 L0 120 Z" fill={theme.success} opacity="0.45" />
        <circle cx="40" cy="35" r="14" fill={theme.star} opacity="0.4" />
      </svg>
    );
  } else if (bg === 'bg_nightsky') {
    bgEl = (
      <svg viewBox="0 0 200 120" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <rect width="200" height="120" fill={theme.bgDeep} opacity="0.5" />
        {Array.from({ length: 20 }).map((_, i) => (
          <circle key={i} cx={(i * 31) % 200} cy={(i * 17) % 80 + 10} r={(i % 3) * 0.6 + 0.6} fill={theme.star} opacity="0.7" />
        ))}
        <circle cx="155" cy="30" r="16" fill={theme.star} opacity="0.7" />
        <circle cx="148" cy="26" r="14" fill={theme.bgDeep} />
      </svg>
    );
  }

  return (
    <button onClick={handleTap} aria-label="노바와 놀기" style={{
      appearance: 'none', background: 'transparent', border: 'none', cursor: 'pointer',
      padding: 0, position: 'relative',
      width: size, height: size,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      animation: tapAnim ? 'nova-shake 0.4s' : 'none',
    }}>
      {bgEl}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <NovaCreature
          stage={stage}
          accessories={accessories}
          theme={theme}
          size={size * 0.92}
          reaction={blinkPulse ? 'blink' : reaction}
        />
      </div>
      {/* tap ripple */}
      {tapAnim && (
        <span style={{
          position: 'absolute', left: '50%', top: '55%',
          transform: 'translate(-50%, -50%)',
          width: 12, height: 12, borderRadius: '50%',
          border: `2px solid ${theme.star}`,
          animation: 'nova-pop 0.4s ease-out',
        }} />
      )}
    </button>
  );
}

window.NOVA_VISUAL = { ShardIcon, NovaCreature, NovaStage };

})();