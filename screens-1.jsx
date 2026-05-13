// screens.jsx — Per-screen UIs for the prototype.
// Reads/writes app state via props. Includes Home, Mission, Shop, Profile,
// plus the full-screen mission flow modal and attendance modal.

const { CatChar, StarIcon, Confetti } = window;

// Small helpers ────────────────────────────────────
function StarPill({ count, theme, size = 14 }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '5px 10px 5px 7px', borderRadius: 999,
      background: theme.card, boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
      fontSize: size, fontWeight: 700, color: theme.text,
      fontFamily: 'Jua, Gowun Dodum, sans-serif',
    }}>
      <StarIcon size={size + 4} color={theme.star} sparkle />
      <span style={{ fontVariantNumeric: 'tabular-nums' }}>{count}</span>
    </div>
  );
}

function StatBar({ label, value, color, theme, icon }) {
  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4, fontSize: 11, color: theme.textSoft, fontFamily: 'Gowun Dodum, sans-serif' }}>
        <span style={{ fontSize: 14 }}>{icon}</span>{label}
      </div>
      <div style={{ height: 8, borderRadius: 4, background: theme.line, overflow: 'hidden' }}>
        <div style={{ width: `${value}%`, height: '100%', background: color, borderRadius: 4, transition: 'width 0.4s ease' }} />
      </div>
    </div>
  );
}

function SectionTitle({ ko, en, theme, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10 }}>
      <div>
        <div style={{ fontSize: 17, fontWeight: 700, color: theme.text, fontFamily: 'Jua, sans-serif', letterSpacing: -0.3 }}>{ko}</div>
        <div style={{ fontSize: 10, color: theme.muted, fontFamily: 'Quicksand, sans-serif', letterSpacing: 0.8, textTransform: 'uppercase', marginTop: 1 }}>{en}</div>
      </div>
      {action}
    </div>
  );
}

