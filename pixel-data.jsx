// Pixel prototype — data layer
(function() {
  const MISSIONS = [
    { id: 'water',   icon: 'cup',     title: '물 한 잔 마시기',     desc: '컵이나 텀블러를 찍어 올려주세요.',  reward: 10, type: 'DAILY', force: 'success' },
    { id: 'walk',    icon: 'shoe',    title: '5분 산책하기',         desc: '바깥 풍경이나 신발을 찍어주세요.',  reward: 20, type: 'DAILY', force: 'success' },
    { id: 'desk',    icon: 'desk',    title: '책상 정리하기',         desc: '깨끗해진 책상을 찍어주세요.',       reward: 15, type: 'DAILY', force: 'success' },
    { id: 'book',    icon: 'book',    title: '책 10페이지 읽기',     desc: '읽은 페이지를 찍어 올려주세요.',    reward: 25, type: 'NORMAL', force: 'success' },
    { id: 'stretch', icon: 'arm',     title: '스트레칭 1분',         desc: '스트레칭 후 사진을 올려주세요.',    reward: 10, type: 'DAILY', force: 'success' },
    { id: 'diary',   icon: 'pen',     title: '한 줄 일기',            desc: '오늘의 한 줄을 적은 사진을.',       reward: 15, type: 'NORMAL', force: 'fail' },
    { id: 'sun',     icon: 'sun',     title: '햇빛 5분 보기',         desc: '하늘이나 창문을 찍어주세요.',       reward: 10, type: 'DAILY', force: 'success' },
  ];

  const WEEKLY = [
    { id: 'w-daily3', title: '일일 미션 3회 성공', reward: 50, goal: 3, progress: 1 },
    { id: 'w-walk2',  title: '산책 미션 2회 성공', reward: 70, goal: 2, progress: 0 },
  ];

  const ITEMS = [
    // head
    { id: 'hat-cap',   slot: 'head', name: '별 캡',       price: 50,  art: 'cap' },
    { id: 'hat-crown', slot: 'head', name: '작은 왕관',    price: 120, art: 'crown' },
    { id: 'hat-band',  slot: 'head', name: '머리띠',       price: 40,  art: 'band' },
    // face
    { id: 'face-glass', slot: 'face', name: '독서 안경',   price: 60,  art: 'glasses' },
    { id: 'face-mask',  slot: 'face', name: '귀여운 마스크',price: 30,  art: 'mask' },
    // body
    { id: 'body-cape',  slot: 'body', name: '별빛 망토',   price: 100, art: 'cape' },
    { id: 'body-vest',  slot: 'body', name: '산책 조끼',   price: 70,  art: 'vest' },
    // bg
    { id: 'bg-night',   slot: 'bg',   name: '밤하늘',       price: 80,  art: 'night' },
    { id: 'bg-meadow',  slot: 'bg',   name: '풀밭',          price: 60,  art: 'meadow' },
  ];

  const ACHIEVEMENTS = [
    { id: 'first',   title: '첫 미션 성공',    desc: '미션 1회 성공',        reward: 20,  done: true,  date: '05.10' },
    { id: 'routine', title: '루틴 시작',      desc: '일일 미션 3회 성공',    reward: 50,  done: false, progress: '1/3' },
    { id: 'star100', title: '작은 별 수집가',  desc: '별조각 100개 획득',     reward: 30,  done: true,  date: '05.11' },
    { id: 'dressup', title: '꾸미기 입문',    desc: '아이템 1개 구매',       reward: 20,  done: false, progress: '0/1' },
    { id: 'week7',   title: '꾸준한 하루',    desc: '일일 미션 7회 성공',    reward: 100, done: false, progress: '4/7' },
    { id: 'walk3',   title: '산책의 시작',    desc: '산책 미션 3회 성공',    reward: 40,  done: false, progress: '1/3' },
  ];

  const SEASONS = [
    { id: 'prince',  title: '어린왕자 시즌',  desc: '별을 관찰하고 짧은 문장을 필사하기', when: '곧 열림' },
    { id: 'workout', title: '운동 시즌',      desc: '스트레칭·산책·물 마시기 챌린지',   when: '준비 중' },
  ];

  const LCD_THEMES = {
    avocado: {
      label: '아보카도', bezel: '#3a3526', bezelLight: '#5a513a', bezelEdge: '#1d1a12',
      lcd: '#a8b85a', lcdDark: '#5a6b1e', ink: '#1d2310', highlight: '#dde58e', shade: '#7d8e3a',
      accentBtn: '#d33b3b', accentBtnB: '#3b8fd3', accentBtnC: '#e6c44a',
    },
    coral: {
      label: '코랄', bezel: '#5a3434', bezelLight: '#7e4848', bezelEdge: '#2e1a1a',
      lcd: '#f6c8a8', lcdDark: '#a86a4a', ink: '#3a1a10', highlight: '#fde4d0', shade: '#cf8d6a',
      accentBtn: '#e85a3b', accentBtnB: '#4ea5c9', accentBtnC: '#f3d56a',
    },
    iris: {
      label: '아이리스', bezel: '#2f2f5a', bezelLight: '#48487e', bezelEdge: '#181833',
      lcd: '#c8b8f6', lcdDark: '#5a4aa0', ink: '#1a103a', highlight: '#e4d8fd', shade: '#8a76c9',
      accentBtn: '#e6406e', accentBtnB: '#4ac9b4', accentBtnC: '#f6d048',
    },
  };

  window.PixelData = { MISSIONS, WEEKLY, ITEMS, ACHIEVEMENTS, SEASONS, LCD_THEMES };
})();
