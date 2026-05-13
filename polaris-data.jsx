// polaris-data.jsx — Seed data & theme tokens for Polaris prototype.

const POLARIS_QUESTS = [
  // Daily
  { id: 'q_bed',   group: 'daily',  title: '이불 개기',       en: 'Make the bed',     hint: '정돈된 침대를 찍어주세요', reward: 8,  emoji: '🛏️', verify: 'success' },
  { id: 'q_win',   group: 'daily',  title: '창문 열기',       en: 'Open the window',  hint: '열린 창문 또는 풍경',     reward: 7,  emoji: '🪟', verify: 'success' },
  { id: 'q_water', group: 'daily',  title: '물 한 컵',        en: 'Drink water',      hint: '컵에 든 물을 찍어주세요', reward: 5,  emoji: '💧', verify: 'success' },
  { id: 'q_brush', group: 'daily',  title: '양치하기',        en: 'Brush teeth',      hint: '칫솔이 보이도록',         reward: 5,  emoji: '🪥', verify: 'success', done: true },
  // General
  { id: 'q_walk',  group: 'normal', title: '산책 30분',       en: 'Walk 30 min',      hint: '실외 풍경 사진',          reward: 25, emoji: '🚶', verify: 'success' },
  { id: 'q_read',  group: 'normal', title: '독서 30분',       en: 'Read 30 min',      hint: '펼쳐진 책 페이지',        reward: 22, emoji: '📖', verify: 'success' },
  { id: 'q_diary', group: 'normal', title: '일기 쓰기',       en: 'Journal',          hint: '손글씨 한 줄이라도',      reward: 20, emoji: '✍️', verify: 'fail' },
  { id: 'q_cook',  group: 'normal', title: '집밥 차리기',     en: 'Home meal',        hint: '오늘의 한 끼',            reward: 24, emoji: '🍳', verify: 'success' },
  // Story / Season
  { id: 'q_gym',   group: 'story',  title: '운동 시즌 · 1주차', en: 'Workout Week 1', hint: '헬스장·운동기구',         reward: 55, emoji: '🏋️', verify: 'success', tag: '운동' },
  { id: 'q_bloom', group: 'story',  title: '벚꽃 시즌',         en: 'Cherry Bloom',  hint: '야외 꽃·나무',            reward: 60, emoji: '🌸', verify: 'success', tag: '봄' },
  { id: 'q_clean', group: 'story',  title: '대청소 챌린지',     en: 'Spring Clean',  hint: '정돈된 방 한 칸',         reward: 70, emoji: '🧹', verify: 'success', tag: '봄' },
];

// Shop — handdrawn props grouped like sticker book pages
const POLARIS_SHOP = [
  // Page 1 — Hats
  { id: 's_beret',  page: 'hat', slot: 'hat',     title: '베레모',   en: 'Beret',     cost: 80,  swatch: '#c45c52' },
  { id: 's_straw',  page: 'hat', slot: 'hat',     title: '밀짚모자', en: 'Straw hat', cost: 110, swatch: '#dcb46a' },
  { id: 's_party',  page: 'hat', slot: 'hat',     title: '파티 고깔', en: 'Party',     cost: 95,  swatch: '#7d9bcc' },
  { id: 's_crown',  page: 'hat', slot: 'hat',     title: '별 왕관',   en: 'Crown',     cost: 240, swatch: '#e8c060', limited: true },
  // Page 2 — Accessories
  { id: 's_scarf',  page: 'acc', slot: 'acc',     title: '목도리',   en: 'Scarf',     cost: 90,  swatch: '#a7634c' },
  { id: 's_glass',  page: 'acc', slot: 'acc',     title: '동그란 안경', en: 'Glasses', cost: 70,  swatch: '#2f2a23' },
  { id: 's_ribbon', page: 'acc', slot: 'acc',     title: '리본',     en: 'Ribbon',    cost: 50,  swatch: '#d77ea2' },
  // Page 3 — Backgrounds
  { id: 's_bg_grass', page: 'bg', slot: 'bg',     title: '풀밭',     en: 'Meadow',    cost: 160, swatch: '#8aa674' },
  { id: 's_bg_room',  page: 'bg', slot: 'bg',     title: '아늑한 방', en: 'Cozy Room', cost: 180, swatch: '#c69773' },
  { id: 's_bg_night', page: 'bg', slot: 'bg',     title: '별 밤하늘', en: 'Star Sky', cost: 220, swatch: '#3a4b78', limited: true },
];