// ─── HOME ───────────────────────────────────────────
function HomeScreen({ state, dispatch, theme, openMission, openAttendance }) {
  const { stars, level, exp, catName, status, equipped, missions } = state;
  const [mood, setMood] = React.useState('idle');
  const [bubble, setBubble] = React.useState(null);
  const todayMissions = missions.filter(m => m.type === 'daily').slice(0, 3);
  const doneToday = missions.filter(m => m.type === 'daily' && m.done).length;
  const totalToday = missions.filter(m => m.type === 'daily').length;

  function interact(kind) {
    setMood(kind);
    const text = { eat: '냠냠', sleep: 'zzz...', play: '꺄아!' }[kind];
    setBubble(text);
    dispatch({ type: 'STATUS_BUMP', kind });
    setTimeout(() => { setMood('idle'); setBubble(null); }, 1800);
  }

  return (
    <div style={{ background: theme.bgGrad, minHeight: '100%', paddingBottom: 90 }}>
      {/* Top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px 8px' }}>
        <div>
          <div style={{ fontSize: 11, color: theme.muted, fontFamily: 'Quicksand, sans-serif', letterSpacing: 1, fontWeight: 600 }}>WELCOME BACK</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: theme.text, fontFamily: 'Jua, sans-serif', marginTop: 1 }}>오늘도 한 걸음만</div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={openAttendance} style={{
            border: 'none', background: theme.card, padding: '7px 10px', borderRadius: 14,
            display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700, color: theme.text,
            boxShadow: '0 2px 6px rgba(0,0,0,0.06)', cursor: 'pointer', fontFamily: 'Jua, sans-serif',
          }}>📅 출석</button>
          <StarPill count={stars} theme={theme} size={14} />
        </div>
      </div>

      {/* Cat room */}
      <div style={{
        margin: '8px 16px 0', borderRadius: 28,
        background: theme.headerGrad,
        padding: '20px 16px 24px',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* decorative dots */}
        {[15, 38, 75, 88, 25, 60].map((l, i) => (
          <div key={i} style={{
            position: 'absolute', top: `${[18, 70, 30, 55, 85, 12][i]}%`, left: `${l}%`,
            width: 6 + (i % 3) * 2, height: 6 + (i % 3) * 2, borderRadius: '50%',
            background: 'rgba(255,255,255,0.45)',
          }} />
        ))}

        {/* Level + name */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 2 }}>
          <div style={{ background: 'rgba(255,255,255,0.7)', padding: '4px 10px', borderRadius: 999, display: 'inline-flex', gap: 6, alignItems: 'center' }}>
            <span style={{ fontSize: 9, fontFamily: 'Quicksand, sans-serif', fontWeight: 700, color: theme.textSoft, letterSpacing: 1 }}>LV</span>
            <span style={{ fontSize: 14, fontFamily: 'Jua, sans-serif', color: theme.text }}>{level}</span>
          </div>
          <div style={{ fontSize: 13, fontFamily: 'Jua, sans-serif', color: theme.text, background: 'rgba(255,255,255,0.7)', padding: '4px 12px', borderRadius: 999 }}>
            🐱 {catName}
          </div>
        </div>

        {/* Cat */}
        <div style={{ display: 'flex', justifyContent: 'center', position: 'relative', marginTop: 6 }}>
          {bubble && (
            <div style={{
              position: 'absolute', top: 0, left: '50%', transform: 'translateX(20%)',
              background: '#fff', padding: '6px 12px', borderRadius: 16, fontSize: 13,
              fontFamily: 'Jua, sans-serif', color: theme.text, zIndex: 3,
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              animation: 'bubblePop 0.3s ease-out',
            }}>{bubble}</div>
          )}
          <CatChar mood={mood} size={200} palette={theme.cat} hat={equipped.hat} accessory={equipped.accessory} />
        </div>

        {/* XP bar */}
        <div style={{ position: 'relative', zIndex: 2, marginTop: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: theme.textSoft, fontFamily: 'Quicksand', fontWeight: 600, marginBottom: 4 }}>
            <span>EXP</span><span>{exp} / 100</span>
          </div>
          <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.5)', overflow: 'hidden' }}>
            <div style={{ width: `${exp}%`, height: '100%', background: theme.text, opacity: 0.7, borderRadius: 4, transition: 'width 0.5s' }} />
          </div>
        </div>
      </div>

      {/* Status + actions */}
      <div style={{ background: theme.card, margin: '12px 16px 0', borderRadius: 22, padding: '14px 16px', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
        <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
          <StatBar label="배고픔" value={status.hunger} color={theme.accent} theme={theme} icon="🍚" />
          <StatBar label="에너지" value={status.energy} color={theme.secondary} theme={theme} icon="💤" />
          <StatBar label="기분"   value={status.fun}    color={theme.success}   theme={theme} icon="🎈" />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { id: 'eat',   label: '밥주기', en: 'Feed',  color: theme.accent },
            { id: 'sleep', label: '재우기', en: 'Sleep', color: theme.secondary },
            { id: 'play',  label: '놀아주기', en: 'Play', color: theme.success },
          ].map(a => (
            <button key={a.id} onClick={() => interact(a.id)} style={{
              flex: 1, border: 'none', borderRadius: 16, padding: '10px 4px',
              background: a.color, color: '#fff', fontFamily: 'Jua, sans-serif', fontSize: 13,
              cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0,
              boxShadow: `0 3px 0 ${a.color.replace('oklch(', 'oklch(').replace(/0\.(\d+)/, m => (parseFloat(m) * 0.85).toFixed(3))}`,
              transition: 'transform 0.1s',
            }} onMouseDown={e => e.currentTarget.style.transform = 'translateY(2px)'} onMouseUp={e => e.currentTarget.style.transform = ''} onMouseLeave={e => e.currentTarget.style.transform = ''}>
              <span>{a.label}</span>
              <span style={{ fontSize: 9, fontFamily: 'Quicksand', opacity: 0.85, fontWeight: 600 }}>{a.en}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Today's missions preview */}
      <div style={{ padding: '18px 18px 0' }}>
        <SectionTitle ko="오늘의 미션" en={`TODAY · ${doneToday}/${totalToday}`} theme={theme} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {todayMissions.map(m => (
            <MissionCard key={m.id} m={m} theme={theme} onClick={() => !m.done && openMission(m)} compact />
          ))}
        </div>
      </div>

      <style>{`@keyframes bubblePop { from { transform: translateX(20%) scale(0.6); opacity: 0 } to { transform: translateX(20%) scale(1); opacity: 1 } }`}</style>
    </div>
  );
}

// ─── Mission card ─────────────────────────────────────
function MissionCard({ m, theme, onClick, compact }) {
  const bg = m.done ? theme.cardSoft : theme.card;
  return (
    <button onClick={onClick} disabled={m.done} style={{
      border: 'none', textAlign: 'left',
      background: bg, padding: compact ? '10px 12px' : '14px',
      borderRadius: 18, display: 'flex', alignItems: 'center', gap: 12,
      boxShadow: m.done ? 'none' : '0 2px 8px rgba(0,0,0,0.05)',
      cursor: m.done ? 'default' : 'pointer',
      opacity: m.done ? 0.55 : 1, width: '100%',
      transition: 'transform 0.15s',
      fontFamily: 'inherit',
    }} onMouseEnter={e => !m.done && (e.currentTarget.style.transform = 'translateY(-1px)')}
       onMouseLeave={e => e.currentTarget.style.transform = ''}>
      <div style={{
        width: 42, height: 42, borderRadius: 12,
        background: m.done ? theme.successSoft : theme.accentSoft,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 22, flexShrink: 0,
      }}>{m.done ? '✓' : m.icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: theme.text, fontFamily: 'Jua, sans-serif', textDecoration: m.done ? 'line-through' : 'none' }}>{m.title}</div>
        <div style={{ fontSize: 10, color: theme.muted, fontFamily: 'Quicksand', letterSpacing: 0.5, marginTop: 1 }}>{m.en}{m.progress ? ` · ${m.progress}` : ''}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700, color: theme.text, fontFamily: 'Jua, sans-serif' }}>
        <StarIcon size={14} color={theme.star} />
        {m.stars}
      </div>
    </button>
  );
}

