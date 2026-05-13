// polaris2-data.jsx — Polaris v0.3 MVP seed data.
// 5 characters with distinct voice, mission templates, items, achievements, statuses.

const P2_CHARS = [
  {
    id: 'nova',
    name: '노바',
    en: 'Nova',
    tagline: '자기가 별이었다는 걸 까먹은 별알',
    keywords: ['멍함', '순함', '칭찬에 약함'],
    intro: '한때 길을 비추던 별이었다는 걸 까먹은 별알이에요. 말은 조금 느리지만, 당신이 작은 일을 해낼 때마다 빛을 조금씩 되찾아요.',
    sample: '오늘도... 있었네.',
    speech: { suffix: '...', tone: 'slow' },
  },
  {
    id: 'mumu',
    name: '무무',
    en: 'Mumu',
    tagline: '“무...”밖에 못 하는 작은 별나무',
    keywords: ['말 없음', '기다림', '은근 다정'],
    intro: '말을 많이 하지 못해요. 하지만 출석하거나 미션을 하면 잎이 조금씩 움직여요. 무무의 “무...”는 가끔 고맙다는 뜻일지도 몰라요.',
    sample: '무...',
    speech: { suffix: '', tone: 'mu' },
  },
  {
    id: 'popo',
    name: '포포',
    en: 'Popo',
    tagline: '잠을 너무 많이 자는 담요고래',
    keywords: ['느림', '포근함', '가끔 철학적'],
    intro: '담요처럼 생긴 작은 고래예요. 항상 졸리지만, 쉬는 것과 멈춰버리는 것이 다르다는 걸 조금씩 배우고 있어요.',
    sample: '쉬는 것도 루틴이래. 근데 너무 많이 쉬면 나 됨.',
    speech: { suffix: '.', tone: 'sleepy' },
  },
  {
    id: 'jjori',
    name: '쪼리',
    en: 'Jjori',
    tagline: '현관까지 가면 세계여행이라고 믿는 별쥐',
    keywords: ['겁 많음', '결심 빠름', '실행 느림'],
    intro: '늘 가방을 메고 있지만 멀리 가진 못해요. 그래도 현관까지 가는 일을 아주 큰 모험이라고 믿어요.',
    sample: '집 앞도 밖임. 반박 안 받음.',
    speech: { suffix: '임.', tone: 'bold' },
  },
  {
    id: 'chika',
    name: '치카',
    en: 'Chika',
    tagline: '양치에 진심인데 정작 이가 없는 이빨요정',
    keywords: ['성실함', '또박또박', '기초 루틴'],
    intro: '아주 작은 이빨요정이에요. 정작 본인은 이가 없지만, 양치나 세수처럼 당연해 보이는 일을 해내면 누구보다 기뻐해요.',
    sample: '나는 이 없는데 너는 있잖아.',
    speech: { suffix: '요.', tone: 'gentle' },
  },
];

// Mission templates — base text. Character voice applied at runtime.
const P2_MISSIONS = [
  { id: 'm_water',  cat: 'BASIC_ROUTINE', title: '물 한 컵 마시기',          mins: 1, diff: 1, reward: 5,  exp: 8,  icon: 'water' },
  { id: 'm_brush',  cat: 'BASIC_ROUTINE', title: '양치하기',                  mins: 3, diff: 1, reward: 5,  exp: 8,  icon: 'brush' },
  { id: 'm_window', cat: 'SPACE_RESET',   title: '창문 3분 열기',             mins: 3, diff: 1, reward: 7,  exp: 10, icon: 'window' },
  { id: 'm_desk',   cat: 'SPACE_RESET',   title: '책상 위 물건 하나 치우기',  mins: 2, diff: 1, reward: 7,  exp: 10, icon: 'desk' },
  { id: 'm_stretch',cat: 'BODY_CARE',     title: '목·어깨 10초 돌리기',       mins: 1, diff: 1, reward: 5,  exp: 8,  icon: 'stretch' },
  { id: 'm_wash',   cat: 'BODY_CARE',     title: '세수하기',                  mins: 3, diff: 1, reward: 6,  exp: 9,  icon: 'wash' },
  { id: 'm_door',   cat: 'OUTDOOR_LIGHT', title: '현관까지 다녀오기',         mins: 2, diff: 2, reward: 10, exp: 15, icon: 'door' },
  { id: 'm_sky',    cat: 'OUTDOOR_LIGHT', title: '하늘 한 번 보고 오기',      mins: 1, diff: 2, reward: 10, exp: 15, icon: 'sky' },
  { id: 'm_mood',   cat: 'MIND_RECORD',   title: '오늘 기분 한 단어 적기',    mins: 1, diff: 1, reward: 6,  exp: 9,  icon: 'pen' },
  { id: 'm_breath', cat: 'REST_RECOVERY', title: '눈 감고 1분 쉬기',          mins: 1, diff: 1, reward: 5,  exp: 8,  icon: 'rest' },
  { id: 'm_thanks', cat: 'SOCIAL_LIGHT',  title: '고마운 사람 떠올리기',      mins: 1, diff: 1, reward: 6,  exp: 9,  icon: 'heart' },
];

