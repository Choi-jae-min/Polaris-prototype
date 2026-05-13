// v04-app.jsx — app shell + state + routing for Polaris v0.4.

const { useState: useStateApp, useMemo: useMemoApp, useEffect: useEffectApp } = React;

function makeInitial({ charId = 'nova', charName = '노바', forcedStatus = 'auto' }) {
  const statVal = forcedStatus === 'good' ? 88 : forcedStatus === 'bad' ? 22 : forcedStatus === 'normal' ? 50 : 64;
  return {
    screen: 'home',
    charId, charName,
    level: 1, exp: 30,
    stars: 60,
    statuses: {
      hunger: statVal,
      fatigue: forcedStatus === 'auto' ? statVal - 24 : statVal,
      cleanliness: forcedStatus === 'auto' ? statVal + 8 : statVal,
    },
    inv: { i_food: 2, i_soap: 1 },
    equipped: { skin: null, acc: null, bg: null },
    streak: 4,
    today: 14,
    checkedToday: false,
    attend: { 14: false, 13: true, 12: true, 11: true, 10: true, 8: true, 7: true, 5: true, 3: true, 1: true },
    todaysOffers: [],
    missionIdx: 0,
    achievements: {},
    surveyAnswers: {},
    notifs: window.V04.NOTIFS.map(n => ({ ...n })),
    unread: window.V04.NOTIFS.filter(n => !n.read).length,
    unclaimed: window.V04.ACHIEVES.filter(a => a.done && !a.claimed).length,
    shareRewardedToday: false,
    overlay: null,
    overlayMission: null,
    toast: null,
  };
}

