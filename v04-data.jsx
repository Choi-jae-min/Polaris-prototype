// v04-data.jsx — Polaris v0.4 MVP PRD seed data.
// 3 characters (노바/무무/쪼리), 3 statuses (허기/피로/청결),
// 9 survey questions, missions with 2 completion Qs, items per PRD, achievements.

const V04_CHARS = [
  {
    id: 'nova',
    name: '노바',
    en: 'Nova',
    tagline: '자기가 별이었다는 걸 까먹은 별알',
    keywords: ['다정함', '조심스러움', '작게 알아봐줌'],
    intro: '한때 길을 비추던 별이었다는 걸 까먹은 별알이에요. 말은 조금 느리지만, 당신이 작은 일을 해낼 때마다 빛을 조금씩 되찾아요.',
    sample: '오늘도... 작은 별 하나 만들까?',
    speech: { tone: 'gentle' },
  },
  {
    id: 'mumu',
    name: '무무',
    en: 'Mumu',
    tagline: '"무..."밖에 못 하는 작은 별나무',
    keywords: ['말 없음', '하찮음', '은근 다정'],
    intro: '말을 많이 하지 못해요. 하지만 당신이 작은 일을 해내면 잎이 조금씩 움직여요. 무무의 "무..."는 가끔 고맙다는 뜻일지도 몰라요.',
    sample: '무...',
    speech: { tone: 'mu' },
  },
  {
    id: 'jjori',
    name: '쪼리',
    en: 'Jjori',
    tagline: '현관까지 가면 세계여행이라고 믿는 별쥐',
    keywords: ['시크한 척', '겁 많음', '허세'],
    intro: '늘 가방을 메고 있지만 멀리 가진 못해요. 그래도 현관까지 가는 일을 아주 큰 모험이라고 믿어요. 작은 행동을 너무 크게 부풀리는 재능이 있어요.',
    sample: '집 앞도 밖임. 반박 안 받음.',
    speech: { tone: 'bold' },
  },
];