// Character-flavored mission phrases (id => characterId => phrase)
const P2_PHRASES = {
  m_water: {
    nova:  '오늘 물 한 컵 마셔볼래? 나도 빛 좀 마셔볼게...',
    mumu:  '무... 물.',
    popo:  '물 마시고 다시 누워도 됨. 순서가 중요함.',
    jjori: '물 마시면 원정 준비 완료임. 현관은 선택임.',
    chika: '물 한 컵부터 마셔볼까요? 입 안도 덜 외로워요.',
  },
  m_brush: {
    nova:  '양치하면... 입 속도 조금 빛나려나.',
    mumu:  '무... 칫솔.',
    popo:  '양치 30초만 해도 됨. 나는 마음으로 함.',
    jjori: '양치 = 입 안 원정. 짧지만 정식 코스임.',
    chika: '양치하면 하루가 덜 무너져요.',
  },
  m_window: {
    nova:  '창문을 조금 열면... 나도 숨 쉬는 법 기억날 것 같아.',
    mumu:  '무우... 창문.',
    popo:  '창문 열고 그 자리에 누워도 됨.',
    jjori: '창문 = 미니 외출임. 안전한 원정임.',
    chika: '창문 한 번 여는 일도 큰 시작이에요.',
  },
  m_desk: {
    nova:  '책상 위에 별이 깔린 것 같아... 하나만 줍자.',
    mumu:  '무... 책상.',
    popo:  '하나만 치우면 됨. 나머지는 내일의 나임.',
    jjori: '책상 정리도 원정임. 1cm 전진임.',
    chika: '한 개만 치워도 충분해요.',
  },
  m_stretch: {
    nova:  '어깨를 한 번 돌리면... 나도 같이 돌아볼게.',
    mumu:  '무.',
    popo:  '스트레칭 10초만. 더는 무리임.',
    jjori: '몸을 푸는 것도 출발 준비임.',
    chika: '목·어깨 한 번이면 충분해요.',
  },
  m_wash: {
    nova:  '얼굴에 별 가루... 씻어볼래?',
    mumu:  '무... 얼굴.',
    popo:  '세수만 하고 다시 누워도 됨.',
    jjori: '세수 = 얼굴 원정. 매일 갱신 가능임.',
    chika: '세수는 얼굴한테 출석하는 거예요.',
  },
  m_door: {
    nova:  '산책은 멀리 안 가도 돼. 나도 굴러가다 멈춤.',
    mumu:  '무? 현관.',
    popo:  '현관까지만 가도 큰일임. 내일 또 자자.',
    jjori: '현관까지 가볼래? 쪼리 기준 원정임.',
    chika: '신발 한 짝만 신어도 출발이에요.',
  },
  m_sky: {
    nova:  '오늘 하늘 한 번 봐줄래? 나도 거기 있던 것 같은데...',
    mumu:  '무... 하늘.',
    popo:  '하늘 보고 졸려도 괜찮음. 정상임.',
    jjori: '하늘 = 세계지도임. 한 번 보면 등록됨.',
    chika: '하늘 한 번 보는 것도 작은 의식이에요.',
  },
  m_mood: {
    nova:  '오늘 기분, 한 단어면 충분해...',
    mumu:  '무... 단어.',
    popo:  '한 단어. 길게 안 써도 됨.',
    jjori: '단어 하나 = 일기 1회 인정임.',
    chika: '한 단어 적기, 작은 마무리예요.',
  },
  m_breath: {
    nova:  '눈 감고 1분... 나는 매일 그래.',
    mumu:  '무... 쉼.',
    popo:  '1분만 쉬자. 내가 같이 함.',
    jjori: '쉬는 것도 전략임. 자주 함.',
    chika: '눈 감고 한 호흡, 큰 회복이에요.',
  },
  m_thanks: {
    nova:  '오늘 고마운 사람... 떠오르면 잠깐만 봐줘.',
    mumu:  '무...!',
    popo:  '떠올리는 것만으로 됨.',
    jjori: '마음 원정도 원정임.',
    chika: '한 사람만 떠올려도 충분해요.',
  },
};

