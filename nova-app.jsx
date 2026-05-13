(function(){
// nova-app.jsx — top-level shell: state machine, routing, tweaks, toast/celebration
const { useState: useAS, useEffect: useAE, useReducer: useAR } = React;

// ─── Initial state ─────────────────────────────────
const INITIAL_STATE = {
  authed: false,
  hatched: false,
  name: '별이',
  email: 'hello@polaris.app',
  level: 3,
  exp: 100,                   // EXP toward next level
  shards: 240,
  totalShards: 740,
  streak: 4,
  cumDone: 12,
  reaction: 'idle',
  care: { hunger: 72, sleepiness: 58, mood: 81 },
  cooldown: {},
  equipped: { HEAD: 'h_starcap', FACE: null, BODY: null, BACKGROUND: 'bg_meadow', EFFECT: null },
  owned: ['h_starcap', 'bg_meadow'],
  quests: [],
};

function reducer(state, action) {
  switch (action.type) {
    case 'AUTH': return { ...state, authed: true };
    case 'LOGOUT': return { ...INITIAL_STATE };
    case 'HATCH': return { ...state, hatched: true, name: action.name };
    case 'COMPLETE_QUEST': {
      const q = action.quest;
      const quests = state.quests.map(x => x.id === q.id ? { ...x, done: true, progress: x.target || x.progress } : x);
      const newExp = state.exp + q.exp;
      const newShards = state.shards + q.star;
      const newTotal = state.totalShards + q.star;
      // Level up?
      const need = window.NOVA.LEVELS[state.level] || 9999;
      const leveled = newExp >= need;
      return {
        ...state,
        quests,
        exp: leveled ? newExp - need : newExp,
        level: leveled ? state.level + 1 : state.level,
        shards: newShards,
        totalShards: newTotal,
        cumDone: state.cumDone + 1,
        reaction: 'happy',
        care: { ...state.care, mood: Math.min(100, state.care.mood + 8) },
        _leveled: leveled,
      };
    }
    case 'CLEAR_LEVELED': return { ...state, _leveled: false };
    case 'BUY': {
      if (state.shards < action.item.price) return state;
      return {
        ...state,
        shards: state.shards - action.item.price,
        owned: state.owned.includes(action.item.id) ? state.owned : [...state.owned, action.item.id],
        // Auto-equip on first buy
        equipped: action.item.slot && !action.item.consumable
          ? { ...state.equipped, [action.item.slot]: action.item.id }
          : state.equipped,
      };
    }
    case 'EQUIP':
      return { ...state, equipped: { ...state.equipped, [action.slot]: action.id }, reaction: 'happy' };
    case 'CARE': {
      const cfg = window.NOVA.CARE.find(c => c.id === action.id);
      const next = { ...state.care };
      if (cfg.id === 'feed') next.hunger = Math.min(100, next.hunger + 22);
      if (cfg.id === 'play') next.mood = Math.min(100, next.mood + 22);
      if (cfg.id === 'sleep') next.sleepiness = Math.max(0, next.sleepiness - 30);
      return { ...state, care: next, reaction: 'happy', cooldown: { ...state.cooldown, [action.id]: Date.now() + 6000 } };
    }
    case 'PET':
      return { ...state, reaction: 'happy', care: { ...state.care, mood: Math.min(100, state.care.mood + 4) } };
    case 'IDLE':
      return state.reaction === 'idle' ? state : { ...state, reaction: 'idle' };
    case 'CLAIM_ACH': {
      const ach = window.NOVA.ACH.find(a => a.id === action.id);
      if (!ach || ach.state !== 'CLAIMABLE') return state;
      ach.state = 'COMPLETED';
      return { ...state, shards: state.shards + ach.reward, totalShards: state.totalShards + ach.reward };
    }
    case 'RESET': return { ...INITIAL_STATE };
    default: return state;
  }
}

// ─── Toast notif ──────────────────────────────────
function Toast({ msg, theme }) {
  if (!msg) return null;
  return (
    <div style={{
      position: 'absolute', left: '50%', top: 70, zIndex: 60,
      transform: 'translateX(-50%)',
      padding: '10px 16px',
      background: theme.ink, color: theme.bg,
      borderRadius: 999, fontSize: 12, fontWeight: 600,
      boxShadow: `0 6px 20px ${theme.bgDeep}aa`,
      animation: 'nova-toast 2s ease forwards',
      whiteSpace: 'nowrap',
    }}>{msg}</div>
  );
}

// ─── Level-up modal ───────────────────────────────
function LevelUpModal({ open, theme, state, onClose }) {
  if (!open) return null;
  const stage = window.NOVA.STAGES.find(s => state.level >= s.min && state.level <= s.max);
  const isNewStage = state.level === stage.min;
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 70,
      background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(3px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 22, animation: 'nova-fade 0.3s',
    }}>
      <div style={{
        width: '100%', maxWidth: 320,
        background: theme.bg, color: theme.ink,
        border: `1px solid ${theme.star}`,
        borderRadius: 20, padding: '24px 22px',
        textAlign: 'center',
        animation: 'nova-pop 0.5s ease',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* shower of stars */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i} style={{
              position: 'absolute',
              left: `${(i * 37) % 100}%`,
              top: `-10%`,
              color: theme.star,
              fontSize: 14 + (i % 3) * 4,
              animation: `nova-fall ${1.5 + (i % 5) * 0.3}s ${i * 0.06}s ease-out forwards`,
            }}>{i % 2 ? '✦' : '✧'}</span>
          ))}
        </div>
        <div style={{ fontSize: 10, color: theme.muted, letterSpacing: 3, marginBottom: 4 }}>LEVEL UP</div>
        <div style={{ fontFamily: "'Gowun Batang', serif", fontSize: 24, fontWeight: 700, color: theme.star }}>
          LV.{state.level}
        </div>
        <div style={{ margin: '14px 0' }}>
          <window.NOVA_VISUAL.NovaCreature stage={stage.id} accessories={state.equipped} theme={theme} size={140} reaction="happy" />
        </div>
        {isNewStage && (
          <div style={{
            padding: '8px 12px',
            background: theme.starSoft + '66', color: theme.star,
            border: `1px solid ${theme.star}55`,
            borderRadius: 999, fontSize: 11, fontWeight: 700,
            display: 'inline-block', marginBottom: 8,
          }}>
            ✨ 새 단계 · {stage.title} ({stage.en})
          </div>
        )}
        <div style={{ fontSize: 13, color: theme.inkSoft, lineHeight: 1.6, fontFamily: "'Gowun Batang', serif" }}>
          {state.name}가 한 뼘 더 자랐어요.<br/>
          더 멋진 별빛들이 상점에서 기다리고 있어요.
        </div>
        <button onClick={onClose} style={{
          appearance: 'none', font: 'inherit', cursor: 'pointer',
          marginTop: 18, padding: '10px 22px',
          background: theme.star, color: theme.bgDeep,
          border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 700,
          width: '100%',
        }}>계속하기</button>
      </div>
    </div>
  );
}

