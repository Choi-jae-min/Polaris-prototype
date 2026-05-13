// polaris2-chars.jsx — Paper/pencil SVG characters for Polaris MVP.
// 5 mascots: 노바 / 무무 / 포포 / 쪼리 / 치카.
// Drawn on a 200x200 viewBox, head/body centered around (100, 110).

const INK = '#2a2218';
const INK_SOFT = '#574a35';

// Common "pencil wobble" stroke for round bodies
function bodyStroke(theme) {
  return { stroke: theme.ink, strokeWidth: 2.2, strokeLinejoin: 'round', strokeLinecap: 'round' };
}

// Tiny eye renderer with blink option
function Eye({ cx, cy, r = 3.5, theme, blink = false }) {
  return (
    <g>
      {blink
        ? <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke={theme.ink} strokeWidth="2" strokeLinecap="round" />
        : <circle cx={cx} cy={cy} r={r} fill={theme.ink} />}
    </g>
  );
}

// Mouth shape variants
function Mouth({ kind, theme }) {
  switch (kind) {
    case 'dot':       return <circle cx="100" cy="125" r="2" fill={theme.ink} />;
    case 'mu':        return <path d="M93 124 Q100 130 107 124" fill="none" stroke={theme.ink} strokeWidth="2" strokeLinecap="round" />;
    case 'sleep':     return <path d="M91 126 Q100 122 109 126" fill="none" stroke={theme.ink} strokeWidth="2" strokeLinecap="round" />;
    case 'smile':     return <path d="M92 124 Q100 132 108 124" fill="none" stroke={theme.ink} strokeWidth="2" strokeLinecap="round" />;
    case 'open':      return <ellipse cx="100" cy="127" rx="6" ry="4" fill={theme.ink} />;
    case 'tooth':     return (
      <g>
        <path d="M88 124 Q100 134 112 124" fill="none" stroke={theme.ink} strokeWidth="2" strokeLinecap="round" />
        <rect x="98" y="124" width="4" height="5" rx="1" fill="#fff" stroke={theme.ink} strokeWidth="1.2" />
      </g>
    );
    default: return null;
  }
}

// Cheek blush
function Blush({ theme }) {
  return (
    <g opacity="0.5">
      <ellipse cx="78" cy="116" rx="6" ry="3" fill={theme.accent} />
      <ellipse cx="122" cy="116" rx="6" ry="3" fill={theme.accent} />
    </g>
  );
}

// ── 노바 (Nova): Star egg ──
function Nova({ theme, blink = false, status = 'good' }) {
  return (
    <g>
      {/* halo dust */}
      <g opacity="0.5">
        <circle cx="60" cy="60" r="1.5" fill={theme.star} />
        <circle cx="148" cy="50" r="1.2" fill={theme.star} />
        <circle cx="155" cy="98" r="1.4" fill={theme.star} />
      </g>
      {/* egg body */}
      <path d="M100 36 C145 36 158 100 145 142 C135 178 65 178 55 142 C42 100 55 36 100 36 Z"
        fill={theme.starSoft} {...bodyStroke(theme)} />
      {/* star spots */}
      <g fill={theme.star} opacity="0.85">
        <path d="M75 80 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 z" />
        <path d="M125 95 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 z" />
      </g>
      {/* star-eye + normal eye */}
      <g>
        <path d="M84 110 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 z" fill={theme.ink} />
        <Eye cx={117} cy={112} r={3.5} theme={theme} blink={blink} />
      </g>
      <Blush theme={theme} />
      <Mouth kind={status === 'bad' ? 'dot' : 'sleep'} theme={theme} />
    </g>
  );
}

// ── 무무 (Mumu): Star tree ──
function Mumu({ theme, blink = false, status = 'good' }) {
  return (
    <g>
      {/* trunk */}
      <rect x="92" y="140" width="16" height="32" rx="4" fill="#9c7a4e" {...bodyStroke(theme)} />
      {/* leaves cluster */}
      <g>
        <circle cx="75" cy="100" r="32" fill={theme.success} {...bodyStroke(theme)} />
        <circle cx="125" cy="100" r="32" fill={theme.success} {...bodyStroke(theme)} />
        <circle cx="100" cy="74"  r="36" fill={theme.success} {...bodyStroke(theme)} />
      </g>
      {/* small inner highlights */}
      <g fill={theme.successSoft} opacity="0.6">
        <ellipse cx="92" cy="62" rx="10" ry="6" />
        <ellipse cx="115" cy="92" rx="8" ry="5" />
      </g>
      {/* face on lower-center leaf */}
      <Eye cx={88} cy={104} r={3} theme={theme} blink={blink} />
      <Eye cx={112} cy={104} r={3} theme={theme} blink={blink} />
      <Mouth kind="mu" theme={theme} />
      {/* tiny "무" speech */}
      <text x="138" y="60" fontSize="14" fill={theme.ink} fontFamily="'Gowun Dodum', sans-serif" opacity="0.6">무</text>
    </g>
  );
}

