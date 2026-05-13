(function(){
// nova-screens-a.jsx — auth, home, quest list, mission flow
const { useState: useN, useEffect: useNE, useRef: useNR } = React;

// ─── Shared UI ──────────────────────────────────────
function NovaBg({ theme, children, style }) {
  const isDark = theme.name === '깊은 밤';
  return (
    <div style={{
      width: '100%', height: '100%',
      background: theme.bg,
      backgroundImage: isDark
        ? `radial-gradient(ellipse at 20% 0%, ${theme.skySoft}55 0%, transparent 60%),
           radial-gradient(ellipse at 90% 90%, ${theme.accentSoft}30 0%, transparent 55%)`
        : `radial-gradient(ellipse at 50% -10%, ${theme.starSoft}66 0%, transparent 55%),
           radial-gradient(ellipse at 100% 100%, ${theme.accentSoft}88 0%, transparent 60%)`,
      position: 'relative',
      overflow: 'hidden',
      ...style,
    }}>
      {/* scattered stars in dark mode */}
      {isDark && <StarField theme={theme} />}
      {children}
    </div>
  );
}

function StarField({ theme, density = 28 }) {
  const stars = React.useMemo(() => {
    const arr = [];
    let seed = 1;
    const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (let i = 0; i < density; i++) {
      arr.push({
        x: rnd() * 100, y: rnd() * 100,
        s: rnd() * 1.8 + 0.6,
        op: rnd() * 0.6 + 0.2,
        d: rnd() * 3 + 1,
        delay: rnd() * 4,
      });
    }
    return arr;
  }, [density]);
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {stars.map((s, i) => (
        <span key={i} style={{
          position: 'absolute', left: `${s.x}%`, top: `${s.y}%`,
          width: s.s, height: s.s, borderRadius: s.s,
          background: i % 4 === 0 ? theme.star : theme.ink,
          opacity: s.op,
          animation: `nova-twinkle ${s.d}s ${s.delay}s infinite ease-in-out`,
        }} />
      ))}
    </div>
  );
}

function NCard({ theme, children, style, padding = 14 }) {
  return (
    <div style={{
      background: theme.card,
      border: `1px solid ${theme.line}`,
      borderRadius: 14,
      padding,
      position: 'relative',
      ...style,
    }}>
      {children}
    </div>
  );
}

function NButton({ theme, children, onClick, primary, ghost, size = 'md', style, disabled }) {
  const [hover, setHover] = useN(false);
  const pad = size === 'lg' ? '14px 22px' : size === 'sm' ? '6px 12px' : '10px 16px';
  const fontSize = size === 'lg' ? 16 : size === 'sm' ? 12 : 14;
  let bg, color, border;
  if (primary) {
    bg = theme.star; color = theme.bgDeep; border = `1px solid ${theme.star}`;
  } else if (ghost) {
    bg = 'transparent'; color = theme.ink; border = `1px solid ${theme.line}`;
  } else {
    bg = theme.cardSoft; color = theme.ink; border = `1px solid ${theme.line}`;
  }
  return (
    <button onClick={disabled ? undefined : onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        appearance: 'none', font: 'inherit', fontSize, fontWeight: 600, letterSpacing: '-0.01em',
        padding: pad, background: bg, color, border, borderRadius: 8,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        transition: 'transform 0.1s, filter 0.1s',
        transform: hover && !disabled ? 'translateY(-1px)' : 'translateY(0)',
        filter: hover && !disabled ? 'brightness(1.08)' : 'none',
        ...style,
      }}>{children}</button>
  );
}

// ─── Status header w/ rank, level, shard count ─────
function NovaTopBar({ theme, state }) {
  const stage = window.NOVA.STAGES.find(s => state.level >= s.min && state.level <= s.max) || window.NOVA.STAGES[0];
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 18px 6px',
    }}>
      <div>
        <div style={{ fontSize: 10, color: theme.muted, letterSpacing: 2, textTransform: 'uppercase', fontFamily: 'IBM Plex Sans KR, sans-serif' }}>
          LV.{state.level} · {stage.title}
        </div>
        <div style={{ fontSize: 17, fontWeight: 700, color: theme.ink, marginTop: 2, fontFamily: "'Gowun Batang', serif" }}>
          {state.name}
        </div>
      </div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 6,
        padding: '7px 12px',
        background: theme.cardSoft,
        border: `1px solid ${theme.line}`,
        borderRadius: 999,
      }}>
        <window.NOVA_VISUAL.ShardIcon size={14} color={theme.star} line={theme.bgDeep} />
        <span style={{ fontWeight: 700, color: theme.star, fontSize: 14 }}>{state.shards}</span>
      </div>
    </div>
  );
}