// ─── MISSION TAB ──────────────────────────────────────
function MissionScreen({ state, theme, openMission }) {
  const tabs = [
    { id: 'daily',  ko: '일일', en: 'Daily' },
    { id: 'weekly', ko: '주간', en: 'Weekly' },
    { id: 'normal', ko: '일반', en: 'Normal' },
    { id: 'season', ko: '시즌', en: 'Season' },
  ];
  const [tab, setTab] = React.useState('daily');
  const list = state.missions.filter(m => m.type === tab);
  const tabInfo = {
    daily:  '매일 자정 초기화 · 작은 루틴',
    weekly: '주 단위 · 보너스 별조각',
    normal: '상시 진행 · 자율 미션',
    season: '기간 한정 · 큰 보상',
  }[tab];

  return (
    <div style={{ background: theme.bg, minHeight: '100%', paddingBottom: 90 }}>
      <div style={{ padding: '14px 18px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 22, fontFamily: 'Jua, sans-serif', color: theme.text }}>미션</div>
          <div style={{ fontSize: 10, color: theme.muted, fontFamily: 'Quicksand', letterSpacing: 1, fontWeight: 600 }}>MISSIONS</div>
        </div>
        <StarPill count={state.stars} theme={theme} />
      </div>

      {/* Tabs */}
      <div style={{ padding: '0 14px', display: 'flex', gap: 6, marginBottom: 6 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: 1, border: 'none', padding: '8px 4px',
            borderRadius: 14,
            background: tab === t.id ? theme.text : 'transparent',
            color: tab === t.id ? theme.card : theme.textSoft,
            fontFamily: 'Jua, sans-serif', fontSize: 13, cursor: 'pointer',
            transition: 'all 0.15s',
          }}>
            {t.ko}
            <div style={{ fontSize: 8, fontFamily: 'Quicksand', letterSpacing: 0.5, opacity: 0.85, fontWeight: 600 }}>{t.en}</div>
          </button>
        ))}
      </div>

      <div style={{ padding: '8px 18px', fontSize: 11, color: theme.muted, fontFamily: 'Gowun Dodum, sans-serif' }}>{tabInfo}</div>

      <div style={{ padding: '4px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {list.map(m => (
          <MissionCard key={m.id} m={m} theme={theme} onClick={() => !m.done && openMission(m)} />
        ))}
        {list.length === 0 && <div style={{ textAlign: 'center', padding: 40, color: theme.muted, fontFamily: 'Gowun Dodum' }}>아직 미션이 없어요</div>}
      </div>
    </div>
  );
}