function PolarisV04App({ theme, charId, charName, surveyAnswers, forcedStatus = 'auto', onLogout }) {
  const [state, setState] = useStateApp(() => ({
    ...makeInitial({ charId, charName, forcedStatus }),
    surveyAnswers,
    todaysOffers: [{ key: 'k0', ...window.V04.MISSIONS[0], status: 'OFFERED' }],
  }));

  // when char or status forcibly changed, reset
  useEffectApp(() => {
    setState(s => ({
      ...makeInitial({ charId, charName: s.charName || charName, forcedStatus }),
      surveyAnswers: s.surveyAnswers,
      todaysOffers: [{ key: 'k0', ...window.V04.MISSIONS[0], status: 'OFFERED' }],
    }));
    // eslint-disable-next-line
  }, [charId, forcedStatus]);

  const currentMission = useMemoApp(
    () => state.todaysOffers.find(o => o.status === 'OFFERED') || null,
    [state.todaysOffers]
  );

  function goto(screen) { setState(s => ({ ...s, screen })); }
  function showToast(msg) {
    setState(s => ({ ...s, toast: msg }));
    setTimeout(() => setState(s => ({ ...s, toast: null })), 1800);
  }

  function pushNextOffer(s) {
    if (s.todaysOffers.length >= 15) return s.todaysOffers;
    const next = window.V04.MISSIONS[(s.missionIdx + 1) % window.V04.MISSIONS.length];
    return [...s.todaysOffers, { key: 'k' + s.todaysOffers.length, ...next, status: 'OFFERED' }];
  }

  function openComplete() {
    if (!currentMission) return;
    setState(s => ({ ...s, overlay: 'complete', overlayMission: currentMission }));
  }
  function openReject() {
    if (!currentMission) return;
    setState(s => ({ ...s, overlay: 'reject', overlayMission: currentMission }));
  }

  function confirmComplete({ a1, a2 }) {
    setState(s => {
      const m = s.overlayMission;
      let exp = s.exp + m.exp;
      let level = s.level;
      const L = window.V04.LEVELS;
      while (true) {
        const nextLv = L.find(l => l.lv === level + 1);
        if (!nextLv) break;
        const curLv = L.find(l => l.lv === level);
        const needed = nextLv.exp - curLv.exp;
        if (exp < needed) break;
        exp -= needed; level += 1;
      }
      const offers = s.todaysOffers.map(o =>
        o.key === m.key ? { ...o, status: 'COMPLETED', a1, a2 } : o
      );
      const nextIdx = (s.missionIdx + 1) % window.V04.MISSIONS.length;
      const withNext = offers.length < 15
        ? [...offers, { key: 'k' + offers.length, ...window.V04.MISSIONS[nextIdx], status: 'OFFERED' }]
        : offers;
      // statuses decrease slightly with activity
      const st = {
        hunger:      Math.max(0, s.statuses.hunger - 4),
        fatigue:     Math.max(0, s.statuses.fatigue - 5),
        cleanliness: Math.max(0, s.statuses.cleanliness - 3),
      };
      return {
        ...s, stars: s.stars + m.reward, exp, level, statuses: st,
        todaysOffers: withNext, missionIdx: nextIdx,
        overlay: null, overlayMission: null,
      };
    });
    showToast(`+ ✦ ${currentMission.reward}  ·  EXP +${currentMission.exp}`);
  }

  function confirmReject(reason) {
    setState(s => {
      const m = s.overlayMission;
      const offers = s.todaysOffers.map(o =>
        o.key === m.key ? { ...o, status: 'REJECTED', rejectReason: reason } : o
      );
      const nextIdx = (s.missionIdx + 1) % window.V04.MISSIONS.length;
      const withNext = offers.length < 15
        ? [...offers, { key: 'k' + offers.length, ...window.V04.MISSIONS[nextIdx], status: 'OFFERED' }]
        : offers;
      return { ...s, todaysOffers: withNext, missionIdx: nextIdx, overlay: null, overlayMission: null };
    });
    showToast('다른 미션을 골라봤어요');
  }

  function purchaseItem(item) {
    setState(s => {
      if (s.stars < item.price) return s;
      const inv = { ...s.inv, [item.id]: (s.inv[item.id] || 0) + 1 };
      const equipped = { ...s.equipped };
      if (!item.consume && item.slot && !equipped[item.slot]) {
        equipped[item.slot] = item.id;
      }
      return { ...s, stars: s.stars - item.price, inv, equipped };
    });
    showToast(`+ ${item.name}`);
  }

  function equipItem(item) {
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
      if (stat) st[stat] = Math.min(100, st[stat] + 36);
      return { ...s, inv, statuses: st };
    });
    showToast(`${item.name} 사용`);
  }

  function doCare(action) {
    setState(s => {
      const st = { ...s.statuses };
      const inv = { ...s.inv };
      let stars = s.stars;
      // Try item first; else star cost
      const haveItem = action.costItem && (inv[action.costItem] || 0) > 0;
      if (haveItem) {
        inv[action.costItem] -= 1;
      } else if (action.costStar > 0) {
        if (stars < action.costStar) return s;
        stars -= action.costStar;
      }
      st[action.stat] = Math.min(100, st[action.stat] + 40);
      return { ...s, inv, stars, statuses: st };
    });
    const phrase = (window.V04.CARE_REACT[action.id] || {})[state.charId] || `${action.label} 완료`;
    showToast(phrase);
  }

  function renameChar(name) {
    setState(s => ({ ...s, charName: name }));
    showToast('이름이 바뀌었어요');
  }

  function checkIn() {
    setState(s => {
      if (s.checkedToday) return s;
      return {
        ...s, checkedToday: true,
        attend: { ...s.attend, [s.today]: true },
        streak: s.streak + 1, stars: s.stars + 3,
      };
    });
    showToast('출석 완료 ✦ +3');
  }
  function readNotif(id) {
    setState(s => ({
      ...s,
      notifs: s.notifs.map(n => n.id === id ? { ...n, read: true } : n),
      unread: Math.max(0, s.unread - 1),
    }));
  }
  function claimAch(id) {
    const a = window.V04.ACHIEVES.find(x => x.id === id);
    if (!a) return;
    setState(s => ({
      ...s, stars: s.stars + a.reward,
      achievements: { ...s.achievements, [id]: { ...(s.achievements[id] || a), done: true, claimed: true } },
      unclaimed: Math.max(0, s.unclaimed - 1),
    }));
    showToast(`업적 보상 +✦ ${a.reward}`);
  }

  function mockPurchase(pack) {
    setState(s => ({ ...s, stars: s.stars + pack.stars, overlay: null }));
    showToast(`+ ✦ ${pack.stars}  (Mock 구매 완료)`);
  }

  function shareReward() {
    setState(s => {
      if (s.shareRewardedToday) return s;
      return { ...s, stars: s.stars + 10, shareRewardedToday: true };
    });
    if (state.shareRewardedToday) {
      showToast('오늘 공유 보상은 받았어요');
    } else {
      showToast('공유 완료 ✦ +10');
    }
  }

  function petChar() {
    setState(s => ({
      ...s,
      statuses: { ...s.statuses, fatigue: Math.min(100, s.statuses.fatigue + 1) },
    }));
  }

  // ── Screen map ──
  const { HomeScreen, MissionScreen, CompleteQAModal, RejectModal } = window.V04Core;
  const { ShopScreen, MockPurchaseModal, MeScreen, AchScreen, AttendScreen, NotifScreen, ShareScreen } = window.V04Sys;
  const { BottomNav } = window.V04UI;
  const noNav = ['attend', 'notif', 'share'].includes(state.screen);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: theme.paper, overflow: 'hidden' }}>
      {state.screen === 'home' && (
        <HomeScreen theme={theme} state={state} currentMission={currentMission}
          go={goto} onPetCharacter={petChar}
          onCompleteMission={openComplete} onRejectMission={openReject} />
      )}
      {state.screen === 'mission' && (
        <MissionScreen theme={theme} state={state} currentMission={currentMission}
          go={goto} onComplete={openComplete} onReject={openReject} />
      )}
      {state.screen === 'shop' && (
        <ShopScreen theme={theme} state={state} go={goto}
          onPurchase={purchaseItem}
          onOpenMock={() => setState(s => ({ ...s, overlay: 'mock' }))} />
      )}
      {state.screen === 'ach' && (
        <AchScreen theme={theme} state={state} go={goto} onClaim={claimAch} />
      )}
      {state.screen === 'me' && (
        <MeScreen theme={theme} state={state} go={goto}
          onCare={doCare} onEquip={equipItem} onUnequip={unequipSlot}
          onUseConsumable={useConsumable} onRename={renameChar} onLogout={onLogout} />
      )}
      {state.screen === 'notif' && (
        <NotifScreen theme={theme} state={state} go={goto} onRead={readNotif} />
      )}
      {state.screen === 'attend' && (
        <AttendScreen theme={theme} state={state} go={goto} onCheckIn={checkIn} />
      )}
      {state.screen === 'share' && (
        <ShareScreen theme={theme} state={state} go={goto}
          onShared={shareReward} onDownload={() => showToast('이미지 저장 (Mock)')} />
      )}

      {!noNav && <BottomNav theme={theme} screen={state.screen} go={goto} unread={state.unread} />}

      {state.overlay === 'complete' && state.overlayMission && (
        <CompleteQAModal theme={theme} mission={state.overlayMission}
          charId={state.charId} charName={state.charName}
          onConfirm={confirmComplete}
          onClose={() => setState(s => ({ ...s, overlay: null, overlayMission: null }))} />
      )}
      {state.overlay === 'reject' && state.overlayMission && (
        <RejectModal theme={theme} mission={state.overlayMission} charId={state.charId}
          onConfirm={confirmReject}
          onClose={() => setState(s => ({ ...s, overlay: null, overlayMission: null }))} />
      )}
      {state.overlay === 'mock' && (
        <MockPurchaseModal theme={theme} onPurchase={mockPurchase}
          onClose={() => setState(s => ({ ...s, overlay: null }))} />
      )}

      {state.toast && (
        <div style={{
          position: 'absolute', top: 64, left: '50%', transform: 'translateX(-50%)',
          background: theme.ink, color: theme.paper,
          padding: '8px 16px', borderRadius: 999, fontSize: 12, fontWeight: 700,
          fontFamily: "'Gowun Dodum', sans-serif",
          animation: 'p2-toast 1.8s ease-out forwards', zIndex: 200,
          boxShadow: `0 2px 8px ${theme.line}`, maxWidth: 320, textAlign: 'center',
        }}>{state.toast}</div>
      )}
    </div>
  );
}