// ─── Bottom nav ─────────────────────────────────────
function NovaNav({ tab, setTab, theme }) {
  const tabs = [
    { id: 'home',  label: '홈',     icon: '⌂' },
    { id: 'quest', label: '퀘스트', icon: '◇' },
    { id: 'shop',  label: '상점',   icon: '✦' },
    { id: 'sky',   label: '별자리', icon: '✺' },
    { id: 'me',    label: '나',     icon: '◉' },
  ];
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      background: `linear-gradient(180deg, ${theme.bg}00 0%, ${theme.bg} 30%)`,
      paddingTop: 16,
      zIndex: 10,
    }}>
      <div style={{
        margin: '0 14px 12px',
        background: theme.card,
        border: `1px solid ${theme.line}`,
        borderRadius: 20,
        padding: '8px 4px',
        display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)',
        boxShadow: `0 8px 30px ${theme.bgDeep}88`,
      }}>
        {tabs.map(t => {
          const active = tab === t.id;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              appearance: 'none', background: 'transparent', border: 'none',
              font: 'inherit', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
              padding: '6px 0',
              color: active ? theme.star : theme.muted,
            }}>
              <span style={{ fontSize: 18, lineHeight: 1, fontFamily: 'Times, serif' }}>{t.icon}</span>
              <span style={{ fontSize: 10, fontWeight: active ? 700 : 500, letterSpacing: '-0.02em' }}>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── AUTH login ─────────────────────────────────────
function NovaLogin({ theme, onLogin }) {
  const [email, setEmail] = useN('hello@polaris.app');
  const [pw, setPw] = useN('•••••••');
  return (
    <NovaBg theme={theme} style={{ padding: '40px 22px 22px', display: 'flex', flexDirection: 'column' }}>
      {/* Logo block */}
      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <div style={{
          width: 92, height: 92, margin: '0 auto 16px',
          borderRadius: '50%',
          background: `radial-gradient(circle at 50% 45%, ${theme.star}aa 0%, ${theme.nova}44 45%, transparent 80%)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}>
          <window.NOVA_VISUAL.ShardIcon size={48} color={theme.star} line={theme.ink} />
          <span style={{ position: 'absolute', top: -2, right: 6, color: theme.ink, fontSize: 12 }}>✧</span>
          <span style={{ position: 'absolute', bottom: 4, left: 0, color: theme.ink, fontSize: 10 }}>✦</span>
        </div>
        <div style={{ fontSize: 11, color: theme.muted, letterSpacing: 6, marginBottom: 8 }}>POLARIS</div>
        <h1 style={{
          fontFamily: "'Gowun Batang', serif",
          fontSize: 28, color: theme.ink, margin: '0 0 8px', fontWeight: 700, lineHeight: 1.3,
        }}>
          당신의 일상이<br/>별이 되는 곳
        </h1>
        <div style={{ fontSize: 12, color: theme.inkSoft, marginTop: 4, letterSpacing: '-0.02em' }}>
          오늘 작은 행동 하나가 노바의 빛이 됩니다
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 20 }} />

      <NCard theme={theme} padding={18} style={{ marginBottom: 12 }}>
        <label style={{ display: 'block', fontSize: 10, color: theme.muted, marginBottom: 5, letterSpacing: 2 }}>EMAIL</label>
        <input value={email} onChange={e => setEmail(e.target.value)} style={{
          width: '100%', padding: '10px 12px', font: 'inherit', fontSize: 14,
          background: theme.cardSoft, color: theme.ink,
          border: `1px solid ${theme.line}`, borderRadius: 6, marginBottom: 12,
        }} />
        <label style={{ display: 'block', fontSize: 10, color: theme.muted, marginBottom: 5, letterSpacing: 2 }}>PASSWORD</label>
        <input type="password" value={pw} onChange={e => setPw(e.target.value)} style={{
          width: '100%', padding: '10px 12px', font: 'inherit', fontSize: 14,
          background: theme.cardSoft, color: theme.ink,
          border: `1px solid ${theme.line}`, borderRadius: 6, marginBottom: 16,
        }} />
        <NButton theme={theme} primary onClick={onLogin} style={{ width: '100%' }}>
          ✦  로그인
        </NButton>
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <NButton theme={theme} ghost onClick={onLogin} style={{ flex: 1 }} size="sm">새 계정</NButton>
          <NButton theme={theme} ghost onClick={onLogin} style={{ flex: 1 }} size="sm">둘러보기</NButton>
        </div>
      </NCard>

      <div style={{ fontSize: 10, color: theme.muted, textAlign: 'center', letterSpacing: 1 }}>
        v0.1 · PROTOTYPE · POLARIS
      </div>
    </NovaBg>
  );
}

// ─── Character creation — hatch the egg ─────────────
function NovaHatch({ theme, onComplete }) {
  const [stage, setStage] = useN('intro');  // intro → tap → name
  const [taps, setTaps] = useN(0);
  const [name, setName] = useN('');
  const crackLevel = Math.min(taps, 5);

  function tap() {
    setTaps(t => t + 1);
    if (taps >= 4) setTimeout(() => setStage('name'), 600);
  }

  return (
    <NovaBg theme={theme} style={{ padding: '40px 22px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ fontSize: 10, color: theme.muted, letterSpacing: 3 }}>STEP 1 / 1</div>
      <h2 style={{
        fontFamily: "'Gowun Batang', serif",
        fontSize: 22, color: theme.ink, margin: '8px 0 4px', fontWeight: 700, textAlign: 'center',
      }}>
        {stage === 'name' ? '이름을 지어주세요' : '별의 알이 도착했어요'}
      </h2>
      <div style={{ fontSize: 12, color: theme.inkSoft, textAlign: 'center', maxWidth: 280 }}>
        {stage === 'name'
          ? '깨어난 작은 별짐승. 부를 이름이 필요해요.'
          : '북극성 근처에서 떨어진 작은 별. 알을 톡톡 두드려 깨워주세요.'}
      </div>

      <div style={{
        margin: '24px 0 16px',
        width: 260, height: 260,
        borderRadius: 24,
        background: `radial-gradient(circle at 50% 55%, ${theme.cardSoft} 0%, ${theme.bg} 75%)`,
        border: `1px solid ${theme.line}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <StarField theme={theme} density={14} />
        {stage !== 'name' ? (
          <button onClick={tap} aria-label="알을 두드리기" style={{
            appearance: 'none', background: 'transparent', border: 'none', cursor: 'pointer',
            padding: 0, animation: taps > 0 ? `nova-shake 0.3s ${taps}` : 'none',
          }}>
            <window.NOVA_VISUAL.NovaCreature stage="EGG" size={170} theme={theme} />
          </button>
        ) : (
          <div style={{ animation: 'nova-pop 0.5s ease' }}>
            <window.NOVA_VISUAL.NovaCreature stage="HATCHLING" size={180} theme={theme} reaction="happy" accessories={{}} />
          </div>
        )}
      </div>

      {stage !== 'name' ? (
        <>
          <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} style={{
                width: 16, height: 4, borderRadius: 2,
                background: i < crackLevel ? theme.star : theme.line,
              }} />
            ))}
          </div>
          <div style={{ fontSize: 12, color: theme.muted, marginBottom: 16 }}>
            {taps === 0 ? '알을 두드려보세요 (5회)' : `${crackLevel} / 5 · 금이 가고 있어요`}
          </div>
          <NButton theme={theme} primary size="lg" onClick={tap} style={{ width: '100%' }}>
            ☄  톡톡 두드리기
          </NButton>
        </>
      ) : (
        <>
          <input value={name} onChange={e => setName(e.target.value.slice(0, 10))}
            placeholder="예: 노바, 별이, 모루…" maxLength={10}
            style={{
              width: '100%', padding: '14px 16px', font: 'inherit', fontSize: 16,
              background: theme.card, color: theme.ink,
              border: `1px solid ${theme.line}`, borderRadius: 10, marginBottom: 6,
              textAlign: 'center',
              fontFamily: "'Gowun Batang', serif",
            }} />
          <div style={{ fontSize: 10, color: theme.muted, marginBottom: 16 }}>최대 10자 · 언제든 바꿀 수 있어요</div>
          <NButton theme={theme} primary size="lg" disabled={!name.trim()}
            onClick={() => onComplete({ name: name.trim() })}
            style={{ width: '100%' }}>
            오늘부터 같이 살아요  →
          </NButton>
        </>
      )}
    </NovaBg>
  );
}