// ─── Main shell ───────────────────────────────────
function NovaShell({ initialTheme = 'dawn', forceScreen, demoFlow, forcedAIResult }) {
  const [state, dispatch] = useAR(reducer, INITIAL_STATE, (s) => ({ ...s, quests: window.NOVA?.QUESTS || [] }));
  const [tab, setTab] = useAS('home');
  const [activeQuest, setActiveQuest] = useAS(null);
  const [toastMsg, setToastMsg] = useAS(null);
  const [themeKey, setThemeKey] = useAS(initialTheme);
  const theme = window.NOVA.THEMES[themeKey];

  // Boot directly to a specific screen if requested
  useAE(() => {
    if (forceScreen === 'home' || forceScreen === 'quests' || forceScreen === 'shop' || forceScreen === 'sky' || forceScreen === 'me') {
      dispatch({ type: 'AUTH' }); dispatch({ type: 'HATCH', name: '별이' });
      if (forceScreen === 'quests') setTab('quest');
      if (forceScreen === 'shop') setTab('shop');
      if (forceScreen === 'sky') setTab('sky');
      if (forceScreen === 'me') setTab('me');
    }
    if (forceScreen === 'hatch') dispatch({ type: 'AUTH' });
  }, [forceScreen]);

  // Demo flow — auto-open first quest after a moment
  useAE(() => {
    if (demoFlow && state.authed && state.hatched && !activeQuest) {
      const t = setTimeout(() => {
        const q = state.quests.find(x => x.type === 'DAILY' && !x.done);
        if (q) setActiveQuest(q);
      }, 600);
      return () => clearTimeout(t);
    }
  }, [demoFlow, state.authed, state.hatched]);

  // Idle reset
  useAE(() => {
    if (state.reaction === 'happy') {
      const t = setTimeout(() => dispatch({ type: 'IDLE' }), 1800);
      return () => clearTimeout(t);
    }
  }, [state.reaction]);

  // Level up dispatch
  useAE(() => {
    if (state._leveled) {
      // keep modal open
    }
  }, [state._leveled]);

  function pushToast(msg) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2000);
  }

  function handleComplete({ quest, result }) {
    setActiveQuest(null);
    if (result === 'success') {
      dispatch({ type: 'COMPLETE_QUEST', quest });
      pushToast(`별조각 +${quest.star} · EXP +${quest.exp}`);
    } else if (result === 'review') {
      pushToast('관리자 검토 대기열에 추가됨');
    }
  }

  // ─── Render ──────────────────────────
  let body;
  if (!state.authed) {
    body = <window.NOVA_SCREENS_A.NovaLogin theme={theme} onLogin={() => dispatch({ type: 'AUTH' })} />;
  } else if (!state.hatched) {
    body = <window.NOVA_SCREENS_A.NovaHatch theme={theme} onComplete={({ name }) => dispatch({ type: 'HATCH', name })} />;
  } else {
    let main;
    if (tab === 'home')  main = <window.NOVA_SCREENS_A.NovaHome state={state} theme={theme} openQuest={setActiveQuest} onPet={() => dispatch({ type: 'PET' })} onCare={id => dispatch({ type: 'CARE', id })} setTab={setTab} />;
    if (tab === 'quest') main = <window.NOVA_SCREENS_A.NovaQuests state={state} theme={theme} openQuest={setActiveQuest} />;
    if (tab === 'shop')  main = <window.NOVA_SCREENS_B.NovaShop state={state} theme={theme} dispatch={dispatch} />;
    if (tab === 'sky')   main = <window.NOVA_SCREENS_B.NovaSky state={state} theme={theme} dispatch={dispatch} />;
    if (tab === 'me')    main = <window.NOVA_SCREENS_B.NovaMe state={state} theme={theme} dispatch={dispatch} />;

    body = (
      <window.NOVA_SCREENS_A.NovaBg theme={theme} style={{ overflowY: 'auto', overflowX: 'hidden' }}>
        {main}
        <window.NOVA_SCREENS_A.NovaNav tab={tab} setTab={setTab} theme={theme} />
      </window.NOVA_SCREENS_A.NovaBg>
    );
  }

  return (
    <div style={{
      width: '100%', height: '100%',
      position: 'relative', overflow: 'hidden',
      background: theme.bg,
      fontFamily: "'IBM Plex Sans KR', system-ui, sans-serif",
    }}>
      {body}
      <Toast msg={toastMsg} theme={theme} />
      {activeQuest && (
        <window.NOVA_SCREENS_B.NovaMissionModal
          quest={activeQuest} state={state} theme={theme}
          forcedResult={forcedAIResult}
          onClose={() => setActiveQuest(null)}
          onComplete={handleComplete}
        />
      )}
      <LevelUpModal open={!!state._leveled} state={state} theme={theme} onClose={() => dispatch({ type: 'CLEAR_LEVELED' })} />
    </div>
  );
}

window.NovaShell = NovaShell;

})();