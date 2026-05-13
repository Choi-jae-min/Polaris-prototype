// v04-ui.jsx — Common UI primitives for Polaris v0.4 (paper/pencil aesthetic).

const { useState: useStateUI, useMemo: useMemoUI, useEffect: useEffectUI, useRef: useRefUI } = React;

// Pencil-y rough rectangle background using two skewed boxes
function PaperCard({ theme, children, style, onClick, padding = 16, soft = false }) {
  return (
    <div onClick={onClick} style={{
      position: 'relative',
      background: soft ? theme.paper : theme.paperDeep,
      border: `1.5px solid ${theme.line}`,
      borderRadius: 14,
      padding,
      boxShadow: `0 1px 0 ${theme.paperEdge}, 0 4px 10px rgba(0,0,0,0.04)`,
      ...style,
    }}>
      {children}
    </div>
  );
}

// Stat bar (PRD: 좋음/보통/나쁨 with value)
function StatBar({ theme, label, value, kind }) {
  const lv = window.V04.statusLabel(value);
  const ko = window.V04.statusKo(value);
  const fill = lv === 'bad' ? theme.accent : lv === 'normal' ? theme.star : theme.success;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ width: 24, display: 'flex', justifyContent: 'center' }}>
        <V04StatusIcon kind={kind} color={theme.inkSoft} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 3 }}>
          <span style={{ fontSize: 11, color: theme.inkSoft, fontWeight: 700 }}>{label}</span>
          <span style={{ fontSize: 10, color: theme.muted }}>{ko}</span>
        </div>
        <div style={{
          height: 8, background: theme.paper, borderRadius: 4,
          border: `1px solid ${theme.line}`, overflow: 'hidden',
        }}>
          <div style={{
            width: `${Math.max(4, Math.min(100, value))}%`,
            height: '100%', background: fill,
            transition: 'width 320ms ease, background 300ms ease',
          }} />
        </div>
      </div>
    </div>
  );
}

// Star piece pill (top-right of screens)
function StarPill({ theme, value, onClick }) {
  return (
    <button onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: theme.starSoft, color: theme.ink,
      border: `1.5px solid ${theme.line}`, borderRadius: 999,
      padding: '5px 11px 5px 8px', fontSize: 13, fontWeight: 700,
      fontFamily: "'Gowun Dodum', sans-serif", cursor: 'pointer',
    }}>
      <span style={{ fontSize: 14 }}>✦</span>
      <span>{value}</span>
    </button>
  );
}

// Pencil-y button
function PencilButton({ theme, children, onClick, primary = false, danger = false, ghost = false, disabled = false, style }) {
  let bg = theme.paper, ink = theme.ink, border = theme.line;
  if (primary) { bg = theme.accent; ink = '#fff'; border = theme.accent; }
  if (danger)  { bg = theme.paper;  ink = theme.accent; border = theme.accent; }
  if (ghost)   { bg = 'transparent'; ink = theme.inkSoft; border = theme.line; }
  if (disabled) { bg = theme.paperDeep; ink = theme.muted; border = theme.line; }
  return (
    <button disabled={disabled} onClick={onClick} style={{
      background: bg, color: ink,
      border: `1.5px solid ${border}`, borderRadius: 12,
      padding: '10px 16px', fontSize: 14, fontWeight: 700,
      fontFamily: "'Gowun Dodum', sans-serif",
      cursor: disabled ? 'default' : 'pointer',
      letterSpacing: 0.3, transition: 'transform 100ms',
      ...style,
    }} onMouseDown={(e) => !disabled && (e.currentTarget.style.transform = 'translateY(1px)')}
       onMouseUp={(e) => (e.currentTarget.style.transform = '')}
       onMouseLeave={(e) => (e.currentTarget.style.transform = '')}>
      {children}
    </button>
  );
}

// Hand-drawn wobble divider
function PaperDivider({ theme, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '12px 0' }}>
      <div style={{ flex: 1, borderBottom: `1.5px dashed ${theme.line}` }} />
      {label && <span style={{ fontSize: 11, color: theme.muted, fontWeight: 700, letterSpacing: 1 }}>{label}</span>}
      <div style={{ flex: 1, borderBottom: `1.5px dashed ${theme.line}` }} />
    </div>
  );
}

