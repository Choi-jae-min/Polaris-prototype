// app.jsx — 쉬었음 청년 prototype app
// State, screens, and the full interactive flow. Bilingual KO+EN labels.

const { useState, useEffect, useRef, useMemo } = React;

// ─── Data ──────────────────────────────────────────────
const MISSION_SEED = [
  // type: daily | weekly | normal | season
  { id: 'm1', type: 'daily',  title: '이불 개기',       en: 'Make the bed',         icon: '🛏', stars: 10, exp: 8, done: false },
  { id: 'm2', type: 'daily',  title: '양치하기',        en: 'Brush teeth',          icon: '🪥', stars: 8,  exp: 5, done: true  },
  { id: 'm3', type: 'daily',  title: '환기하기',        en: 'Open the window',      icon: '🪟', stars: 8,  exp: 5, done: false },
  { id: 'm4', type: 'daily',  title: '물 한 컵 마시기', en: 'Drink water',          icon: '💧', stars: 6,  exp: 4, done: false },
  { id: 'm5', type: 'weekly', title: '일일 퀘스트 3회', en: 'Complete 3 dailies',   icon: '⭐', stars: 40, exp: 25, done: false, progress: '1 / 3' },
  { id: 'm6', type: 'weekly', title: '주 2회 산책',     en: 'Walk twice this week', icon: '🚶', stars: 35, exp: 22, done: false, progress: '0 / 2' },
  { id: 'm7', type: 'normal', title: '동네 산책',       en: 'Neighborhood walk',    icon: '🌳', stars: 15, exp: 10, done: false },
  { id: 'm8', type: 'normal', title: '독서 10페이지',   en: 'Read 10 pages',        icon: '📖', stars: 18, exp: 12, done: false },
  { id: 'm9', type: 'normal', title: '일기 한 줄',      en: 'One-line journal',     icon: '✍️', stars: 12, exp: 8,  done: false },
  { id: 's1', type: 'season', title: '걷기 주간 D-5',   en: 'Walking Week D-5',     icon: '👟', stars: 50, exp: 30, done: false, badge: '시즌' },
  { id: 's2', type: 'season', title: '물 마시기 챌린지', en: 'Hydration Challenge', icon: '🥤', stars: 45, exp: 28, done: false, badge: '시즌' },
];

const SHOP_SEED = [
  { id: 'h_beanie', kind: 'hat',       slot: 'hat',       title: '핑크 비니',   en: 'Pink Beanie',  cost: 80,  consumable: false },
  { id: 'h_crown',  kind: 'hat',       slot: 'hat',       title: '왕관',       en: 'Crown',        cost: 220, consumable: false },
  { id: 'h_cap',    kind: 'hat',       slot: 'hat',       title: '캡 모자',     en: 'Cap',          cost: 120, consumable: false },
  { id: 'a_scarf',  kind: 'accessory', slot: 'accessory', title: '겨울 목도리', en: 'Wool Scarf',   cost: 100, consumable: false },
  { id: 'a_bow',    kind: 'accessory', slot: 'accessory', title: '나비 넥타이', en: 'Bow Tie',      cost: 60,  consumable: false },
  { id: 'c_food',   kind: 'consum',    slot: null,        title: '참치캔',     en: 'Tuna Can',     cost: 15,  consumable: true,  effect: 'hunger' },
  { id: 'c_milk',   kind: 'consum',    slot: null,        title: '우유',       en: 'Milk',         cost: 10,  consumable: true,  effect: 'hunger' },
  { id: 'c_toy',    kind: 'consum',    slot: null,        title: '깃털 장난감', en: 'Feather Toy', cost: 18,  consumable: true,  effect: 'fun' },
];

const ACHIEVE_SEED = [
  { id: 'a1', title: '첫 발걸음',       en: 'First Step',       desc: '첫 미션 완료',         got: true,  reward: 20 },
  { id: 'a2', title: '루틴 빌더',       en: 'Routine Builder',  desc: '일일 미션 5회 달성',    got: true,  reward: 50, progress: '5 / 5' },
  { id: 'a3', title: '꾸준함의 미덕',   en: 'Consistency',      desc: '연속 출석 7일',         got: false, reward: 80, progress: '3 / 7' },
  { id: 'a4', title: '미션 마스터',     en: 'Mission Master',   desc: '누적 미션 30개',        got: false, reward: 100, progress: '12 / 30' },
  { id: 'a5', title: '주말 전사',       en: 'Weekend Warrior',  desc: '주말 미션 4개',         got: false, reward: 60, progress: '1 / 4' },
];

