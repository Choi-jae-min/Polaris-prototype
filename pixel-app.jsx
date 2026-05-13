// Pixel prototype — app shell + Tamagotchi-style device frame
(function() {
  const { useState, useEffect } = React;
  const { Character } = window.PixelChar;
  const S1 = window.PixelScreens1;
  const S2 = window.PixelScreens2;
  const D = window.PixelData;

  // ── Tamagotchi-style chunky device ─────────────────────────────
  function PocketDevice({ theme, children }) {
    return (
      <div style={{
        width: 388, height: 740,
        background: `linear-gradient(180deg, ${theme.bezelLight} 0%, ${theme.bezel} 40%, ${theme.bezelEdge} 100%)`,
        borderRadius: 36,
        boxShadow: `
          inset 0 -8px 0 0 ${theme.bezelEdge},
          inset 0 4px 0 0 rgba(255,255,255,0.18),
          0 16px 28px rgba(0,0,0,0.35)
        `,
        padding: '34px 22px 22px',
        display: 'flex', flexDirection: 'column', gap: 18,
        position: 'relative',
      }}>
        {/* brand strip */}
        <div style={{
          position:'absolute', top: 10, left: 0, right: 0, display:'flex',
          justifyContent:'space-between', alignItems:'center', padding: '0 24px',
        }}>
          <div style={{
            fontFamily:'Press Start 2P, monospace', fontSize: 9, color: 'rgba(255,255,255,0.55)',
            letterSpacing: 2,
          }}>POCKET★PIXEL</div>
          <div style={{
            display:'flex', gap: 4, alignItems:'center',
          }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: theme.accentBtn, boxShadow: `0 0 4px ${theme.accentBtn}` }}/>
            <div style={{
              fontFamily:'Press Start 2P, monospace', fontSize: 7,
              color: 'rgba(255,255,255,0.4)',
            }}>v0.1</div>
          </div>
        </div>

        {/* screws */}
        {[
          { top: 14, left: 12 }, { top: 14, right: 12 },
          { bottom: 14, left: 12 }, { bottom: 14, right: 12 },
        ].map((p, i) => (
          <div key={i} style={{
            position:'absolute', width: 8, height: 8, borderRadius: '50%',
            background: `radial-gradient(circle at 30% 30%, ${theme.bezelLight}, ${theme.bezelEdge})`,
            boxShadow: `inset 0 0 0 1px ${theme.bezelEdge}, 0 1px 0 rgba(255,255,255,0.1)`,
            ...p,
          }}>
            <div style={{
              position:'absolute', inset: 2, borderTop: `1px solid ${theme.bezelEdge}`,
              transform: 'rotate(45deg)',
            }}/>
          </div>
        ))}

        {/* LCD screen */}
        <div style={{
          flex: 1, background: theme.lcd,
          border: `3px solid ${theme.bezelEdge}`,
          boxShadow: `inset 0 0 0 2px ${theme.ink}, inset 0 0 24px rgba(0,0,0,0.15)`,
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* LCD scanlines */}
          <div style={{
            position:'absolute', inset: 0, pointerEvents:'none', zIndex: 50,
            background: `repeating-linear-gradient(0deg, transparent 0 2px, rgba(0,0,0,0.04) 2px 3px)`,
          }}/>
          {/* tiny ghost segments in corners */}
          <div style={{
            position:'absolute', top: 0, left: 0, right: 0, height: 20, zIndex: 0,
            background: theme.lcd, opacity: 0.5,
          }}/>
          <div style={{ position:'relative', zIndex: 1, height: '100%', display:'flex', flexDirection:'column' }}>
            {children}
          </div>
        </div>

        {/* button row */}
        <div style={{
          display:'flex', justifyContent:'space-between', alignItems:'center',
          padding: '0 12px',
        }}>
          <DeviceBtn color={theme.accentBtn} label="A"/>
          <DeviceBtn color={theme.accentBtnB} label="B" big/>
          <DeviceBtn color={theme.accentBtnC} label="C"/>
        </div>
      </div>
    );
  }

  function DeviceBtn({ color, label, big }) {
    const sz = big ? 56 : 44;
    return (
      <div style={{
        width: sz, height: sz, borderRadius: '50%',
        background: `radial-gradient(circle at 35% 30%, ${color}ff 0%, ${color}cc 60%, ${color}66 100%)`,
        boxShadow: `
          inset 0 -4px 0 0 rgba(0,0,0,0.3),
          inset 0 3px 0 0 rgba(255,255,255,0.4),
          0 3px 0 0 rgba(0,0,0,0.4)
        `,
        display:'flex', alignItems:'center', justifyContent:'center',
        fontFamily:'Press Start 2P, monospace', fontSize: 14,
        color: 'rgba(0,0,0,0.5)',
      }}>{label}</div>
    );
  }

  // ── Main prototype ─────────────────────────────────────────────
  function PixelPrototype({ themeKey = 'avocado', startScreen = 'in', forcedResult = null, characterName = '별이' }) {
    const theme = D.LCD_THEMES[themeKey] || D.LCD_THEMES.avocado;
    const [route, setRoute] = useState(
      startScreen === 'out'   ? { name: 'login' } :
      startScreen === 'adopt' ? { name: 'naming' } :
      { name: 'tab', tab: 'home' }
    );
    const [state, setState] = useState({
      userName: '찬',
      name: characterName,
      level: 3,
      exp: 40,
      maxExp: 100,
      stars: 130,
      mood: 'idle',
      statusMsg: '오늘도 작은 모험을 기다리고 있어요.',
      done: [],
      owned: ['hat-cap'],
      equipped: { head: 'cap' },
    });
    const [toast, setToast] = useState(null);

    useEffect(() => {
      if (!toast) return;
      const t = setTimeout(() => setToast(null), 1800);
      return () => clearTimeout(t);
    }, [toast]);

    // tap character to make happy briefly
    const tapChar = () => {
      setState(s => ({ ...s, mood: 'happy' }));
      setTimeout(() => setState(s => ({ ...s, mood: 'idle' })), 900);
    };

    // mission flow
    const startMission = (id) => {
      const m = D.MISSIONS.find(x => x.id === id);
      setRoute({ name: 'mission', missionId: id });
    };
    const goCamera = () => setRoute(r => ({ name: 'camera', missionId: r.missionId }));
    const goScan = () => {
      setRoute(r => ({ name: 'scan', missionId: r.missionId }));
      setTimeout(() => {
        const m = D.MISSIONS.find(x => x.id === route.missionId);
        let result;
        if (forcedResult === 'success') result = 'success';
        else if (forcedResult === 'fail') result = 'fail';
        else result = m && m.force ? m.force : 'success';
        if (result === 'success') {
          setState(s => ({
            ...s,
            stars: s.stars + m.reward,
            exp: Math.min(s.maxExp, s.exp + Math.round(m.reward/2)),
            done: s.done.includes(m.id) ? s.done : [...s.done, m.id],
            mood: 'happy',
            statusMsg: '새로운 별조각을 받았어요!',
          }));
          setRoute({ name: 'success', missionId: m.id });
        } else {
          setState(s => ({ ...s, mood: 'sad', statusMsg: '괜찮아요. 다시 도전해요.' }));
          setRoute({ name: 'fail', missionId: m.id });
        }
      }, 1700);
    };

    const buy = (item) => {
      if (state.stars < item.price) return;
      setState(s => ({
        ...s,
        stars: s.stars - item.price,
        owned: [...s.owned, item.id],
        equipped: { ...s.equipped, [item.slot]: item.art },
      }));
      setToast(`${item.name} 구매 완료!`);
    };
    const equip = (item) => {
      setState(s => ({ ...s, equipped: { ...s.equipped, [item.slot]: item.art } }));
      setToast(`${item.name} 장착!`);
    };
    const unequip = (item) => {
      setState(s => {
        const eq = { ...s.equipped };
        delete eq[item.slot];
        return { ...s, equipped: eq };
      });
    };
    const rename = (n) => setState(s => ({ ...s, name: n }));

    // route → content
    let content;
    if (route.name === 'login') {
      content = <S1.LoginScreen theme={theme} onContinue={() => setRoute({ name: 'naming' })}/>;
    } else if (route.name === 'naming') {
      content = <S1.NameScreen theme={theme} onConfirm={(n) => {
        setState(s => ({ ...s, name: n }));
        setRoute({ name: 'tab', tab: 'home' });
      }}/>;
    } else if (route.name === 'mission') {
      const m = D.MISSIONS.find(x => x.id === route.missionId);
      content = <S2.MissionDetailScreen theme={theme} mission={m}
        onBack={() => setRoute({ name: 'tab', tab: 'miss' })} onSubmit={goCamera}/>;
    } else if (route.name === 'camera') {
      const m = D.MISSIONS.find(x => x.id === route.missionId);
      content = <S2.CameraScreen theme={theme} mission={m}
        onBack={() => setRoute({ name: 'mission', missionId: m.id })} onShot={goScan}/>;
    } else if (route.name === 'scan') {
      const m = D.MISSIONS.find(x => x.id === route.missionId);
      content = <S2.ScanScreen theme={theme} mission={m}/>;
    } else if (route.name === 'success') {
      const m = D.MISSIONS.find(x => x.id === route.missionId);
      content = <S2.ResultSuccessScreen theme={theme} mission={m} stars={state.stars}
        onNext={() => setRoute({ name: 'tab', tab: 'miss' })}
        onShop={() => setRoute({ name: 'tab', tab: 'shop' })}/>;
    } else if (route.name === 'fail') {
      const m = D.MISSIONS.find(x => x.id === route.missionId);
      content = <S2.ResultFailScreen theme={theme} mission={m}
        onRetry={() => setRoute({ name: 'camera', missionId: m.id })}
        onBack={() => setRoute({ name: 'tab', tab: 'miss' })}/>;
    } else {
      // tab routes
      const tab = route.tab;
      let body;
      if (tab === 'home') body = <S1.HomeScreen theme={theme} state={state}
        onMission={startMission}
        onShop={() => setRoute({ name: 'tab', tab: 'shop' })}
        onAch={() => setRoute({ name: 'tab', tab: 'ach' })}
        onTap={tapChar}/>;
      else if (tab === 'miss') body = <S1.MissionListScreen theme={theme} state={state} onMission={startMission}/>;
      else if (tab === 'shop') body = <S2.ShopScreen theme={theme} state={state} onBuy={buy} onEquip={equip} onUnequip={unequip}/>;
      else if (tab === 'ach')  body = <S2.AchievementsScreen theme={theme}/>;
      else if (tab === 'me')   body = <S2.MeScreen theme={theme} state={state} onRename={rename}/>;
      content = (
        <>
          <S1.StatusBar theme={theme} count={state.stars}/>
          <div style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>{body}</div>
          <S1.TabBar tab={tab} setTab={(t) => setRoute({ name: 'tab', tab: t })} theme={theme}/>
        </>
      );
    }

    const isTabRoute = route.name === 'tab';
    const wrapped = isTabRoute ? content : (
      <>
        <S1.StatusBar theme={theme} count={state.stars}/>
        <div style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>{content}</div>
      </>
    );

    return (
      <PocketDevice theme={theme}>
        {wrapped}
        {toast && (
          <div style={{
            position:'absolute', top: 60, left: '50%', transform: 'translateX(-50%)',
            padding: '8px 14px', background: theme.ink, color: theme.lcd,
            border: `2px solid ${theme.ink}`, boxShadow: `3px 3px 0 0 ${theme.bezelEdge}`,
            fontFamily:'DotGothic16, monospace', fontSize: 12, zIndex: 100,
            animation: 'pix-toast 1.8s ease forwards',
          }}>{toast}</div>
        )}
      </PocketDevice>
    );
  }

  window.PixelPrototype = PixelPrototype;
})();