// ─── MISSION FLOW MODAL ───────────────────────────────
function MissionFlow({ mission, onClose, onComplete, theme }) {
  // steps: intro → camera → analyzing → success
  const [step, setStep] = React.useState('intro');
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (step === 'analyzing') {
      setProgress(0);
      let p = 0;
      const t = setInterval(() => {
        p += 8 + Math.random() * 8;
        if (p >= 100) { p = 100; clearInterval(t); setTimeout(() => setStep('success'), 300); }
        setProgress(p);
      }, 140);
      return () => clearInterval(t);
    }
  }, [step]);

  return (
    <div style={{
      position: 'absolute', inset: 0, background: theme.bg,
      display: 'flex', flexDirection: 'column', zIndex: 100,
      animation: 'slideUp 0.3s ease-out',
    }}>
      <style>{`
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
        @keyframes scan { 0% { transform: translateY(-100%) } 100% { transform: translateY(280px) } }
        @keyframes pulseBubble { 0%,100% { transform: scale(1) } 50% { transform: scale(1.04) } }
      `}</style>

      <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
        {step === 'intro' && (
          <button onClick={onClose} style={{ border: 'none', background: 'transparent', fontSize: 22, cursor: 'pointer', color: theme.text, padding: 4 }}>✕</button>
        )}
        <div style={{ flex: 1, fontFamily: 'Jua, sans-serif', fontSize: 15, color: theme.text }}>
          {{ intro: '미션 시작', camera: '사진 촬영', analyzing: 'AI 판독 중', success: '미션 완료!' }[step]}
        </div>
      </div>

      {step === 'intro' && (
        <div style={{ flex: 1, padding: '8px 24px 24px', display: 'flex', flexDirection: 'column' }}>
          <div style={{
            background: theme.headerGrad, borderRadius: 24, padding: '32px 20px',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
          }}>
            <div style={{ fontSize: 64 }}>{mission.icon}</div>
            <div style={{ fontFamily: 'Jua', fontSize: 24, color: theme.text }}>{mission.title}</div>
            <div style={{ fontFamily: 'Quicksand', fontSize: 12, color: theme.textSoft, letterSpacing: 0.5 }}>{mission.en}</div>
          </div>

          <div style={{ marginTop: 18, background: theme.card, borderRadius: 18, padding: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <div style={{ fontFamily: 'Gowun Dodum', fontSize: 13, color: theme.textSoft, lineHeight: 1.6 }}>
              인증 사진을 한 장 찍어주세요. AI가 자동으로 확인하고 보상을 드려요.
              <br/><span style={{ color: theme.muted, fontSize: 11 }}>Take a photo. AI will verify and reward.</span>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 14, padding: '12px 0', borderTop: `1px dashed ${theme.line}` }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, color: theme.muted, fontFamily: 'Quicksand', letterSpacing: 1, fontWeight: 600 }}>REWARD</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                  <StarIcon size={18} color={theme.star} sparkle />
                  <span style={{ fontFamily: 'Jua', fontSize: 17, color: theme.text }}>+{mission.stars}</span>
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, color: theme.muted, fontFamily: 'Quicksand', letterSpacing: 1, fontWeight: 600 }}>EXP</div>
                <div style={{ fontFamily: 'Jua', fontSize: 17, color: theme.text, marginTop: 4 }}>+{mission.exp}</div>
              </div>
            </div>
          </div>

          <div style={{ flex: 1 }} />
          <button onClick={() => setStep('camera')} style={{
            border: 'none', background: theme.accent, color: '#fff',
            padding: '16px 18px', borderRadius: 20, fontFamily: 'Jua', fontSize: 16,
            cursor: 'pointer', marginTop: 18,
            boxShadow: `0 4px 0 ${theme.text}`,
          }}>📸 사진 찍기 · Take Photo</button>
        </div>
      )}

      {step === 'camera' && (
        <div style={{ flex: 1, padding: '8px 16px 16px', display: 'flex', flexDirection: 'column' }}>
          <div style={{
            flex: 1, background: '#1a1612', borderRadius: 22, position: 'relative', overflow: 'hidden',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {/* viewfinder placeholder — diagonal-stripe placeholder */}
            <div style={{ position: 'absolute', inset: 16, borderRadius: 16, background:
              `repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 14px, rgba(255,255,255,0.08) 14px 28px)`,
            }} />
            <div style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'Quicksand', fontSize: 12, letterSpacing: 2, position: 'relative' }}>
              VIEWFINDER · {mission.en}
            </div>
            {/* corner brackets */}
            {[[16, 16, 'nwse'], [16, 16, 'nesw'], [16, 16, 'nesw'], [16, 16, 'nwse']].map((_, i) => {
              const pos = [{top: 24, left: 24, br: '12px 0 0 0'}, {top: 24, right: 24, br: '0 12px 0 0'}, {bottom: 24, right: 24, br: '0 0 12px 0'}, {bottom: 24, left: 24, br: '0 0 0 12px'}][i];
              return <div key={i} style={{ position: 'absolute', ...pos, width: 24, height: 24, border: '3px solid #fff', borderRadius: pos.br, borderTopColor: i < 2 ? '#fff' : 'transparent', borderRightColor: (i === 1 || i === 2) ? '#fff' : 'transparent', borderBottomColor: i > 1 ? '#fff' : 'transparent', borderLeftColor: (i === 0 || i === 3) ? '#fff' : 'transparent' }} />;
            })}
          </div>
          <button onClick={() => setStep('analyzing')} style={{
            marginTop: 14, alignSelf: 'center', width: 72, height: 72, borderRadius: '50%',
            border: `4px solid ${theme.text}`, background: '#fff', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ width: 50, height: 50, borderRadius: '50%', background: theme.accent }} />
          </button>
          <div style={{ textAlign: 'center', marginTop: 6, fontSize: 11, color: theme.muted, fontFamily: 'Quicksand', letterSpacing: 1 }}>TAP TO CAPTURE</div>
        </div>
      )}

      {step === 'analyzing' && (
        <div style={{ flex: 1, padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
          <div style={{
            width: 220, height: 220, borderRadius: 22, background: theme.headerGrad,
            position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ fontSize: 90, animation: 'pulseBubble 1.4s ease-in-out infinite' }}>{mission.icon}</div>
            {/* scan line */}
            <div style={{
              position: 'absolute', left: 0, right: 0, height: 3,
              background: `linear-gradient(90deg, transparent, ${theme.accent}, transparent)`,
              boxShadow: `0 0 16px ${theme.accent}`,
              animation: 'scan 1.6s linear infinite',
            }} />
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Jua', fontSize: 18, color: theme.text }}>AI가 사진을 확인하고 있어요</div>
            <div style={{ fontFamily: 'Quicksand', fontSize: 11, color: theme.muted, letterSpacing: 1, marginTop: 4 }}>ANALYZING IMAGE · {Math.round(progress)}%</div>
          </div>
          <div style={{ width: '80%', height: 8, borderRadius: 4, background: theme.line, overflow: 'hidden' }}>
            <div style={{ width: `${progress}%`, height: '100%', background: theme.accent, transition: 'width 0.15s' }} />
          </div>
        </div>
      )}

      {step === 'success' && (
        <SuccessPanel mission={mission} theme={theme} onDone={() => { onComplete(mission); }} />
      )}
    </div>
  );
}