// ── 9-question survey (PRD §5.4) ───────────────────────────
const V04_SURVEY = [
  {
    code: 'LIVING_TYPE',
    bubble: {
      nova:  '너의 하루는 보통 어디서 시작돼?',
      mumu:  '무... 집?',
      jjori: '기지 형태 확인. 어디서 잠?',
    },
    options: [
      { value: 'LIVING_ALONE',  label: '혼자 살고 있어요' },
      { value: 'WITH_FAMILY',   label: '가족과 함께 살아요' },
      { value: 'WITH_ROOMMATE', label: '룸메이트와 살아요' },
      { value: 'OTHER',         label: '그때그때 달라요' },
    ],
  },
  {
    code: 'WAKEUP_TIME',
    bubble: {
      nova:  '보통 몇 시쯤 하루가 시작돼?',
      mumu:  '무... 일어남?',
      jjori: '기상 보고. 시각은?',
    },
    options: [
      { value: 'BEFORE_7',     label: '7시 이전' },
      { value: 'BETWEEN_7_9',  label: '7시 ~ 9시' },
      { value: 'BETWEEN_9_12', label: '9시 ~ 12시' },
      { value: 'AFTER_12',     label: '12시 이후' },
      { value: 'IRREGULAR',    label: '매일 달라요' },
    ],
  },
  {
    code: 'SLEEP_TIME',
    bubble: {
      nova:  '잠은 보통 몇 시쯤 들어?',
      mumu:  '무... 잠.',
      jjori: '취침 시각 보고.',
    },
    options: [
      { value: 'BEFORE_23',     label: '23시 이전' },
      { value: 'BETWEEN_23_1',  label: '23시 ~ 1시' },
      { value: 'AFTER_1',       label: '1시 이후' },
      { value: 'IRREGULAR',     label: '매일 달라요' },
    ],
  },
  {
    code: 'MISSION_INTENSITY',
    bubble: {
      nova:  '오늘 받을 미션은 얼마나 작게 시작할까?',
      mumu:  '무... 크기?',
      jjori: '원정 난이도 설정. 신중히.',
    },
    options: [
      { value: 'VERY_LIGHT', label: '진짜 아주 작은 것부터' },
      { value: 'LIGHT',      label: '5분 안에 할 수 있는 것' },
      { value: 'NORMAL',     label: '10분 정도는 괜찮아요' },
      { value: 'CHALLENGE',  label: '조금 도전적인 것도 가능' },
    ],
  },
  {
    code: 'BURDEN_TYPE',
    bubble: {
      nova:  '요즘 제일 부담되는 종류는 뭐야?',
      mumu:  '무... 싫음?',
      jjori: '회피 영역 보고. 솔직히.',
    },
    options: [
      { value: 'OUTDOOR',   label: '밖에 나가는 것' },
      { value: 'CLEANING',  label: '정리·청소' },
      { value: 'BODY_CARE', label: '몸을 움직이는 것' },
      { value: 'RECORDING', label: '글로 기록하는 것' },
      { value: 'SOCIAL',    label: '누군가에게 연락하는 것' },
      { value: 'NONE',      label: '특별히 없어요' },
    ],
  },
  {
    code: 'SUPPORT_GOAL',
    bubble: {
      nova:  '내가 어떤 도움이 되면 좋겠어?',
      mumu:  '무... 도움?',
      jjori: '본 원정대의 목적은?',
    },
    options: [
      { value: 'START_DAY',    label: '하루를 시작하는 도움' },
      { value: 'GO_OUTSIDE',   label: '집 밖으로 나가는 계기' },
      { value: 'CLEAN_SPACE',  label: '공간을 정리하는 계기' },
      { value: 'TAKE_CARE',    label: '나를 돌보는 계기' },
      { value: 'RECORD_MOOD',  label: '기분을 기록하는 계기' },
      { value: 'JUST_TALK',    label: '그냥 말 걸어주는 느낌' },
    ],
  },
  {
    code: 'NOTIFICATION_TIME',
    bubble: {
      nova:  '언제 말 걸어주면 좋아?',
      mumu:  '무... 시간?',
      jjori: '교신 시각 설정.',
    },
    options: [
      { value: 'MORNING',   label: '오전' },
      { value: 'AFTERNOON', label: '오후' },
      { value: 'EVENING',   label: '저녁' },
      { value: 'NIGHT',     label: '밤' },
      { value: 'NONE',      label: '알림은 받고 싶지 않아요' },
    ],
  },
  {
    code: 'WEATHER',
    bubble: {
      nova:  '날씨에 맞춰 미션을 골라줘도 될까?',
      mumu:  '무... 하늘?',
      jjori: '기상 데이터 사용 여부.',
    },
    options: [
      { value: 'REGION_SEOUL',  label: '서울 · 날씨 반영' },
      { value: 'REGION_BUSAN',  label: '부산 · 날씨 반영' },
      { value: 'REGION_JEJU',   label: '제주 · 날씨 반영' },
      { value: 'REGION_OTHER',  label: '그 외 지역 · 날씨 반영' },
      { value: 'NO_WEATHER',    label: '날씨는 반영하지 말아줘요' },
    ],
  },
  {
    code: 'SPEECH_PREF',
    bubble: {
      nova:  '내 말투, 어떤 게 편해?',
      mumu:  '무... 말?',
      jjori: '대화 형식 입력 바람.',
    },
    options: [
      { value: 'GENTLE', label: '다정하게 말해줘' },
      { value: 'FUNNY',  label: '좀 웃기게 말해줘' },
      { value: 'SHORT',  label: '짧게 말해줘' },
      { value: 'HONEST', label: '솔직하게 말해줘' },
    ],
  },
];