// ─── Theme ──────────────────────────────────────────────
const THEMES = {
  warm: {
    name: '따뜻한 크림', en: 'Warm Cream',
    bg: 'oklch(0.965 0.020 70)',
    bgGrad: 'linear-gradient(180deg, oklch(0.97 0.025 60) 0%, oklch(0.94 0.030 50) 100%)',
    card: '#ffffff',
    cardSoft: 'oklch(0.97 0.018 70)',
    text: 'oklch(0.30 0.025 50)',
    textSoft: 'oklch(0.50 0.020 50)',
    muted: 'oklch(0.65 0.015 50)',
    line: 'oklch(0.90 0.015 60)',
    accent: 'oklch(0.72 0.14 30)',         // coral
    accentSoft: 'oklch(0.92 0.06 40)',
    secondary: 'oklch(0.82 0.12 80)',      // butter
    secondarySoft: 'oklch(0.94 0.06 85)',
    success: 'oklch(0.70 0.13 145)',
    successSoft: 'oklch(0.93 0.05 145)',
    star: 'oklch(0.80 0.15 80)',
    cat: { body: '#f5cea0', bodyShadow: '#e9b884', ear: '#f6ad7a', cheek: '#f78ba3', line: '#3d2a1c' },
    headerGrad: 'linear-gradient(135deg, oklch(0.92 0.06 40), oklch(0.94 0.06 80))',
  },
  cool: {
    name: '시원한 파스텔', en: 'Cool Pastel',
    bg: 'oklch(0.965 0.016 280)',
    bgGrad: 'linear-gradient(180deg, oklch(0.97 0.020 290) 0%, oklch(0.94 0.025 250) 100%)',
    card: '#ffffff',
    cardSoft: 'oklch(0.97 0.013 280)',
    text: 'oklch(0.28 0.025 280)',
    textSoft: 'oklch(0.48 0.020 280)',
    muted: 'oklch(0.63 0.015 280)',
    line: 'oklch(0.90 0.013 290)',
    accent: 'oklch(0.74 0.13 325)',        // pink
    accentSoft: 'oklch(0.93 0.05 325)',
    secondary: 'oklch(0.78 0.10 230)',     // sky
    secondarySoft: 'oklch(0.93 0.04 230)',
    success: 'oklch(0.78 0.09 180)',       // mint
    successSoft: 'oklch(0.93 0.04 180)',
    star: 'oklch(0.78 0.12 300)',
    cat: { body: '#d8d3eb', bodyShadow: '#bfbada', ear: '#c5b5d6', cheek: '#f8a3c8', line: '#2f2640' },
    headerGrad: 'linear-gradient(135deg, oklch(0.93 0.05 325), oklch(0.93 0.05 230))',
  },
};

// ─── Star icon ──────────────────────────────────────────
function StarIcon({ size = 16, color = '#f6c75a', sparkle = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
      <path d="M12 2 L14 9.5 L21.5 12 L14 14.5 L12 22 L10 14.5 L2.5 12 L10 9.5 Z"
        fill={color} stroke="rgba(0,0,0,0.12)" strokeWidth="0.8" strokeLinejoin="round" />
      {sparkle && (
        <>
          <circle cx="19" cy="5" r="1.4" fill="#fff" opacity="0.85" />
          <circle cx="4" cy="18" r="1" fill="#fff" opacity="0.7" />
        </>
      )}
    </svg>
  );
}

// ─── Particle confetti ──────────────────────────────────
function Confetti({ active, theme }) {
  if (!active) return null;
  const colors = [theme.accent, theme.secondary, theme.success, theme.star];
  const parts = useMemo(() => Array.from({ length: 22 }, (_, i) => ({
    id: i,
    left: 10 + Math.random() * 80,
    delay: Math.random() * 0.3,
    dur: 1.2 + Math.random() * 0.8,
    color: colors[i % colors.length],
    rot: Math.random() * 360,
    size: 6 + Math.random() * 6,
  })), [active]);
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 50 }}>
      <style>{`
        @keyframes confetti-fall {
          0% { transform: translateY(-40px) rotate(0deg); opacity: 0; }
          15% { opacity: 1; }
          100% { transform: translateY(420px) rotate(540deg); opacity: 0; }
        }
      `}</style>
      {parts.map(p => (
        <div key={p.id} style={{
          position: 'absolute', top: 0, left: `${p.left}%`,
          width: p.size, height: p.size * 1.4, borderRadius: 2,
          background: p.color, transform: `rotate(${p.rot}deg)`,
          animation: `confetti-fall ${p.dur}s ${p.delay}s ease-in forwards`,
        }} />
      ))}
    </div>
  );
}

window.CONST = { MISSION_SEED, SHOP_SEED, ACHIEVE_SEED, THEMES };
window.StarIcon = StarIcon;
window.Confetti = Confetti;
