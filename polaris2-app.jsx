// polaris2-app.jsx — App shell, state, screen routing for Polaris MVP.

const { useState: useStateApp, useMemo: useMemoApp, useEffect: useEffectApp } = React;
const P2A = window.P2;

function makeInitialState({ initialCharId = 'nova', initialScreen = 'home', forcedStatus = 'auto' }) {
  // helper to pick stat value by forcedStatus
  const statVal = forcedStatus === 'good' ? 88 : forcedStatus === 'bad' ? 18 : forcedStatus === 'normal' ? 50 : 62;
  return {
    screen: initialScreen,
    charId: initialCharId,
    charName: P2A.CHARS.find(c => c.id === initialCharId).name,
    level: 2,
    exp: 65,
    stars: 145,
    statuses: { hunger: statVal, sleep: statVal, dirty: statVal + 4, bored: statVal - 6, love: statVal + 8 },
    inv: { i_food: 2, i_toy: 1 },
    equipped: { skin: null, acc: null, bg: null },
    streak: 5,
    today: 14, // synthetic day index
    checkedToday: true,
    attend: { 14: true, 13: true, 12: true, 11: true, 10: true, 8: true, 7: true, 5: true, 3: true, 1: true },
    // mission stack — generated below
    missionPool: P2A.MISSIONS.map(m => ({ ...m })),
    missionIdx: 0,                       // current pool index
    todaysOffers: [],                    // {key,id,title,icon,diff,reward,status}
    achievements: {},                    // dynamic overrides
    notifs: P2A.NOTIFS.map(n => ({ ...n })),
    unread: P2A.NOTIFS.filter(n => !n.read).length,
    unclaimed: 1,
    // ui state
    overlay: null,                       // 'complete'|'reject'|null
    overlayMission: null,
    toast: null,
  };
}