// Mission templates with 2-question completion (PRD §7.4)
const V04_MISSIONS = [
  {
    id: 'm_water', cat: 'BASIC_ROUTINE', icon: 'water',
    title: '물 한 컵 마시기', mins: 1, diff: 1, reward: 5, exp: 8,
    q1: '물 마시기 전이랑 후가 조금 달랐어?',
    q2: '지금 몸이 전보다 조금 덜 마른 느낌이야?',
    voice: {
      nova:  '물 한 컵 마셔볼래? 나도 빛 좀 마셔볼게.',
      mumu:  '무... 물.',
      jjori: '물 마시면 원정 준비 완료임. 현관은 선택.',
    },
  },
  {
    id: 'm_window', cat: 'SPACE_RESET', icon: 'window',
    title: '창문 3분 열기', mins: 3, diff: 1, reward: 7, exp: 10,
    q1: '창문을 열었을 때 어떤 소리가 들렸어?',
    q2: '방 공기가 조금 달라진 것 같았어?',
    voice: {
      nova:  '창문을 조금 열면... 오늘 공기도 별이 될 수 있어.',
      mumu:  '무우... 창문.',
      jjori: '창문 열기. 바깥과의 협상 시작.',
    },
  },
  {
    id: 'm_sky', cat: 'OUTDOOR_LIGHT', icon: 'sky',
    title: '하늘 한 번 보고 오기', mins: 1, diff: 2, reward: 10, exp: 15,
    q1: '오늘 하늘 색깔은 어땠어?',
    q2: '하늘을 보고 나서 기분이 아주 조금이라도 달라졌어?',
    voice: {
      nova:  '멀리 안 가도 돼. 하늘 한 번만 봐도 충분해.',
      mumu:  '무... 하늘.',
      jjori: '하늘 = 세계지도임. 한 번 보면 등록됨.',
    },
  },
  {
    id: 'm_desk', cat: 'SPACE_RESET', icon: 'desk',
    title: '책상 위 물건 하나 치우기', mins: 2, diff: 1, reward: 7, exp: 10,
    q1: '어떤 물건을 치웠어?',
    q2: '치운 뒤에 책상 한 칸이 조금 달라졌어?',
    voice: {
      nova:  '책상 위에 별이 한 톨 깔린 것 같아. 그것만 줍자.',
      mumu:  '무... 책상.',
      jjori: '책상 정리. 1cm 전진도 전진임.',
    },
  },
  {
    id: 'm_mood', cat: 'MIND_RECORD', icon: 'pen',
    title: '오늘 기분 한 단어 적기', mins: 1, diff: 1, reward: 6, exp: 9,
    q1: '오늘 기분을 한 단어로 적으면 뭐야?',
    q2: '그 단어가 나온 이유를 아주 짧게 말해줄래?',
    voice: {
      nova:  '오늘 기분... 한 단어면 충분해.',
      mumu:  '무... 단어.',
      jjori: '단어 한 개 = 일기 1회 인정임.',
    },
  },
  {
    id: 'm_door', cat: 'OUTDOOR_LIGHT', icon: 'door',
    title: '현관까지 다녀오기', mins: 2, diff: 2, reward: 8, exp: 12,
    q1: '오늘 바깥 공기는 어땠어?',
    q2: '밖에서 제일 먼저 눈에 들어온 색은 뭐였어?',
    voice: {
      nova:  '쪼리가 현관 밖을 3분만 믿어보자고 해. 그렇대.',
      mumu:  '무? 현관.',
      jjori: '현관까지 가볼래? 쪼리 기준 원정임.',
    },
  },
  {
    id: 'm_stretch', cat: 'BODY_CARE', icon: 'stretch',
    title: '목·어깨 10초 돌리기', mins: 1, diff: 1, reward: 5, exp: 8,
    q1: '어깨가 처음보다 조금 가벼워진 것 같아?',
    q2: '오늘 가장 뻐근했던 곳은 어디였어?',
    voice: {
      nova:  '어깨를 한 번 돌리면... 나도 같이 돌아볼게.',
      mumu:  '무.',
      jjori: '몸을 푸는 것도 출발 준비임.',
    },
  },
  {
    id: 'm_breath', cat: 'REST_RECOVERY', icon: 'rest',
    title: '눈 감고 1분 쉬기', mins: 1, diff: 1, reward: 5, exp: 8,
    q1: '눈을 감았을 때 가장 먼저 떠오른 게 뭐였어?',
    q2: '쉰 다음 어깨가 조금 풀렸어?',
    voice: {
      nova:  '눈 감고 1분... 나는 매일 그래.',
      mumu:  '무... 쉼.',
      jjori: '쉬는 것도 전략임. 자주 함.',
    },
  },
  {
    id: 'm_thanks', cat: 'SOCIAL_LIGHT', icon: 'heart',
    title: '고마운 사람 떠올리기', mins: 2, diff: 1, reward: 6, exp: 9,
    q1: '누가 떠올랐어?',
    q2: '그 사람한테 한 줄 인사한다면 뭐라고 할래?',
    voice: {
      nova:  '오늘 고마운 사람... 떠오르면 잠깐만 봐줘.',
      mumu:  '무...!',
      jjori: '마음 원정도 원정임.',
    },
  },
];

const V04_REJECT_REASONS = [
  '너무 귀찮아요',
  '지금은 밖에 나가기 싫어요',
  '너무 어려워요',
  '이미 했어요',
  '마음에 안 들어요',
  '다른 걸 하고 싶어요',
  '시간이 없어요',
];

const V04_REJECT_REACT = {
  nova:  '괜찮아. 그럼 다른 별 찾아볼게.',
  mumu:  '무.',
  jjori: '후퇴도 전략임. 나 자주 함.',
};

