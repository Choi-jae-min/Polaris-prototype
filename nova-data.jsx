(function(){
// nova-data.jsx — Polaris/Nova prototype: cosmic constellation aesthetic.
// PRD-faithful — Nova the star creature, 별조각, EGG→COMPANION growth.

// ─── Themes ─────────────────────────────────────────
// Two moods: Deep Night (default) and Dawn (light variant)
const NOVA_THEMES = {
  midnight: {
    name: '깊은 밤', en: 'Deep Night',
    bg: '#0d1430',
    bgDeep: '#070b1d',
    card: '#1a2247',
    cardSoft: '#141a3a',
    cardEdge: '#2a3260',
    ink: '#f1ebd8',
    inkSoft: '#c5c7da',
    muted: '#8088ab',
    line: '#2e386a',
    star: '#f4c870',         // amber-gold (별조각)
    starSoft: '#7a5d20',
    nova: '#fde9b2',         // nova body
    novaCore: '#f7c46a',     // nova glow
    cheek: '#e896a8',        // nova cheeks
    accent: '#e896a8',       // rose accent
    accentSoft: '#5a2e3e',
    sky: '#3d57b8',          // pencil blue
    skySoft: '#1e2a55',
    success: '#82b894',
    successSoft: '#1f3a2c',
    danger: '#e68080',
    dangerSoft: '#3a1f1f',
  },
  dawn: {
    name: '여명', en: 'Dawn',
    bg: '#ece4f5',
    bgDeep: '#dccfeb',
    card: '#ffffff',
    cardSoft: '#f5eef9',
    cardEdge: '#d6c9e0',
    ink: '#241b3d',
    inkSoft: '#544770',
    muted: '#857aa0',
    line: '#d8cfe4',
    star: '#d9a13a',
    starSoft: '#f3e3b8',
    nova: '#ffeec2',
    novaCore: '#e9a93f',
    cheek: '#e08599',
    accent: '#c45984',
    accentSoft: '#f6d6e4',
    sky: '#5874b8',
    skySoft: '#dde3f4',
    success: '#5a8d6c',
    successSoft: '#d4e6d8',
    danger: '#c45656',
    dangerSoft: '#f4d4d4',
  },
};

// ─── Quests (from PRD §2 quest catalog) ─────────────
const NOVA_QUESTS = [
  // Daily — reset 00:00 KST
  { id: 'q_bed',    type: 'DAILY', title: '이불 개기',   en: 'Make the bed',     hint: '정리된 침대/이불 사진',  emoji: '🛏️', star: 10, exp: 5, tag: '정리', detect: ['bed','blanket','tidy'] },
  { id: 'q_brush',  type: 'DAILY', title: '양치하기',     en: 'Brush teeth',      hint: '칫솔·치약·세면대 사진', emoji: '🪥', star: 10, exp: 5, tag: '루틴', detect: ['toothbrush','sink'], done: true },
  { id: 'q_water',  type: 'DAILY', title: '물 한 잔',     en: 'Drink water',      hint: '컵·물병 사진',          emoji: '💧', star: 10, exp: 5, tag: '루틴', detect: ['cup','water'] },
  { id: 'q_air',    type: 'DAILY', title: '환기하기',     en: 'Open window',      hint: '열린 창문/커튼 사진',   emoji: '🪟', star: 15, exp: 8, tag: '환기', detect: ['window','open'] },
  { id: 'q_sky',    type: 'DAILY', title: '햇빛 보기',     en: 'See the sky',      hint: '하늘·창밖 사진',         emoji: '☀️', star: 15, exp: 8, tag: '바깥', detect: ['sky','sun'] },
  { id: 'q_line',   type: 'DAILY', title: '오늘의 한 줄', en: "Today's line",     hint: '메모·노트 사진',         emoji: '✍️', star: 15, exp: 8, tag: '기록', detect: ['notebook','writing'], force: 'review' },
  // Weekly — condition-based, no photo
  { id: 'q_w_routine', type: 'WEEKLY', title: '작은 루틴 3회', condition: '일일 퀘스트 3회 성공', progress: 2, target: 3, star: 50, exp: 20 },
  { id: 'q_w_streak',  type: 'WEEKLY', title: '꾸준한 방문자', condition: '출석 5회',          progress: 3, target: 5, star: 70, exp: 20 },
  { id: 'q_w_air',     type: 'WEEKLY', title: '환기의 일주일', condition: '환기하기 3회 성공',  progress: 3, target: 3, star: 80, exp: 30, claimable: true },
  // General — once per day
  { id: 'q_g_walk',   type: 'GENERAL', title: '5분 산책',    hint: '길·신발·하늘 사진',  emoji: '🚶', star: 30, exp: 15, detect: ['street','shoes','outdoor'] },
  { id: 'q_g_read',   type: 'GENERAL', title: '독서 10분',   hint: '책 표지·페이지',    emoji: '📖', star: 25, exp: 10, detect: ['book','page'] },
  { id: 'q_g_desk',   type: 'GENERAL', title: '책상 정리',   hint: '정리된 책상',       emoji: '🗒️', star: 30, exp: 15, detect: ['desk','tidy'] },
  // Season — "작은 활력 시즌"
  { id: 'q_s_stretch', type: 'SEASON', title: '스트레칭 자리', hint: '매트·공간 사진',   emoji: '🧘', star: 25, exp: 10, season: '작은 활력 시즌', detect: ['mat','space'] },
  { id: 'q_s_stairs',  type: 'SEASON', title: '계단 오르기',   hint: '계단 사진',          emoji: '🪜', star: 30, exp: 15, season: '작은 활력 시즌', detect: ['stairs'] },
];

// ─── Shop items — PRD §13 slots ─────────────────────
const NOVA_SHOP = [
  // HEAD
  { id: 'i_star_hat', slot: 'HEAD', title: '작은 별 모자',    en: 'Star Hat',     price: 80,  swatch: '#f4c870', consumable: false },
  { id: 'i_dream_cap', slot: 'HEAD', title: '꿈 잠모자',       en: 'Dream Cap',    price: 100, swatch: '#7d9bcc', consumable: false },
  // FACE
  { id: 'i_sleepy',   slot: 'FACE', title: '졸린 눈빛',       en: 'Sleepy Eyes',  price: 60,  swatch: '#aab3d0', consumable: false },
  { id: 'i_sparkle',  slot: 'FACE', title: '반짝이는 눈',     en: 'Sparkle Eyes', price: 80,  swatch: '#f0d990', consumable: false },
  // BODY
  { id: 'i_blanket',  slot: 'BODY', title: '파란 담요',       en: 'Blue Blanket', price: 100, swatch: '#5874b8', consumable: false },
  { id: 'i_scarf',    slot: 'BODY', title: '루나 머플러',     en: 'Luna Scarf',   price: 90,  swatch: '#c45984', consumable: false },
  // BACKGROUND
  { id: 'i_bg_dawn',  slot: 'BACKGROUND', title: '새벽 방',    en: 'Dawn Room',    price: 150, swatch: '#e2c9a8', consumable: false },
  { id: 'i_bg_field', slot: 'BACKGROUND', title: '별 들판',    en: 'Star Field',   price: 180, swatch: '#3d57b8', consumable: false },
  { id: 'i_bg_neb',   slot: 'BACKGROUND', title: '먼 성운',    en: 'Nebula',       price: 220, swatch: '#7d4b9c', consumable: false, limited: true },
  // EFFECT
  { id: 'i_fx_shine', slot: 'EFFECT', title: '반짝임',         en: 'Shine FX',     price: 120, swatch: '#fde9b2', consumable: false },
  { id: 'i_fx_orbit', slot: 'EFFECT', title: '작은 위성',      en: 'Orbit FX',     price: 160, swatch: '#82b894', consumable: false },
  // CONSUMABLE
  { id: 'c_snack',   slot: null,        title: '따뜻한 간식',  en: 'Warm Snack',   price: 20,  swatch: '#e89968', consumable: true },
  { id: 'c_pillow',  slot: null,        title: '낮잠 쿠션',    en: 'Nap Pillow',   price: 30,  swatch: '#dcb46a', consumable: true },
];

// ─── Achievements — PRD §11 + §08 ───────────────────
const NOVA_ACH = [
  // attendance / 출석
  { id: 'a_first', title: '오늘도 왔다', desc: '3일 연속 출석',     reward: 50,  cond: 'streak3', state: 'COMPLETED', icon: '☽' },
  { id: 'a_week',  title: '반짝이는 일주일', desc: '7일 연속 출석', reward: 120, cond: 'streak7', state: 'IN_PROGRESS', progress: 4, target: 7, icon: '✦' },
  { id: 'a_30',    title: '별길을 걷는 사람', desc: '누적 30일 출석', reward: 300, cond: 'streak30', state: 'LOCKED', progress: 12, target: 30, icon: '✺' },
  // quest
  { id: 'a_first_quest', title: '첫 별조각', desc: '퀘스트 1회 성공', reward: 30, state: 'COMPLETED', icon: '★' },
  { id: 'a_routine',     title: '작은 루틴의 시작', desc: '일일 퀘스트 3회', reward: 50, state: 'CLAIMABLE', icon: '✧' },
  { id: 'a_air',         title: '환기의 별', desc: '환기하기 5회', reward: 80, state: 'IN_PROGRESS', progress: 3, target: 5, icon: '◇' },
  { id: 'a_walk',        title: '작은 산책자', desc: '산책 퀘스트 3회', reward: 100, state: 'IN_PROGRESS', progress: 1, target: 3, icon: '⌖' },
  // character
  { id: 'a_lv2', title: '노바의 첫 성장', desc: '캐릭터 Lv.2 달성', reward: 50,  state: 'COMPLETED', icon: '◉' },
  { id: 'a_lv5', title: '작은 별의 친구', desc: '레벨 5 달성',       reward: 150, state: 'IN_PROGRESS', progress: 2, target: 5, icon: '◎' },
  // item
  { id: 'a_buy',   title: '첫 장식',  desc: '아이템 1개 구매',  reward: 30, state: 'CLAIMABLE', icon: '◈' },
  { id: 'a_equip', title: '나만의 노바', desc: '아이템 1개 장착', reward: 30, state: 'IN_PROGRESS', progress: 0, target: 1, icon: '✶' },
];

// ─── Growth stages — PRD §3 character ────────────────
const NOVA_STAGES = [
  { id: 'EGG',        min: 1,  max: 1, title: '알', en: 'Egg',                desc: '아직 빛이 잠들어 있어요' },
  { id: 'HATCHLING',  min: 2,  max: 4, title: '갓 깬 노바', en: 'Hatchling', desc: '졸린 눈으로 세상을 봐요' },
  { id: 'LITTLE_STAR',min: 5,  max: 9, title: '작은 별', en: 'Little Star',  desc: '몸 둘레에 별빛이 어른거려요' },
  { id: 'COMPANION',  min: 10, max: 99,title: '동반자', en: 'Companion',     desc: '나와 함께 걷는 별이 되었어요' },
];

// EXP table — PRD §05
const NOVA_LEVELS = [0, 50, 120, 220, 350, 500, 680, 900, 1200, 1600];

// AI mock responses — PRD §15
const NOVA_AI = {
  pass: [
    { reason: '사진에 정리된 침구가 보입니다.', conf: 0.86 },
    { reason: '열린 창문과 실내 공간이 확인됩니다.', conf: 0.91 },
    { reason: '책 표지와 펼쳐진 페이지가 보입니다.', conf: 0.79 },
    { reason: '컵 안의 액체가 확인됩니다.', conf: 0.74 },
  ],
  fail: [
    { reason: '퀘스트와 무관한 사진으로 보입니다.', conf: 0.18 },
    { reason: '인식 가능한 요소가 부족합니다.', conf: 0.22 },
  ],
  review: [
    { reason: '사진이 흐려 판독 신뢰도가 낮습니다.', conf: 0.42 },
    { reason: '대상이 일부만 보여 애매합니다.', conf: 0.48 },
  ],
};

// Care actions — PRD §06.3
const NOVA_CARE = [
  { id: 'feed',  title: '밥 먹이기',   icon: '🥣', desc: 'hunger +30',     cooldown: 60 * 60 },
  { id: 'sleep', title: '잠재우기',     icon: '💤', desc: 'sleepiness +40', cooldown: 60 * 60 * 3 },
  { id: 'play',  title: '놀아주기',     icon: '🪀', desc: 'mood +30',       cooldown: 60 * 60 },
];

window.NOVA = {
  THEMES: NOVA_THEMES,
  QUESTS: NOVA_QUESTS,
  SHOP: NOVA_SHOP,
  ACH: NOVA_ACH,
  STAGES: NOVA_STAGES,
  LEVELS: NOVA_LEVELS,
  AI: NOVA_AI,
  CARE: NOVA_CARE,
};

})();