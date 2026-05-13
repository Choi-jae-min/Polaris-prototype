// polaris-app.jsx — Main app: state reducer, screen routing, mission flow.

const { useReducer: usePolReducer, useState: usePolAppState } = React;

function polarisInitial(species = 'bear') {
  // Pre-adopted state for prototype landing demo
  return {
    auth: 'in', // 'out' | 'adopt' | 'in'
    email: 'hello@polaris.app',
    name: '모루',
    species,
    shards: 145,
    totalShards: 145,
    cumDone: 8,
    equipped: { hat: 's_beret', acc: null, bg: null },
    owned: ['s_beret'],
    quests: window.POLARIS.QUESTS.map(q => ({ ...q })),
    reaction: 'idle',
  };
}

function polarisReducer(state, action) {
  switch (action.type) {
    case 'AUTH_OK':
      return { ...state, auth: 'adopt' };
    case 'ADOPT':
      return { ...state, species: action.species, name: action.name, auth: 'in' };
    case 'LOGOUT':
      return { ...polarisInitial(), auth: 'out' };
    case 'RESET':
      return polarisInitial();
    case 'COMPLETE_QUEST': {
      const q = state.quests.find(x => x.id === action.id);
      if (!q || q.done) return state;
      return {
        ...state,
        quests: state.quests.map(x => x.id === action.id ? { ...x, done: true } : x),
        shards: state.shards + q.reward,
        totalShards: state.totalShards + q.reward,
        cumDone: state.cumDone + 1,
      };
    }
    case 'BUY': {
      const it = action.item;
      if (state.shards < it.cost || state.owned.includes(it.id)) return state;
      return {
        ...state,
        shards: state.shards - it.cost,
        owned: [...state.owned, it.id],
        equipped: { ...state.equipped, [it.slot]: it.id },
      };
    }
    case 'EQUIP':
      return { ...state, equipped: { ...state.equipped, [action.slot]: action.id } };
    case 'PET':
      return { ...state, reaction: action.reaction };
    default: return state;
  }
}

function PolarisPrototype({ themeKey = 'kraft', startScreen = 'in', forcedResult = null, initialAnimal = 'bear' }) {
  const init = polarisInitial(initialAnimal);
  init.auth = startScreen;
  const [state, dispatch] = usePolReducer(polarisReducer, init);
  const [tab, setTab] = usePolAppState('home');
  const [activeQuest, setActiveQuest] = usePolAppState(null);
  const theme = window.POLARIS.THEMES[themeKey];

  const {
    AuthLogin, AuthAdopt, PolarisHome, PolarisQuests, PolarisShop, PolarisProfile, PolarisNav,
  } = window.POLARIS_SCREENS;

  function petCharacter() {
    const reactions = ['blink', 'happy', 'blink'];
    const r = reactions[Math.floor(Math.random() * reactions.length)];
    dispatch({ type: 'PET', reaction: r });
    setTimeout(() => dispatch({ type: 'PET', reaction: 'idle' }), 500);
  }

  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      background: theme.paper, color: theme.ink,
      fontFamily: '"Gaegu", "Gowun Dodum", system-ui, sans-serif',
    }}>
      {/* top gradient strip (per-theme) */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3,
        background: `linear-gradient(90deg, ${theme.accent}, ${theme.star}, ${theme.secondary}, ${theme.success})`,
        zIndex: 20 }} />

      {state.auth === 'out' && (
        <AuthLogin theme={theme} onAuth={() => dispatch({ type: 'AUTH_OK' })} />
      )}
      {state.auth === 'adopt' && (
        <AuthAdopt theme={theme} onComplete={p => dispatch({ type: 'ADOPT', ...p })} />
      )}
      {state.auth === 'in' && (
        <>
          <div style={{ width: '100%', height: '100%', overflow: 'auto', paddingBottom: 60 }}>
            {tab === 'home' && (
              <PolarisHome state={state} theme={theme} openQuest={setActiveQuest} onPet={petCharacter} />
            )}
            {tab === 'quest' && (
              <PolarisQuests state={state} theme={theme} openQuest={setActiveQuest} />
            )}
            {tab === 'shop' && (
              <PolarisShop state={state} dispatch={dispatch} theme={theme} />
            )}
            {tab === 'profile' && (
              <PolarisProfile state={state} dispatch={dispatch} theme={theme} />
            )}
          </div>
          <PolarisNav tab={tab} setTab={setTab} theme={theme} />
        </>
      )}

      {activeQuest && (
        <window.PolarisMissionFlow
          quest={activeQuest}
          state={state}
          theme={theme}
          forcedResult={forcedResult}
          onClose={() => setActiveQuest(null)}
          onComplete={q => {
            if (q.verify === 'success' || forcedResult === 'success' || (!forcedResult && q.verify !== 'fail')) {
              dispatch({ type: 'COMPLETE_QUEST', id: q.id });
            }
            setActiveQuest(null);
          }}
        />
      )}
    </div>
  );
}

window.PolarisPrototype = PolarisPrototype;