// Character-flavored reactions
const P2_REACT = {
  complete: {
    nova:  '오늘도... 빛이 한 조각 늘었어.',
    mumu:  '무... ✨',
    popo:  '잘했음. 이제 좀 누워도 됨.',
    jjori: '원정 성공임. 지도에 표시함.',
    chika: '오늘 하루가 덜 무너졌어요.',
  },
  reject: {
    nova:  '그럼... 다른 별 찾아볼게.',
    mumu:  '무.',
    popo:  '괜찮아. 너무 큰 미션이었을지도.',
    jjori: '후퇴도 전략임. 나 자주 함.',
    chika: '다른 작은 일부터 해볼까요?',
  },
  greet: {
    nova:  '오늘도... 있었네.',
    mumu:  '무...!',
    popo:  '쉬는 중이었음. 너 왔네.',
    jjori: '왔구나. 원정 준비됨.',
    chika: '와줘서 고마워요.',
  },
};

const P2_REJECT_REASONS = [
  '너무 귀찮아요',
  '지금은 밖에 나가기 싫어요',
  '너무 어려워요',
  '이미 했어요',
  '마음에 안 들어요',
  '다른 걸 하고 싶어요',
];

// Items — skin/accessory/background + consumables
const P2_ITEMS = [
  // Accessories
  { id: 'i_ribbon',   cat: 'ACCESSORY',  slot: 'acc', name: '작은 별 리본', price: 30,  consume: false },
  { id: 'i_crown',    cat: 'ACCESSORY',  slot: 'acc', name: '쭈글 왕관',    price: 50,  consume: false },
  { id: 'i_scarf',    cat: 'ACCESSORY',  slot: 'acc', name: '구름 목도리',  price: 40,  consume: false },
  // Skins
  { id: 'i_skin_night', cat: 'SKIN',     slot: 'skin', name: '밤하늘 스킨', price: 80, consume: false },
  { id: 'i_skin_dawn',  cat: 'SKIN',     slot: 'skin', name: '새벽 스킨',   price: 80, consume: false },
  // Backgrounds
  { id: 'i_bg_window', cat: 'BACKGROUND', slot: 'bg',  name: '창가 배경',   price: 60,  consume: false },
  { id: 'i_bg_field',  cat: 'BACKGROUND', slot: 'bg',  name: '작은 들판',   price: 60,  consume: false },
  { id: 'i_bg_night',  cat: 'BACKGROUND', slot: 'bg',  name: '밤하늘 배경', price: 80,  consume: false },
  // Consumables
  { id: 'i_food',  cat: 'FOOD', slot: null, name: '별사탕밥',  price: 5, consume: true, effect: 'hunger' },
  { id: 'i_soap',  cat: 'SOAP', slot: null, name: '구름비누',  price: 7, consume: true, effect: 'dirty' },
  { id: 'i_toy',   cat: 'TOY',  slot: null, name: '작은 공',   price: 5, consume: true, effect: 'bored' },
  { id: 'i_rest',  cat: 'REST', slot: null, name: '자장가 카드', price: 5, consume: true, effect: 'sleep' },
];

const P2_SHOP_TABS = [
  { id: 'ALL', label: '전체' },
  { id: 'SKIN', label: '스킨' },
  { id: 'ACCESSORY', label: '장식' },
  { id: 'BACKGROUND', label: '배경' },
  { id: 'FOOD', label: '밥' },
  { id: 'SOAP', label: '씻기기' },
  { id: 'TOY', label: '놀이' },
  { id: 'REST', label: '휴식' },
];

// Achievements
const P2_ACHIEVES = [
  { id: 'a_d1', type: 'daily',  name: '오늘의 별 하나',     desc: '미션 1개 완료',         reward: 5,  goal: 1, progress: 1, done: true,  claimed: false },
  { id: 'a_d3', type: 'daily',  name: '오늘의 별 세 개',     desc: '미션 3개 완료',         reward: 15, goal: 3, progress: 2, done: false, claimed: false },
  { id: 'a_dr', type: 'daily',  name: '거절도 취향',         desc: '거절 후 다른 미션 완료', reward: 5,  goal: 1, progress: 0, done: false, claimed: false },
  { id: 'a_w1', type: 'weekly', name: '이번 주도 반짝',      desc: '주간 미션 10개 완료',    reward: 40, goal: 10, progress: 6, done: false, claimed: false },
  { id: 'a_w2', type: 'weekly', name: '작은 루틴 수집가',    desc: '3일 이상 미션 완료',     reward: 30, goal: 3, progress: 2, done: false, claimed: false },
  { id: 'a_s1', type: 'attend', name: '첫 별 찍기',          desc: '첫 출석',                reward: 5,  goal: 1, progress: 1, done: true,  claimed: true  },
  { id: 'a_s3', type: 'attend', name: '사흘의 빛',           desc: '3일 연속 출석',          reward: 15, goal: 3, progress: 3, done: true,  claimed: false },
  { id: 'a_s7', type: 'attend', name: '일주일의 방향',       desc: '7일 누적 출석',          reward: 30, goal: 7, progress: 5, done: false, claimed: false },
  { id: 'a_c1', type: 'codex',  name: '첫 친구',             desc: '캐릭터 1종 보유',        reward: 10, goal: 1, progress: 1, done: true,  claimed: true  },
  { id: 'a_c3', type: 'codex',  name: '별친구 수집가',       desc: '캐릭터 3종 보유',        reward: 50, goal: 3, progress: 1, done: false, claimed: false },
  { id: 'a_i1', type: 'item',   name: '첫 스킨',             desc: '스킨 1개 보유',          reward: 10, goal: 1, progress: 0, done: false, claimed: false },
  { id: 'a_i5', type: 'item',   name: '작은 옷장',           desc: '아이템 5개 보유',        reward: 30, goal: 5, progress: 1, done: false, claimed: false },
];