function SuccessPanel({ mission, theme, onDone }) {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => { const t = setTimeout(() => setShow(true), 80); return () => clearTimeout(t); }, []);
  return (
    <div style={{ flex: 1, padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <Confetti active={show} theme={theme} />
      <div style={{
        transform: show ? 'scale(1)' : 'scale(0.5)', opacity: show ? 1 : 0,
        transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
      }}>
        <CatChar mood="happy" size={180} palette={theme.cat} />
        <div style={{ fontFamily: 'Jua', fontSize: 28, color: theme.text, textAlign: 'center' }}>미션 성공!</div>
        <div style={{ fontFamily: 'Quicksand', fontSize: 12, color: theme.muted, letterSpacing: 2 }}>MISSION COMPLETE</div>

        <div style={{ background: theme.card, borderRadius: 18, padding: '14px 20px', boxShadow: '0 4px 16px rgba(0,0,0,0.06)', display: 'flex', gap: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <StarIcon size={26} color={theme.star} sparkle />
            <span style={{ fontFamily: 'Jua', fontSize: 22, color: theme.text }}>+{mission.stars}</span>
          </div>
          <div style={{ width: 1, background: theme.line }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 18 }}>⚡</span>
            <span style={{ fontFamily: 'Jua', fontSize: 22, color: theme.text }}>+{mission.exp}</span>
          </div>
        </div>
      </div>

      <button onClick={onDone} style={{
        position: 'absolute', bottom: 24, left: 24, right: 24,
        border: 'none', background: theme.success, color: '#fff',
        padding: '16px', borderRadius: 20, fontFamily: 'Jua', fontSize: 16,
        cursor: 'pointer', boxShadow: `0 4px 0 ${theme.text}`,
      }}>보상 받기 · Claim Reward</button>
    </div>
  );
}

window.HomeScreen = HomeScreen;
window.MissionScreen = MissionScreen;
window.MissionFlow = MissionFlow;
window.MissionCard = MissionCard;
window.StarPill = StarPill;
window.SectionTitle = SectionTitle;