function PolarisV2App({ theme, initialCharId, initialScreen = 'home', forcedStatus = 'auto', skipOnboarding = true }) {
  // Bootstrap
  const [state, setState] = useStateApp(() => makeInitialState({ initialCharId, initialScreen, forcedStatus }));

  // Initialize first mission offer
  useEffectApp(() => {
    setState(s => {
      if (s.todaysOffers.length > 0) return s;
      const first = s.missionPool[0];
      return {
        ...s,
        todaysOffers: [{ key: 'k0', ...first, status: 'OFFERED' }],
      };
    });
  }, []);

  // Reset state when initialCharId / initialScreen / forcedStatus changes (from tweaks)
  useEffectApp(() => {
    setState(s => ({
      ...makeInitialState({ initialCharId, initialScreen, forcedStatus }),
      todaysOffers: [{ key: 'k0', ...P2A.MISSIONS[0], status: 'OFFERED' }],
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCharId, initialScreen, forcedStatus]);

  const currentMission = useMemoApp(() => {
    return state.todaysOffers.find(o => o.status === 'OFFERED') || null;
  }, [state.todaysOffers]);

  function goto(screen) {
    setState(s => ({ ...s, screen }));
  }

  function showToast(msg) {
    setState(s => ({ ...s, toast: msg }));
    setTimeout(() => setState(s => ({ ...s, toast: null })), 1800);
  }

  function completeMission() {
    if (!currentMission) return;
    setState(s => ({ ...s, overlay: 'complete', overlayMission: currentMission }));
  }

  function rejectMission() {
    if (!currentMission) return;
    setState(s => ({ ...s, overlay: 'reject', overlayMission: currentMission }));
  }

  function confirmComplete() {
    setState(s => {
      const m = s.overlayMission;
      // Award stars / exp
      let exp = s.exp + m.exp;
      let level = s.level;
      while (exp >= level * 50) { exp -= level * 50; level += 1; }
      // Mark current as COMPLETED, push new offer
      const offers = s.todaysOffers.map(o => o.key === m.key ? { ...o, status: 'COMPLETED' } : o);
      const nextIdx = (s.missionIdx + 1) % P2A.MISSIONS.length;
      const nextMission = P2A.MISSIONS[nextIdx];
      offers.push({ key: 'k' + offers.length, ...nextMission, status: 'OFFERED' });
      // Update statuses slightly
      const st = {
        ...s.statuses,
        hunger: Math.max(0, s.statuses.hunger - 5),
        bored: Math.min(100, s.statuses.bored + 3),
        love: Math.min(100, s.statuses.love + 4),
      };
      return {
        ...s,
        stars: s.stars + m.reward,
        exp, level,
        statuses: st,
        todaysOffers: offers,
        missionIdx: nextIdx,
        overlay: null, overlayMission: null,
        unclaimed: s.unclaimed + (Math.random() > 0.5 ? 1 : 0),
      };
    });
    showToast('+ 별조각 / EXP');
  }

  function confirmReject(reason) {
    setState(s => {
      const m = s.overlayMission;
      const offers = s.todaysOffers.map(o => o.key === m.key ? { ...o, status: 'REJECTED' } : o);
      const nextIdx = (s.missionIdx + 1) % P2A.MISSIONS.length;
      const nextMission = P2A.MISSIONS[nextIdx];
      offers.push({ key: 'k' + offers.length, ...nextMission, status: 'OFFERED' });
      return {
        ...s,
        todaysOffers: offers,
        missionIdx: nextIdx,
        overlay: null, overlayMission: null,
      };
    });
    showToast('다른 미션을 골라봤어요');
  }

  function purchaseItem(item) {
    setState(s => {
      if (s.stars < item.price) return s;
      const inv = { ...s.inv, [item.id]: (s.inv[item.id] || 0) + 1 };
      const equipped = { ...s.equipped };
      // If non-consumable & slot empty, auto-equip
      if (!item.consume && item.slot && !equipped[item.slot]) {
        equipped[item.slot] = item.id;
      }
      return { ...s, stars: s.stars - item.price, inv, equipped };
    });
    showToast(`+ ${item.name}`);
  }

  function equipItem(item) {
    if (!item.slot) return;
    setState(s => ({ ...s, equipped: { ...s.equipped, [item.slot]: item.id } }));
    showToast(`${item.name} 장착`);
  }
  function unequipSlot(slot) {
    setState(s => ({ ...s, equipped: { ...s.equipped, [slot]: null } }));
  }

  function useConsumable(item) {
    setState(s => {
      const have = s.inv[item.id] || 0;
      if (have <= 0) return s;
      const inv = { ...s.inv, [item.id]: have - 1 };
      const stat = item.effect;
      const st = { ...s.statuses };
      if (stat) st[stat] = Math.min(100, st[stat] + 35);
      return { ...s, inv, statuses: st };
    });
    showToast(`${item.name} 사용`);
  }

  function doCare(action) {
    setState(s => {
      const st = { ...s.statuses };
      const inv = { ...s.inv };
      let stars = s.stars;
      // Try item first, else star cost
      if (action.item && (inv[action.item] || 0) > 0) {
        inv[action.item] -= 1;
      } else if (action.costStar > 0) {
        if (stars < action.costStar) return s;
        stars -= action.costStar;
      }
      const recovery = { hunger: 35, sleep: 50, dirty: 40, bored: 35, love: 18 }[action.stat] || 20;
      st[action.stat] = Math.min(100, st[action.stat] + recovery);
      if (action.stat !== 'love') st.love = Math.min(100, st.love + 4);
      return { ...s, inv, stars, statuses: st };
    });
    showToast(`${action.label} 완료`);
  }

  function renameChar(name) {
    setState(s => ({ ...s, charName: name }));
    showToast('이름이 바뀌었어요');
  }

  function readNotif(id) {
    setState(s => ({
      ...s,
      notifs: s.notifs.map(n => n.id === id ? { ...n, read: true } : n),
      unread: Math.max(0, s.notifs.filter(n => !n.read && n.id !== id).length),
    }));
  }

  function checkIn() {
    setState(s => {
      if (s.checkedToday) return s;
      return { ...s, checkedToday: true, attend: { ...s.attend, [s.today]: true }, streak: s.streak + 1, stars: s.stars + 3 };
    });
    showToast('출석 완료 ✦ +3');
  }

  function claimAch(id) {
    const a = P2A.ACHIEVES.find(x => x.id === id);
    if (!a) return;
    setState(s => ({
      ...s,
      stars: s.stars + a.reward,
      achievements: { ...s.achievements, [id]: { ...(s.achievements[id] || a), done: true, claimed: true } },
      unclaimed: Math.max(0, s.unclaimed - 1),
    }));
    showToast(`업적 보상 +${a.reward}`);
  }

  function petChar() {
    setState(s => ({ ...s, statuses: { ...s.statuses, love: Math.min(100, s.statuses.love + 3) } }));
    // tiny love bump
  }

  // Compose state for screens (with ach overrides)
  const screenState = useMemoApp(() => {
    const merged = { ...state, ach: state.achievements };
    return merged;
  }, [state]);

  // Screen mapping
  const { LoginScreen, SelectScreen, NameScreen, HomeScreen, MissionScreen, CompleteModal, RejectModal, BottomNav } = window.P2_SCREENS_A;
  const { ShopScreen, AchScreen, MeScreen, NotifScreen, AttendScreen } = window.P2_SCREENS_B;

  const noNavScreens = ['login','select','name','attend','notif'];
  const hideNav = noNavScreens.includes(state.screen);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: theme.paper }}>
      {state.screen === 'home' && (
        <HomeScreen
          theme={theme} state={screenState} go={(s) => goto(s)}
          onPetCharacter={petChar}
          currentMission={currentMission}
        />
      )}
      {state.screen === 'mission' && (
        <MissionScreen
          theme={theme} state={screenState}
          current={currentMission}
          todaysOffers={state.todaysOffers}
          go={(s) => goto(s)}
          onCompleteMission={completeMission}
          onRejectMission={rejectMission}
        />
      )}
      {state.screen === 'shop' && (
        <ShopScreen theme={theme} state={screenState} onPurchase={purchaseItem} />
      )}
      {state.screen === 'ach' && (
        <AchScreen theme={theme} state={screenState} onClaim={claimAch} />
      )}
      {state.screen === 'me' && (
        <MeScreen
          theme={theme} state={screenState}
          onCare={doCare}
          onEquip={equipItem}
          onUnequip={unequipSlot}
          onUseConsumable={useConsumable}
          onRename={renameChar}
          go={(s) => goto(s)}
        />
      )}
      {state.screen === 'notif' && (
        <NotifScreen theme={theme} state={screenState} onRead={readNotif} go={goto} />
      )}
      {state.screen === 'attend' && (
        <AttendScreen theme={theme} state={screenState} go={goto} onCheckIn={checkIn} />
      )}

      {!hideNav && (
        <BottomNav theme={theme} screen={state.screen} go={goto} />
      )}

      {/* Overlays */}
      {state.overlay === 'complete' && state.overlayMission && (
        <CompleteModal theme={theme} mission={state.overlayMission} charId={state.charId} onClose={confirmComplete} />
      )}
      {state.overlay === 'reject' && state.overlayMission && (
        <RejectModal theme={theme} mission={state.overlayMission} charId={state.charId}
          onConfirm={confirmReject} onClose={() => setState(s => ({ ...s, overlay: null }))} />
      )}

      {/* Toast */}
      {state.toast && (
        <div style={{
          position: 'absolute', top: 64, left: '50%', transform: 'translateX(-50%)',
          background: theme.ink, color: theme.paper,
          padding: '8px 16px', borderRadius: 999, fontSize: 12, fontWeight: 700,
          fontFamily: "'Gowun Dodum', sans-serif", letterSpacing: 0.2,
          animation: 'p2-toast 1.8s ease-out forwards', zIndex: 200,
          boxShadow: `0 2px 8px ${theme.line}`,
        }}>{state.toast}</div>
      )}
    </div>
  );
}