const P2_ACH_TABS = [
  { id: 'all', label: '전체' },
  { id: 'daily', label: '일일' },
  { id: 'weekly', label: '주간' },
  { id: 'attend', label: '출석' },
  { id: 'codex', label: '도감' },
  { id: 'item', label: '아이템' },
];

// Notification seed (character voice)
const P2_NOTIFS = [
  { id: 'n1', who: null,     when: '방금', kind: 'mission', title: '새 미션이 도착했어요', body: '오늘은 작은 일부터 시작해볼까요?', read: false },
  { id: 'n2', who: 'attend', when: '아침', kind: 'attend',  title: '오늘의 출석',           body: '캘린더에 별이 하나 더 찍혔어요.',   read: true  },
  { id: 'n3', who: null,     when: '어제', kind: 'ach',     title: '업적 달성',             body: '“사흘의 빛” 보상이 기다리고 있어요.', read: false },
];

// Status thresholds: 0~100 → label
function statusLabel(v) {
  if (v >= 66) return 'good';
  if (v >= 33) return 'normal';
  return 'bad';
}

// ─── Theme — paper / pencil aesthetic ─────────────────
const P2_THEMES = {
  kraft: {
    name: '크라프트 종이',
    paper:        '#f3ead8',
    paperDeep:    '#ead9bc',
    paperEdge:    '#dcc59c',
    ink:          '#2d2418',
    inkSoft:      '#5b4a32',
    muted:        '#8a7553',
    line:         '#c8b48e',
    accent:       '#c0533f',
    accentSoft:   '#f0c8b6',
    secondary:    '#577da3',
    secondarySoft:'#cfd9e8',
    success:      '#6a8a4a',
    successSoft:  '#d8e0c5',
    star:         '#d99c2c',
    starSoft:     '#f3dca0',
    fur: { main: '#c89c70', shade: '#9c7349', cheek: '#e89b8a' },
  },
  linen: {
    name: '리넨 종이',
    paper:        '#f5f1ea',
    paperDeep:    '#e6e0d3',
    paperEdge:    '#d6cdba',
    ink:          '#23252e',
    inkSoft:      '#4d4f58',
    muted:        '#7c7d86',
    line:         '#cdc7b8',
    accent:       '#a44f6c',
    accentSoft:   '#e9c8d4',
    secondary:    '#4f7286',
    secondarySoft:'#cdd9df',
    success:      '#5a8276',
    successSoft:  '#cdded6',
    star:         '#c89344',
    starSoft:     '#eed8af',
    fur: { main: '#dcd2c2', shade: '#a99e8a', cheek: '#e8a3a3' },
  },
  midnight: {
    name: '먹지 스케치',
    paper:        '#1f2230',
    paperDeep:    '#171927',
    paperEdge:    '#0e1019',
    ink:          '#f0ead8',
    inkSoft:      '#bdb59f',
    muted:        '#807a68',
    line:         '#3a3d4e',
    accent:       '#e89968',
    accentSoft:   '#5a3e2e',
    secondary:    '#7da6c6',
    secondarySoft:'#2e425a',
    success:      '#9bc28a',
    successSoft:  '#324032',
    star:         '#f3d27a',
    starSoft:     '#5a4a22',
    fur: { main: '#c8b88a', shade: '#7a6c4a', cheek: '#d68a8a' },
  },
};

window.P2 = {
  THEMES: P2_THEMES,
  CHARS: P2_CHARS,
  MISSIONS: P2_MISSIONS,
  PHRASES: P2_PHRASES,
  REACT: P2_REACT,
  REJECT_REASONS: P2_REJECT_REASONS,
  ITEMS: P2_ITEMS,
  SHOP_TABS: P2_SHOP_TABS,
  ACHIEVES: P2_ACHIEVES,
  ACH_TABS: P2_ACH_TABS,
  NOTIFS: P2_NOTIFS,
  statusLabel,
};