const V04_COMPLETE_REACT = {
  nova:  ['정말 했구나. 오늘 별 하나 생겼어.', '그 색을 기억해둘게. 나중에 길 잃으면 꺼내볼 수 있게.', '작은 일이지만, 나한텐 꽤 컸어.'],
  mumu:  ['무!', '무우...', '무... ✨'],
  jjori: ['했다? 그럼 됐음.', '오늘 원정 기록에 남김.', '별거 아닌데 별조각 됨. 이상하지만 좋음.'],
};

const V04_GREET = {
  nova:  '오늘도... 있었네.',
  mumu:  '무...!',
  jjori: '왔구나. 원정 준비됨.',
};

// Items (PRD §9.4 — strictly SKIN/ACCESSORY/BACKGROUND/FOOD/SOAP)
const V04_ITEMS = [
  { id: 'i_ribbon',     cat: 'ACCESSORY',  slot: 'acc',  name: '작은 별 리본', price: 30,  consume: false },
  { id: 'i_crown',      cat: 'ACCESSORY',  slot: 'acc',  name: '쭈글 왕관',    price: 50,  consume: false },
  { id: 'i_scarf',      cat: 'ACCESSORY',  slot: 'acc',  name: '구름 목도리',  price: 40,  consume: false },
  { id: 'i_skin_night', cat: 'SKIN',       slot: 'skin', name: '밤하늘 스킨',  price: 80,  consume: false },
  { id: 'i_skin_dawn',  cat: 'SKIN',       slot: 'skin', name: '새벽 스킨',    price: 70,  consume: false },
  { id: 'i_bg_window',  cat: 'BACKGROUND', slot: 'bg',   name: '창가 배경',    price: 60,  consume: false },
  { id: 'i_bg_field',   cat: 'BACKGROUND', slot: 'bg',   name: '작은 들판',    price: 60,  consume: false },
  { id: 'i_bg_night',   cat: 'BACKGROUND', slot: 'bg',   name: '밤하늘 배경',  price: 80,  consume: false },
  { id: 'i_food',       cat: 'FOOD',       slot: null,   name: '별사탕밥',     price: 5,   consume: true, effect: 'hunger' },
  { id: 'i_soap',       cat: 'SOAP',       slot: null,   name: '구름비누',     price: 7,   consume: true, effect: 'cleanliness' },
];

const V04_SHOP_TABS = [
  { id: 'ALL', label: '전체' },
  { id: 'SKIN', label: '스킨' },
  { id: 'ACCESSORY', label: '장식' },
  { id: 'BACKGROUND', label: '배경' },
  { id: 'FOOD', label: '밥' },
  { id: 'SOAP', label: '씻기기' },
];

// Mock 별조각 묶음 (PRD §11.2)
const V04_MOCK_PACKS = [
  { id: 'p_small', name: '작은 별조각 묶음', stars: 100, price: '₩0 Mock' },
  { id: 'p_med',   name: '반짝 별조각 묶음', stars: 300, price: '₩0 Mock' },
  { id: 'p_big',   name: '은하 별조각 묶음', stars: 700, price: '₩0 Mock' },
];

// Care actions (PRD §4.5)
const V04_CARE = [
  { id: 'feed',  stat: 'hunger',      label: '밥 주기',   costStar: 3, costItem: 'i_food' },
  { id: 'sleep', stat: 'fatigue',     label: '재우기',    costStar: 0, costItem: null },
  { id: 'wash',  stat: 'cleanliness', label: '씻기기',    costStar: 5, costItem: 'i_soap' },
];

const V04_CARE_REACT = {
  feed:  {
    nova:  '먹는 중... 빛도 맛이 있구나.',
    mumu:  '무...! (얌)',
    jjori: '식사 보급 확인. 원정 가능 상태임.',
  },
  sleep: {
    nova:  '잠깐만 눈 감을게... 좋다.',
    mumu:  '무... 자.',
    jjori: '원정대 휴식. 전략임.',
  },
  wash:  {
    nova:  '깨끗해진 별빛... 좋아.',
    mumu:  '무. (반짝)',
    jjori: '청결 점검 완료. 원정 가능.',
  },
};