// ─── HOME ───────────────────────────────────────────
function NovaHome({ state, theme, openQuest, onPet, onCare, setTab }) {
  const stage = window.NOVA.STAGES.find(s => state.level >= s.min && state.level <= s.max) || window.NOVA.STAGES[0];
  const nextNeed = window.NOVA.LEVELS[state.level] || 9999;
  const currNeed = window.NOVA.LEVELS[state.level - 1] || 0;
  const expProg = Math.round(((state.exp - currNeed) / (nextNeed - currNeed)) * 100);
  const dailyTotal = state.quests.filter(q => q.type === 'DAILY').length;
  const dailyDone = state.quests.filter(q => q.type === 'DAILY' && q.done).length;
  const claimables = window.NOVA.ACH.filter(a => a.state === 'CLAIMABLE').length;

  return (
    <div style={{ paddingBottom: 96, color: theme.ink }}>
      <NovaTopBar theme={theme} state={state} />

      {/* Hero — Nova stage */}
      <div style={{ padding: '8px 18px 0' }}>
        <NCard theme={theme} padding={0} style={{ overflow: 'hidden' }}>
          <div style={{
            padding: '12px 14px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div>
              <div style={{ fontSize: 10, color: theme.muted, letterSpacing: 2 }}>{stage.en.toUpperCase()}</div>
              <div style={{ fontFamily: "'Gowun Batang', serif", fontSize: 17, fontWeight: 700, color: theme.ink, marginTop: 1 }}>
                {state.name} · Lv.{state.level}
              </div>
            </div>
            <div style={{ fontSize: 10, color: theme.muted, textAlign: 'right' }}>
              <div>5월 12일 · 화</div>
              <div style={{ color: theme.success, marginTop: 1 }}>● 출석 완료</div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', padding: '6px 0 12px' }}>
            <window.NOVA_VISUAL.NovaStage
              stage={stage.id} accessories={state.equipped} theme={theme}
              reaction={state.reaction} onTap={onPet} size={220}
            />
          </div>

          {/* Speech bubble */}
          <div style={{ padding: '0 18px 12px', textAlign: 'center', fontSize: 12, color: theme.inkSoft, lineHeight: 1.5 }}>
            <div style={{
              display: 'inline-block', padding: '8px 14px', borderRadius: 999,
              background: theme.cardSoft, border: `1px solid ${theme.line}`,
              fontFamily: "'Gowun Batang', serif",
            }}>
              "오늘은 어떤 별조각을 찾을까?"
            </div>
          </div>

          {/* EXP bar */}
          <div style={{ padding: '0 18px 14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 5 }}>
              <span style={{ fontSize: 10, color: theme.muted, letterSpacing: 1.5 }}>EXP {state.exp} / {nextNeed}</span>
              <span style={{ fontSize: 10, color: theme.star }}>다음 단계까지 {nextNeed - state.exp}</span>
            </div>
            <div style={{ height: 6, background: theme.cardSoft, borderRadius: 3, overflow: 'hidden', border: `1px solid ${theme.line}` }}>
              <div style={{ width: `${expProg}%`, height: '100%',
                background: `linear-gradient(90deg, ${theme.star}, ${theme.nova})`,
                transition: 'width 0.5s' }} />
            </div>
          </div>

          {/* Care strip */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1,
            background: theme.line, borderTop: `1px solid ${theme.line}`,
          }}>
            {window.NOVA.CARE.map(c => {
              const cd = state.cooldown?.[c.id] > Date.now();
              return (
                <button key={c.id} onClick={() => onCare(c.id)} disabled={cd} style={{
                  appearance: 'none', font: 'inherit', cursor: cd ? 'not-allowed' : 'pointer',
                  background: theme.card, padding: '10px 4px', border: 'none',
                  color: cd ? theme.muted : theme.ink,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
                  opacity: cd ? 0.5 : 1,
                }}>
                  <span style={{ fontSize: 18 }}>{c.icon}</span>
                  <span style={{ fontSize: 11, fontWeight: 600 }}>{c.title}</span>
                </button>
              );
            })}
          </div>
        </NCard>
      </div>

      {/* Status strip */}
      <div style={{ padding: '14px 18px 0', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {[
          { label: 'hunger',    val: state.care.hunger, key: 'h' },
          { label: 'sleepiness',val: state.care.sleepiness, key: 's' },
          { label: 'mood',      val: state.care.mood, key: 'm' },
        ].map(s => (
          <div key={s.key} style={{
            background: theme.card, border: `1px solid ${theme.line}`, borderRadius: 10,
            padding: '8px 10px',
          }}>
            <div style={{ fontSize: 9, color: theme.muted, letterSpacing: 1, textTransform: 'uppercase' }}>{s.label}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: theme.ink, marginTop: 2 }}>{s.val}</div>
            <div style={{ height: 3, background: theme.cardSoft, borderRadius: 2, marginTop: 4 }}>
              <div style={{ width: `${s.val}%`, height: '100%', background: s.val > 70 ? theme.success : s.val > 30 ? theme.star : theme.danger, borderRadius: 2 }} />
            </div>
          </div>
        ))}
      </div>

      {/* Today section */}
      <div style={{ padding: '20px 18px 0' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 8 }}>
          <div>
            <div style={{ fontSize: 10, color: theme.muted, letterSpacing: 2 }}>TODAY · 오늘의 작은 행동</div>
            <div style={{ fontFamily: "'Gowun Batang', serif", fontSize: 18, fontWeight: 700, marginTop: 2 }}>
              일일 퀘스트 <span style={{ color: theme.star }}>{dailyDone}</span><span style={{ color: theme.muted }}>/{dailyTotal}</span>
            </div>
          </div>
          <button onClick={() => setTab('quest')} style={{
            appearance: 'none', font: 'inherit', cursor: 'pointer',
            background: 'transparent', border: 'none', color: theme.star,
            fontSize: 12, fontWeight: 600,
          }}>전체 보기 →</button>
        </div>
        {state.quests.filter(q => q.type === 'DAILY' && !q.done).slice(0, 2).map(q => (
          <QuestRow key={q.id} q={q} theme={theme} onTap={() => openQuest(q)} />
        ))}
      </div>

      {/* Quick claim alerts */}
      {claimables > 0 && (
        <div style={{ padding: '14px 18px 0' }}>
          <button onClick={() => setTab('sky')} style={{
            width: '100%', appearance: 'none', font: 'inherit', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '12px 14px',
            background: `linear-gradient(90deg, ${theme.starSoft}aa, ${theme.cardSoft})`,
            border: `1px solid ${theme.star}55`, borderRadius: 12,
            color: theme.ink, textAlign: 'left',
          }}>
            <span style={{ fontSize: 24 }}>✦</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{claimables}개의 별자리가 완성됐어요</div>
              <div style={{ fontSize: 11, color: theme.muted, marginTop: 1 }}>보상을 받으러 가기 →</div>
            </div>
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Quest Row component ────────────────────────────
function QuestRow({ q, theme, onTap }) {
  const typeBadge = { DAILY: '일일', WEEKLY: '주간', GENERAL: '일반', SEASON: '시즌' }[q.type];
  const typeColor = { DAILY: theme.star, WEEKLY: theme.sky, GENERAL: theme.success, SEASON: theme.accent }[q.type];

  // WEEKLY without photo
  if (q.type === 'WEEKLY') {
    const prog = Math.round((q.progress / q.target) * 100);
    return (
      <div style={{
        background: theme.card, border: `1px solid ${theme.line}`, borderRadius: 12,
        padding: 12, marginBottom: 8, color: theme.ink,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          <span style={{ fontSize: 9, fontWeight: 700, padding: '2px 6px', background: typeColor, color: theme.bgDeep, borderRadius: 4, letterSpacing: 1 }}>{typeBadge}</span>
          <span style={{ fontSize: 11, color: theme.muted }}>{q.condition}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 15, fontWeight: 700, fontFamily: "'Gowun Batang', serif" }}>{q.title}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: theme.star, fontWeight: 700, fontSize: 13 }}>
            <window.NOVA_VISUAL.ShardIcon size={12} color={theme.star} line={theme.bgDeep} />+{q.star}
          </div>
        </div>
        <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ flex: 1, height: 6, background: theme.cardSoft, borderRadius: 3, overflow: 'hidden' }}>
            <div style={{ width: `${prog}%`, height: '100%', background: q.claimable ? theme.success : typeColor }} />
          </div>
          <div style={{ fontSize: 11, color: theme.muted }}>{q.progress}/{q.target}</div>
          {q.claimable && (
            <button onClick={onTap} style={{
              appearance: 'none', font: 'inherit', cursor: 'pointer',
              padding: '4px 10px', background: theme.success, color: '#fff',
              border: 'none', borderRadius: 6, fontSize: 11, fontWeight: 700,
            }}>받기</button>
          )}
        </div>
      </div>
    );
  }

  return (
    <button onClick={onTap} disabled={q.done} style={{
      appearance: 'none', font: 'inherit', cursor: q.done ? 'default' : 'pointer',
      width: '100%', textAlign: 'left',
      background: q.done ? theme.cardSoft : theme.card,
      border: `1px solid ${theme.line}`, borderRadius: 12,
      padding: 12, marginBottom: 8, color: theme.ink,
      display: 'flex', alignItems: 'center', gap: 12,
      opacity: q.done ? 0.55 : 1,
    }}>
      <div style={{
        width: 42, height: 42, borderRadius: 10,
        background: q.done ? theme.successSoft : `${typeColor}22`,
        border: `1px solid ${q.done ? theme.success : typeColor}55`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 22,
      }}>{q.done ? '✓' : q.emoji}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <span style={{ fontSize: 9, fontWeight: 700, padding: '2px 6px', background: typeColor, color: theme.bgDeep, borderRadius: 4, letterSpacing: 1 }}>{typeBadge}</span>
          {q.tag && <span style={{ fontSize: 10, color: theme.muted }}># {q.tag}</span>}
          {q.season && <span style={{ fontSize: 10, color: theme.accent }}>· {q.season}</span>}
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, fontFamily: "'Gowun Batang', serif", textDecoration: q.done ? 'line-through' : 'none' }}>{q.title}</div>
        <div style={{ fontSize: 11, color: theme.muted, marginTop: 1 }}>{q.hint}</div>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, color: theme.star, fontWeight: 700, fontSize: 13, justifyContent: 'flex-end' }}>
          <window.NOVA_VISUAL.ShardIcon size={12} color={theme.star} line={theme.bgDeep} />+{q.star}
        </div>
        <div style={{ fontSize: 10, color: theme.muted, marginTop: 1 }}>EXP +{q.exp}</div>
      </div>
    </button>
  );
}