// ── Full onboarding shell: login → select → name → survey → app
function PolarisV04Onboarding({ theme, startAt = 'login', initialCharId = 'nova', forcedStatus = 'auto' }) {
  const [step, setStep] = useStateApp(startAt);
  const [charId, setCharId] = useStateApp(initialCharId);
  const [charName, setCharName] = useStateApp('');
  const [surveyAnswers, setSurveyAnswers] = useStateApp({});

  useEffectApp(() => { setStep(startAt); }, [startAt]);
  useEffectApp(() => { setCharId(initialCharId); }, [initialCharId]);

  const { LoginScreen, SelectScreen, NameScreen, SurveyScreen } = window.V04Onboarding;

  if (step === 'login') {
    return <LoginScreen theme={theme} onLogin={() => setStep('select')} />;
  }
  if (step === 'select') {
    return <SelectScreen theme={theme} onSelect={(id) => { setCharId(id); setStep('name'); }} />;
  }
  if (step === 'name') {
    const fallback = window.V04.CHARS.find(c => c.id === charId);
    return (
      <NameScreen theme={theme} charId={charId}
        onBack={() => setStep('select')}
        onDone={(n) => { setCharName(n || fallback.name); setStep('survey'); }} />
    );
  }
  if (step === 'survey') {
    return (
      <SurveyScreen theme={theme} charId={charId} charName={charName}
        onBack={() => setStep('name')}
        onComplete={(answers) => { setSurveyAnswers(answers); setStep('app'); }} />
    );
  }
  return (
    <PolarisV04App theme={theme} charId={charId}
      charName={charName || (window.V04.CHARS.find(c => c.id === charId) || {}).name}
      surveyAnswers={surveyAnswers}
      forcedStatus={forcedStatus}
      onLogout={() => setStep('login')} />
  );
}

window.PolarisV04 = { PolarisV04App, PolarisV04Onboarding };