// Achievements (PRD §12)
const V04_ACHIEVES = [
  { id: 'a_d1', type: 'daily',  name: '오늘의 별 하나',     desc: '오늘 미션 1개 완료',           reward: 5,  goal: 1, progress: 1, done: true,  claimed: false },
  { id: 'a_d3', type: 'daily',  name: '오늘의 별 세 개',     desc: '오늘 미션 3개 완료',           reward: 15, goal: 3, progress: 1, done: false, claimed: false },
  { id: 'a_dr', type: 'daily',  name: '다른 별 찾기',        desc: '거절 후 다음 미션 받기',       reward: 3,  goal: 1, progress: 0, done: false, claimed: false },
  { id: 'a_da', type: 'daily',  name: '말해줘서 고마워',     desc: '완료 질의응답 1회',            reward: 5,  goal: 1, progress: 0, done: false, claimed: false },
  { id: 'a_ds', type: 'daily',  name: '오늘의 자랑',         desc: '캐릭터 카드 공유 1회',         reward: 10, goal: 1, progress: 0, done: false, claimed: false },
  { id: 'a_w1', type: 'weekly', name: '이번 주도 반짝',      desc: '주간 미션 10개 완료',          reward: 40, goal: 10, progress: 4, done: false, claimed: false },
  { id: 'a_w2', type: 'weekly', name: '작은 루틴 수집가',    desc: '3일 이상 미션 완료',           reward: 30, goal: 3, progress: 2, done: false, claimed: false },
  { id: 'a_w3', type: 'weekly', name: '거절하고도 해냄',     desc: '거절 후 완료 3회',             reward: 20, goal: 3, progress: 0, done: false, claimed: false },
  { id: 'a_i1', type: 'item',   name: '첫 스킨',             desc: '스킨 1개 보유',                reward: 10, goal: 1, progress: 0, done: false, claimed: false },
  { id: 'a_i2', type: 'item',   name: '나만의 이름',         desc: '캐릭터 이름 설정',             reward: 5,  goal: 1, progress: 1, done: true,  claimed: true  },
  { id: 'a_s1', type: 'attend', name: '첫 별 찍기',          desc: '첫 출석',                     reward: 5,  goal: 1, progress: 1, done: true,  claimed: true  },
];

const V04_ACH_TABS = [
  { id: 'all',    label: '전체' },
  { id: 'daily',  label: '일일' },
  { id: 'weekly', label: '주간' },
  { id: 'attend', label: '출석' },
  { id: 'item',   label: '아이템' },
];

// Notifications (character voice)
const V04_NOTIFS = [
  { id: 'n1', when: '방금', kind: 'mission', title: '새 미션이 도착했어요', body: '오늘 작은 별 하나, 같이 만들어볼래?', read: false },
  { id: 'n2', when: '아침', kind: 'attend',  title: '오늘의 출석',         body: '캘린더에 별이 하나 더 찍혔어요.',   read: true  },
  { id: 'n3', when: '어제', kind: 'ach',     title: '업적 달성',           body: '"오늘의 별 하나" 보상이 기다리고 있어요.', read: false },
  { id: 'n4', when: '어제', kind: 'mission', title: '오늘 별조각 하나 미수령', body: '미션 하나만 더 해볼까?',          read: true  },
];

// Level thresholds (PRD §4.6)
const V04_LEVELS = [
  { lv: 1, exp: 0 },
  { lv: 2, exp: 50 },
  { lv: 3, exp: 120 },
  { lv: 4, exp: 250 },
  { lv: 5, exp: 500 },
];

function v04StatusLabel(v) {
  if (v >= 66) return 'good';
  if (v >= 33) return 'normal';
  return 'bad';
}

function v04StatusKo(v) {
  if (v >= 66) return '좋음';
  if (v >= 33) return '보통';
  return '나쁨';
}

window.V04 = {
  CHARS: V04_CHARS,
  SURVEY: V04_SURVEY,
  MISSIONS: V04_MISSIONS,
  REJECT_REASONS: V04_REJECT_REASONS,
  REJECT_REACT: V04_REJECT_REACT,
  COMPLETE_REACT: V04_COMPLETE_REACT,
  GREET: V04_GREET,
  ITEMS: V04_ITEMS,
  SHOP_TABS: V04_SHOP_TABS,
  MOCK_PACKS: V04_MOCK_PACKS,
  CARE: V04_CARE,
  CARE_REACT: V04_CARE_REACT,
  ACHIEVES: V04_ACHIEVES,
  ACH_TABS: V04_ACH_TABS,
  NOTIFS: V04_NOTIFS,
  LEVELS: V04_LEVELS,
  statusLabel: v04StatusLabel,
  statusKo: v04StatusKo,
};
