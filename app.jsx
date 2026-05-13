// app.jsx — main app: state reducer, screen routing, mission flow modal.

const { useReducer, useState } = React;
const { HomeScreen, MissionScreen, MissionFlow, ShopScreen, ProfileScreen,
        AttendanceModal, BottomNav } = window;

function makeInitialState() {
  return {
    catName: '밍치',
    level: 2,
    exp: 35,
    stars: 120,
    status: { hunger: 70, energy: 60, fun: 80 },
    equipped: { hat: null, accessory: null },
    owned: ['a_bow'], // start with bowtie
    missions: window.CONST.MISSION_SEED.map(m => ({ ...m })),
    achievements: window.CONST.ACHIEVE_SEED.map(a => ({ ...a })),
    attendance: [8, 10, 11],
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'COMPLETE_MISSION': {
      const missions = state.missions.map(m => m.id === action.id ? { ...m, done: true } : m);
      const m = state.missions.find(x => x.id === action.id);
      let exp = state.exp + m.exp;
      let level = state.level;
      if (exp >= 100) { exp -= 100; level += 1; }
      return { ...state, missions, stars: state.stars + m.stars, exp, level };
    }
    case 'STATUS_BUMP': {
      const map = { eat: 'hunger', sleep: 'energy', play: 'fun' };
      const k = map[action.kind];
      return { ...state, status: { ...state.status, [k]: Math.min(100, state.status[k] + 15) } };
    }
    case 'BUY': {
      const it = action.item;
      const stars = state.stars - it.cost;
      if (it.consumable) {
        // bump status instantly
        const target = it.effect; // hunger | fun
        return { ...state, stars, status: { ...state.status, [target]: Math.min(100, state.status[target] + 25) } };
      }
      return { ...state, stars, owned: [...state.owned, it.id] };
    }
    case 'EQUIP': {
      return { ...state, equipped: { ...state.equipped, [action.slot]: action.id } };
    }
    case 'RENAME': {
      return { ...state, catName: action.name.slice(0, 10) };
    }
    case 'CHECK_IN': {
      if (state.attendance.includes(action.day)) return state;
      return { ...state, attendance: [...state.attendance, action.day], stars: state.stars + 5 };
    }
    case 'RESET': {
      return makeInitialState();
    }
    default: return state;
  }
}

function PrototypeApp({ themeKey = 'warm' }) {
  const [state, dispatch] = useReducer(reducer, undefined, makeInitialState);
  const [tab, setTab] = useState('home');
  const [activeMission, setActiveMission] = useState(null);
  const [showAttendance, setShowAttendance] = useState(false);

  const theme = window.CONST.THEMES[themeKey];

  function openMission(m) { setActiveMission(m); }
  function completeMission(m) {
    dispatch({ type: 'COMPLETE_MISSION', id: m.id });
    setActiveMission(null);
  }

  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      background: theme.bg, color: theme.text,
      fontFamily: '"Gowun Dodum", "Quicksand", system-ui, sans-serif',
    }}>
      {/* status indicator strip at top — small token of theme */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 4,
        background: `linear-gradient(90deg, ${theme.accent}, ${theme.secondary}, ${theme.success})`,
        zIndex: 25,
      }} />

      <div style={{ width: '100%', height: '100%', overflow: 'auto' }}>
        {tab === 'home' &&
          <HomeScreen state={state} dispatch={dispatch} theme={theme}
            openMission={openMission} openAttendance={() => setShowAttendance(true)} />}
        {tab === 'mission' &&
          <MissionScreen state={state} theme={theme} openMission={openMission} />}
        {tab === 'shop' &&
          <ShopScreen state={state} dispatch={dispatch} theme={theme} />}
        {tab === 'profile' &&
          <ProfileScreen state={state} dispatch={dispatch} theme={theme} />}
      </div>

      <BottomNav tab={tab} setTab={setTab} theme={theme} />

      {activeMission && (
        <MissionFlow mission={activeMission}
          onClose={() => setActiveMission(null)}
          onComplete={completeMission}
          theme={theme} />
      )}

      {showAttendance && (
        <AttendanceModal onClose={() => setShowAttendance(false)}
          state={state} dispatch={dispatch} theme={theme} />
      )}
    </div>
  );
}

window.PrototypeApp = PrototypeApp;