// Full onboarding flow shell — wraps PolarisV2App with login/select/name
function PolarisV2Onboarding({ theme, startAt = 'login', initialCharId, forcedStatus = 'auto' }) {
  const [step, setStep] = useStateApp(startAt); // 'login' | 'select' | 'name' | 'app'
  const [chosenId, setChosenId] = useStateApp(initialCharId || 'nova');
  const [chosenName, setChosenName] = useStateApp(null);

  useEffectApp(() => {
    setStep(startAt);
  }, [startAt]);

  if (step === 'login') {
    return <window.P2_SCREENS_A.LoginScreen theme={theme} onLogin={() => setStep('select')} />;
  }
  if (step === 'select') {
    return <window.P2_SCREENS_A.SelectScreen theme={theme} onSelect={(id) => { setChosenId(id); setStep('name'); }} />;
  }
  if (step === 'name') {
    return <window.P2_SCREENS_A.NameScreen theme={theme} charId={chosenId} onDone={(n) => { setChosenName(n); setStep('app'); }} />;
  }
  // step === 'app' — main app
  return (
    <PolarisV2App
      theme={theme}
      initialCharId={chosenId}
      initialScreen="home"
      forcedStatus={forcedStatus}
    />
  );
}

window.PolarisV2 = { PolarisV2App, PolarisV2Onboarding };