// ── 포포 (Popo): Blanket whale ──
function Popo({ theme, blink = false, status = 'good' }) {
  return (
    <g>
      {/* blanket-y body */}
      <path d="M40 110 Q40 70 100 70 Q160 70 160 110 Q170 140 100 156 Q30 140 40 110 Z"
        fill={theme.secondarySoft} {...bodyStroke(theme)} />
      {/* tail */}
      <path d="M158 100 L180 86 L180 124 Z" fill={theme.secondarySoft} {...bodyStroke(theme)} />
      {/* blanket stitches */}
      <path d="M55 130 Q100 150 145 130" fill="none" stroke={theme.ink} strokeWidth="1.2" strokeDasharray="2 4" opacity="0.5" />
      {/* sleepy eyes */}
      <path d="M75 108 Q82 104 89 108" fill="none" stroke={theme.ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M111 108 Q118 104 125 108" fill="none" stroke={theme.ink} strokeWidth="2" strokeLinecap="round" />
      {/* blowhole zzz */}
      <text x="86" y="60" fontSize="14" fill={theme.ink} fontFamily="'Gowun Dodum', sans-serif" opacity="0.6">z z</text>
      <Blush theme={theme} />
      <Mouth kind="sleep" theme={theme} />
    </g>
  );
}

// ── 쪼리 (Jjori): Tiny star mouse with backpack ──
function Jjori({ theme, blink = false, status = 'good' }) {
  return (
    <g>
      {/* big round ears */}
      <circle cx="68" cy="64" r="22" fill={theme.accentSoft} {...bodyStroke(theme)} />
      <circle cx="132" cy="64" r="22" fill={theme.accentSoft} {...bodyStroke(theme)} />
      <circle cx="68" cy="64" r="11" fill={theme.accent} opacity="0.5" />
      <circle cx="132" cy="64" r="11" fill={theme.accent} opacity="0.5" />
      {/* body */}
      <circle cx="100" cy="116" r="48" fill={theme.fur && theme.fur.main || '#dcd2c2'} {...bodyStroke(theme)} />
      {/* backpack strap */}
      <path d="M70 100 Q100 90 130 100" fill="none" stroke={theme.ink} strokeWidth="1.8" />
      <rect x="142" y="106" width="14" height="16" rx="3" fill={theme.accent} {...bodyStroke(theme)} />
      {/* nervous eyes */}
      <Eye cx={84} cy={110} r={4} theme={theme} blink={blink} />
      <Eye cx={116} cy={110} r={4} theme={theme} blink={blink} />
      {/* whiskers */}
      <g stroke={theme.ink} strokeWidth="1.2">
        <line x1="60" y1="124" x2="82" y2="126" />
        <line x1="60" y1="130" x2="82" y2="130" />
        <line x1="140" y1="124" x2="118" y2="126" />
        <line x1="140" y1="130" x2="118" y2="130" />
      </g>
      <circle cx="100" cy="122" r="2.2" fill={theme.ink} />
      <Mouth kind={status === 'bad' ? 'dot' : 'smile'} theme={theme} />
      <Blush theme={theme} />
    </g>
  );
}

// ── 치카 (Chika): Tiny tooth fairy ──
function Chika({ theme, blink = false, status = 'good' }) {
  return (
    <g>
      {/* wings */}
      <g opacity="0.7">
        <path d="M58 88 Q24 70 38 116 Q56 124 70 110 Z" fill={theme.secondarySoft} {...bodyStroke(theme)} />
        <path d="M142 88 Q176 70 162 116 Q144 124 130 110 Z" fill={theme.secondarySoft} {...bodyStroke(theme)} />
      </g>
      {/* body — small egg */}
      <ellipse cx="100" cy="112" rx="36" ry="42" fill="#fff" {...bodyStroke(theme)} />
      {/* toothbrush wand */}
      <g transform="rotate(20 142 130)">
        <rect x="140" y="108" width="6" height="28" rx="2" fill={theme.accent} {...bodyStroke(theme)} />
        <rect x="136" y="100" width="14" height="10" rx="2" fill="#fff" {...bodyStroke(theme)} />
        <line x1="138" y1="100" x2="138" y2="96" stroke={theme.ink} strokeWidth="1.2" />
        <line x1="142" y1="100" x2="142" y2="96" stroke={theme.ink} strokeWidth="1.2" />
        <line x1="146" y1="100" x2="146" y2="96" stroke={theme.ink} strokeWidth="1.2" />
      </g>
      {/* tiny crown */}
      <path d="M88 78 L94 70 L100 78 L106 70 L112 78 Z" fill={theme.star} {...bodyStroke(theme)} />
      {/* face */}
      <Eye cx={90} cy={108} r={3} theme={theme} blink={blink} />
      <Eye cx={110} cy={108} r={3} theme={theme} blink={blink} />
      <Mouth kind="tooth" theme={theme} />
      <Blush theme={theme} />
    </g>
  );
}

// Generic accessory layers on top
function Accessory({ id, theme }) {
  if (!id) return null;
  switch (id) {
    case 'i_ribbon':
      return (
        <g>
          <path d="M88 56 L100 70 L112 56 L108 50 L100 56 L92 50 Z"
            fill={theme.accent} stroke={theme.ink} strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="100" cy="63" r="3" fill="#fff" stroke={theme.ink} strokeWidth="1.2" />
        </g>
      );
    case 'i_crown':
      return (
        <g>
          <path d="M76 70 L84 50 L94 66 L100 46 L106 66 L116 50 L124 70 Z"
            fill={theme.star} stroke={theme.ink} strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      );
    case 'i_scarf':
      return (
        <g>
          <path d="M68 148 Q100 162 132 148 L130 168 Q100 178 70 168 Z"
            fill={theme.secondary} stroke={theme.ink} strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      );
    default:
      return null;
  }
}

// Background backdrops (for character scene)
function Backdrop({ id, theme }) {
  if (!id) return null;
  switch (id) {
    case 'i_bg_window':
      return (
        <g opacity="0.6">
          <rect x="20" y="22" width="160" height="120" rx="6" fill={theme.secondarySoft} />
          <line x1="100" y1="22" x2="100" y2="142" stroke={theme.ink} strokeWidth="1.4" />
          <line x1="20" y1="82" x2="180" y2="82" stroke={theme.ink} strokeWidth="1.4" />
        </g>
      );
    case 'i_bg_field':
      return (
        <g opacity="0.6">
          <path d="M0 150 Q60 130 100 142 Q140 154 200 138 L200 200 L0 200 Z" fill={theme.successSoft} />
        </g>
      );
    case 'i_bg_night':
      return (
        <g opacity="0.7">
          <rect x="0" y="0" width="200" height="200" fill={theme.secondarySoft} />
          <g fill={theme.star}>
            <circle cx="40" cy="40" r="1.5" />
            <circle cx="160" cy="50" r="1.2" />
            <circle cx="80" cy="20" r="1.2" />
            <circle cx="180" cy="100" r="1.5" />
            <circle cx="22" cy="120" r="1.2" />
          </g>
        </g>
      );
    default:
      return null;
  }
}

const CHAR_RENDER = { nova: Nova, mumu: Mumu, popo: Popo, jjori: Jjori, chika: Chika };

// CharacterStage — composes backdrop + character + accessory with optional float/blink animation
function CharacterStage({ charId, theme, size = 200, bg, acc, blink = false, status = 'good', float = true }) {
  const Render = CHAR_RENDER[charId] || Nova;
  const anim = float ? 'p2-float 3.6s ease-in-out infinite' : 'none';
  return (
    <div style={{ width: size, height: size, position: 'relative' }}>
      <svg viewBox="0 0 200 200" width={size} height={size} style={{ display: 'block' }}>
        {bg && <Backdrop id={bg} theme={theme} />}
        <g style={{ animation: anim, transformOrigin: '100px 110px' }}>
          <Render theme={theme} blink={blink} status={status} />
          {acc && <Accessory id={acc} theme={theme} />}
        </g>
      </svg>
    </div>
  );
}

// Small icon for status bar (water drop, zzz, soap, bubble, heart)
function StatusIcon({ kind, theme, level = 'good' }) {
  const color = level === 'bad' ? theme.accent : level === 'normal' ? theme.muted : theme.success;
  const stroke = { stroke: theme.ink, strokeWidth: 1.4, fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round' };
  const path = (() => {
    switch (kind) {
      case 'hunger':  return <path d="M12 4 L20 14 Q12 22 4 14 Z" fill={color} {...stroke} />;
      case 'sleep':   return <text x="2" y="20" fontFamily="'Gowun Dodum', sans-serif" fontSize="14" fill={color}>z z</text>;
      case 'dirty':   return <g><circle cx="12" cy="14" r="6" fill={color} {...stroke} /><circle cx="18" cy="8" r="3" fill={color} {...stroke} /></g>;
      case 'bored':   return <g><circle cx="12" cy="12" r="7" fill={color} {...stroke} /><line x1="12" y1="6" x2="12" y2="2" {...stroke} stroke={theme.ink} /></g>;
      case 'love':    return <path d="M12 20 Q4 14 6 8 Q10 4 12 10 Q14 4 18 8 Q20 14 12 20 Z" fill={color} {...stroke} />;
    }
    return null;
  })();
  return <svg viewBox="0 0 24 24" width="22" height="22" style={{ display: 'block' }}>{path}</svg>;
}

// Mission category icon
function MissionIcon({ kind, theme, size = 28 }) {
  const s = { stroke: theme.ink, strokeWidth: 1.6, fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round' };
  const fill = theme.starSoft;
  let inner = null;
  switch (kind) {
    case 'water':   inner = <path d="M14 4 Q22 12 22 18 Q22 24 14 24 Q6 24 6 18 Q6 12 14 4 Z" fill={fill} {...s} />; break;
    case 'brush':   inner = <g><rect x="10" y="4" width="8" height="14" rx="2" fill={fill} {...s} /><rect x="11" y="2" width="6" height="3" fill={theme.accent} {...s} /></g>; break;
    case 'window':  inner = <g><rect x="4" y="4" width="20" height="20" rx="2" fill={fill} {...s} /><line x1="14" y1="4" x2="14" y2="24" {...s} /><line x1="4" y1="14" x2="24" y2="14" {...s} /></g>; break;
    case 'desk':    inner = <g><rect x="4" y="14" width="20" height="3" {...s} fill={fill} /><line x1="6" y1="17" x2="6" y2="24" {...s} /><line x1="22" y1="17" x2="22" y2="24" {...s} /></g>; break;
    case 'stretch': inner = <g><circle cx="14" cy="6" r="3" fill={fill} {...s} /><path d="M14 9 L14 18 M14 12 L8 14 M14 12 L20 14 M14 18 L10 24 M14 18 L18 24" {...s} /></g>; break;
    case 'wash':    inner = <g><circle cx="14" cy="14" r="8" fill={fill} {...s} /><path d="M10 14 Q14 18 18 14" {...s} /></g>; break;
    case 'door':    inner = <g><rect x="8" y="4" width="12" height="20" rx="2" fill={fill} {...s} /><circle cx="17" cy="14" r="1" fill={theme.ink} /></g>; break;
    case 'sky':     inner = <g><path d="M4 18 Q10 10 14 16 Q18 8 24 16 L24 22 L4 22 Z" fill={fill} {...s} /><circle cx="18" cy="8" r="3" fill={theme.star} {...s} /></g>; break;
    case 'pen':     inner = <g><path d="M6 22 L20 8 L24 12 L10 26 Z" fill={fill} {...s} /><line x1="6" y1="22" x2="9" y2="25" {...s} /></g>; break;
    case 'rest':    inner = <g><path d="M6 22 Q4 14 10 12 Q12 4 18 8 Q26 8 24 18 Q24 24 6 22 Z" fill={fill} {...s} /></g>; break;
    case 'heart':   inner = <path d="M14 24 Q4 16 6 10 Q10 4 14 12 Q18 4 22 10 Q24 16 14 24 Z" fill={theme.accent} {...s} />; break;
  }
  return <svg viewBox="0 0 28 28" width={size} height={size} style={{ display: 'block' }}>{inner}</svg>;
}

window.P2_UI = { CharacterStage, StatusIcon, MissionIcon, Accessory, Backdrop };