// Top app bar
function TopBar({ theme, title, left, right, sub }) {
  return (
    <div style={{
      padding: '14px 16px 8px',
      display: 'flex', flexDirection: 'column', gap: 2,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{left}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{right}</div>
      </div>
      {title && (
        <div style={{ fontSize: 22, fontWeight: 700, color: theme.ink, lineHeight: 1.15, fontFamily: "'Gaegu', sans-serif" }}>
          {title}
        </div>
      )}
      {sub && <div style={{ fontSize: 12, color: theme.muted }}>{sub}</div>}
    </div>
  );
}

// Bottom nav (5 tabs)
function BottomNav({ theme, screen, go, unread = 0 }) {
  const tabs = [
    { id: 'home',    label: '홈',     icon: '✦' },
    { id: 'mission', label: '미션',   icon: '✎' },
    { id: 'shop',    label: '상점',   icon: '◇' },
    { id: 'ach',     label: '업적',   icon: '✿' },
    { id: 'me',      label: '마이',   icon: '◉' },
  ];
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      borderTop: `1.5px solid ${theme.line}`,
      background: theme.paper,
      display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)',
      paddingBottom: 12, paddingTop: 6, zIndex: 50,
    }}>
      {tabs.map(t => {
        const active = screen === t.id;
        return (
          <button key={t.id} onClick={() => go(t.id)} style={{
            background: 'transparent', border: 'none', cursor: 'pointer',
            padding: '6px 4px', display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: 2, color: active ? theme.ink : theme.muted,
            fontFamily: "'Gowun Dodum', sans-serif",
          }}>
            <div style={{
              fontSize: 18, lineHeight: 1,
              transform: active ? 'translateY(-1px) scale(1.05)' : '',
              transition: 'transform 200ms', position: 'relative',
            }}>{t.icon}</div>
            <div style={{ fontSize: 10, fontWeight: active ? 700 : 500 }}>{t.label}</div>
            {active && <div style={{
              position: 'absolute', bottom: 8, width: 4, height: 4, borderRadius: 2,
              background: theme.accent,
            }} />}
          </button>
        );
      })}
    </div>
  );
}

// Speech bubble (character is talking) — pencil sketch style
function SpeechBubble({ theme, children, side = 'left', style }) {
  const tail = side === 'left'
    ? { left: 18, transform: 'rotate(-12deg)' }
    : { right: 18, transform: 'rotate(12deg)' };
  return (
    <div style={{
      position: 'relative', display: 'inline-block',
      background: theme.paper, color: theme.ink,
      border: `1.5px solid ${theme.line}`, borderRadius: 18,
      padding: '12px 14px', fontSize: 14, lineHeight: 1.5,
      fontFamily: "'Gowun Dodum', sans-serif", maxWidth: '90%',
      boxShadow: `0 2px 0 ${theme.paperEdge}`,
      ...style,
    }}>
      {children}
      <div style={{
        position: 'absolute', bottom: -8, width: 14, height: 14,
        background: theme.paper, border: `1.5px solid ${theme.line}`,
        borderTop: 'none', borderRight: 'none', ...tail,
      }} />
    </div>
  );
}

// Pencil-drawn status icons (허기/피로/청결)
function V04StatusIcon({ kind, color, size = 22 }) {
  const s = { stroke: color, strokeWidth: 1.6, fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round' };
  let inner = null;
  switch (kind) {
    case 'hunger': // rice ball
      inner = <g><path d="M14 5 L24 22 L4 22 Z" {...s} /><rect x="9" y="17" width="10" height="4" {...s} fill={color} fillOpacity="0.25" /></g>;
      break;
    case 'fatigue': // moon + zzz
      inner = <g><path d="M19 6 Q12 9 12 15 Q12 21 19 22 Q14 22 11 19 Q7 16 7 12 Q7 8 11 5 Q15 4 19 6 Z" {...s} fill={color} fillOpacity="0.18" /></g>;
      break;
    case 'cleanliness': // bubbles
      inner = <g><circle cx="10" cy="16" r="5" {...s} fill={color} fillOpacity="0.18" /><circle cx="18" cy="10" r="4" {...s} fill={color} fillOpacity="0.18" /><circle cx="19" cy="20" r="2.5" {...s} fill={color} fillOpacity="0.18" /></g>;
      break;
  }
  return <svg viewBox="0 0 28 28" width={size} height={size} style={{ display: 'block' }}>{inner}</svg>;
}

const STATUS_LABELS = { hunger: '허기', fatigue: '피로', cleanliness: '청결' };

window.V04UI = {
  PaperCard, StatBar, StarPill, PencilButton, PaperDivider,
  TopBar, BottomNav, SpeechBubble,
  V04StatusIcon, STATUS_LABELS,
};