// ─── Quest list with type tabs ─────────────────────
function NovaQuests({ state, theme, openQuest }) {
  const [type, setType] = useN('DAILY');
  const types = [
    { id: 'DAILY',   label: '일일',  desc: '매일 00:00 초기화' },
    { id: 'WEEKLY',  label: '주간',  desc: '조건 달성형' },
    { id: 'GENERAL', label: '일반',  desc: '상시 · 1일 1회' },
    { id: 'SEASON',  label: '시즌',  desc: '작은 활력 시즌' },
  ];
  const filtered = state.quests.filter(q => q.type === type);

  return (
    <div style={{ paddingBottom: 96, color: theme.ink }}>
      <NovaTopBar theme={theme} state={state} />
      <div style={{ padding: '4px 18px 0' }}>
        <h2 style={{ fontFamily: "'Gowun Batang', serif", fontSize: 22, fontWeight: 700, margin: '0 0 4px' }}>오늘의 별조각</h2>
        <div style={{ fontSize: 11, color: theme.muted, marginBottom: 14 }}>
          사진으로 인증 → AI 판독 → 별조각 지급
        </div>

        <div style={{ display: 'flex', gap: 6, marginBottom: 12, overflowX: 'auto' }}>
          {types.map(t => (
            <button key={t.id} onClick={() => setType(t.id)} style={{
              appearance: 'none', font: 'inherit', cursor: 'pointer',
              padding: '8px 12px', flexShrink: 0,
              background: type === t.id ? theme.ink : theme.card,
              color: type === t.id ? theme.bg : theme.ink,
              border: `1px solid ${type === t.id ? theme.ink : theme.line}`,
              borderRadius: 999, fontSize: 12, fontWeight: 600,
            }}>{t.label}</button>
          ))}
        </div>
        <div style={{ fontSize: 11, color: theme.muted, marginBottom: 10, letterSpacing: 1 }}>
          {types.find(x => x.id === type).desc}
        </div>

        {filtered.length === 0 && (
          <div style={{ padding: 24, textAlign: 'center', color: theme.muted, fontSize: 12 }}>
            아직 열린 미션이 없어요.
          </div>
        )}
        {filtered.map(q => <QuestRow key={q.id} q={q} theme={theme} onTap={() => openQuest(q)} />)}
      </div>
    </div>
  );
}

window.NOVA_SCREENS_A = {
  NovaBg, NCard, NButton, NovaTopBar, NovaNav,
  NovaLogin, NovaHatch, NovaHome, NovaQuests, QuestRow, StarField,
};

})();