// Achievement ranks
const POLARIS_RANKS = [
  { id: 'r1', min: 0,    title: '별의 관찰자', en: 'Star Observer' },
  { id: 'r2', min: 20,   title: '별의 수집가', en: 'Star Collector' },
  { id: 'r3', min: 80,   title: '별의 친구',   en: 'Star Friend' },
  { id: 'r4', min: 200,  title: '별의 인도자', en: 'Star Guide' },
  { id: 'r5', min: 500,  title: '별의 인도자✦', en: 'Polar Guide' },
];

const POLARIS_BADGES = [
  { id: 'b1', title: '첫 별조각',        desc: '첫 인증 성공',         got: true },
  { id: 'b2', title: '아침의 사람',       desc: '아침 미션 3회',         got: true },
  { id: 'b3', title: '꾸준한 손길',       desc: '7일 연속 출석',         got: false, progress: '4 / 7' },
  { id: 'b4', title: '시즌 러너',        desc: '스토리 퀘스트 5회',     got: false, progress: '2 / 5' },
  { id: 'b5', title: '책방 산책자',       desc: '독서 + 산책 각 3회',    got: false, progress: '1 / 3' },
];

// AI verification messages
const POLARIS_AI = {
  success: [
    '와! 별조각이 떨어졌어요!',
    '동물 친구가 정말 좋아해요.',
    '오늘의 작은 빛, 잘 담았어요.',
  ],
  fail: [
    '사진이 조금 흐릿해요.',
    '다시 한번 예쁘게 찍어볼까요?',
    '키워드를 더 잘 보이게 담아주세요.',
  ],
};

// ─── Theme — paper / pencil aesthetic ──────────────────
// Three moods: kraft (warm paper), linen (cool paper), midnight (dark sketch)
const POLARIS_THEMES = {
  kraft: {
    name: '크라프트 종이', en: 'Kraft Paper',
    paper: '#f3ead8',
    paperDeep: '#ead9bc',
    paperEdge: '#dcc59c',
    ink: '#2d2418',          // pencil graphite
    inkSoft: '#5b4a32',
    muted: '#8a7553',
    line: '#c8b48e',
    accent: '#c0533f',       // terracotta
    accentSoft: '#f0c8b6',
    secondary: '#577da3',    // pencil blue
    secondarySoft: '#cfd9e8',
    success: '#6a8a4a',      // sage
    successSoft: '#d8e0c5',
    star: '#d99c2c',         // amber star shard
    starSoft: '#f3dca0',
    fur: { main: '#c89c70', shade: '#9c7349', cheek: '#e89b8a' },   // bear default
  },
  linen: {
    name: '리넨 종이', en: 'Linen Paper',
    paper: '#f5f1ea',
    paperDeep: '#e6e0d3',
    paperEdge: '#d6cdba',
    ink: '#23252e',
    inkSoft: '#4d4f58',
    muted: '#7c7d86',
    line: '#cdc7b8',
    accent: '#a44f6c',       // dusty rose
    accentSoft: '#e9c8d4',
    secondary: '#4f7286',
    secondarySoft: '#cdd9df',
    success: '#5a8276',
    successSoft: '#cdded6',
    star: '#c89344',
    starSoft: '#eed8af',
    fur: { main: '#dcd2c2', shade: '#a99e8a', cheek: '#e8a3a3' },
  },
  midnight: {
    name: '먹지 스케치', en: 'Midnight Sketch',
    paper: '#1f2230',
    paperDeep: '#171927',
    paperEdge: '#0e1019',
    ink: '#f0ead8',
    inkSoft: '#bdb59f',
    muted: '#807a68',
    line: '#3a3d4e',
    accent: '#e89968',
    accentSoft: '#5a3e2e',
    secondary: '#7da6c6',
    secondarySoft: '#2e425a',
    success: '#9bc28a',
    successSoft: '#324032',
    star: '#f3d27a',
    starSoft: '#5a4a22',
    fur: { main: '#c8b88a', shade: '#7a6c4a', cheek: '#d68a8a' },
  },
};

// Fur palettes per animal — overrides theme.fur when chosen
const ANIMAL_FUR = {
  bear:   { main: '#c89c70', shade: '#9c7349', cheek: '#e89b8a' },
  rabbit: { main: '#f0e6d2', shade: '#c8bda4', cheek: '#f1a3b0' },
  fox:    { main: '#dc8a4f', shade: '#a85d2c', cheek: '#f4b1a1' },
};

window.POLARIS = {
  QUESTS: POLARIS_QUESTS,
  SHOP: POLARIS_SHOP,
  RANKS: POLARIS_RANKS,
  BADGES: POLARIS_BADGES,
  AI: POLARIS_AI,
  THEMES: POLARIS_THEMES,
  FUR: ANIMAL_FUR,
};
