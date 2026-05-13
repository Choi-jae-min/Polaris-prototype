// polaris-screens.jsx — All screens for Polaris prototype.
// Auth (login + character adoption) → Main (home/quests/shop/profile) → Mission flow.

const { useState: usePolState, useEffect: usePolEffect, useRef: usePolRef, useMemo: usePolMemo } = React;

// ─── Paper background ────────────────────────────────
function PaperBg({ theme, children, style }) {
  return (
    <div style={{
      background: theme.paper,
      backgroundImage: `
        radial-gradient(ellipse at 20% 10%, ${theme.paperDeep}66 0%, transparent 60%),
        radial-gradient(ellipse at 80% 90%, ${theme.paperDeep}44 0%, transparent 55%),
        repeating-linear-gradient(0deg, transparent 0 24px, ${theme.line}10 24px 25px)
      `,
      ...style,
    }}>
      {children}
    </div>
  );
}

// ─── Tape / sticker / pencil card ────────────────────
function TapeCard({ theme, children, rotate = 0, padding = 14, style }) {
  return (
    <div style={{
      position: 'relative',
      background: '#fff',
      borderRadius: 6,
      border: `1.5px solid ${theme.line}`,
      boxShadow: `0 2px 0 ${theme.paperEdge}, 0 6px 16px rgba(0,0,0,0.06)`,
      padding,
      transform: `rotate(${rotate}deg)`,
      ...style,
    }}>
      {/* tape strip */}
      <div style={{
        position: 'absolute', top: -8, left: '50%', transform: 'translateX(-50%) rotate(-2deg)',
        width: 56, height: 16, background: 'rgba(220,200,140,0.55)',
        border: '1px dashed rgba(0,0,0,0.12)',
      }} />
      {children}
    </div>
  );
}

// ─── Sketchy button ─────────────────────────────────
function SketchButton({ theme, children, onClick, primary, size = 'md', style, disabled }) {
  const [hover, setHover] = usePolState(false);
  const pad = size === 'lg' ? '14px 22px' : size === 'sm' ? '6px 12px' : '10px 16px';
  const fontSize = size === 'lg' ? 18 : size === 'sm' ? 13 : 15;
  return (
    <button
      onClick={disabled ? undefined : onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        appearance: 'none',
        font: 'inherit',
        fontSize, fontWeight: 600,
        padding: pad,
        background: primary ? theme.ink : '#fff',
        color: primary ? theme.paper : theme.ink,
        border: `2px solid ${theme.ink}`,
        borderRadius: 4,
        boxShadow: hover && !disabled
          ? `3px 3px 0 ${theme.ink}, 0 0 0 0 transparent`
          : `5px 5px 0 ${theme.ink}`,
        transform: hover && !disabled ? 'translate(2px, 2px)' : 'translate(0, 0)',
        transition: 'transform 0.08s, box-shadow 0.08s',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        ...style,
      }}>
      {children}
    </button>
  );
}

// ─── Top inline-status bar with star shards ─────────
function TopBar({ theme, state }) {
  const rank = window.POLARIS.RANKS.slice().reverse().find(r => state.totalShards >= r.min) || window.POLARIS.RANKS[0];
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 18px 8px', gap: 10,
    }}>
      <div>
        <div style={{ fontSize: 11, color: theme.muted, letterSpacing: 1, textTransform: 'uppercase' }}>RANK</div>
        <div style={{ fontSize: 15, fontWeight: 700, color: theme.ink, marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ color: theme.accent }}>✦</span>
          {rank.title}
        </div>
      </div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 6,
        padding: '6px 12px',
        background: '#fff',
        border: `1.5px solid ${theme.ink}`,
        borderRadius: 999,
        boxShadow: `2px 2px 0 ${theme.ink}`,
      }}>
        <window.ShardStar size={16} color={theme.star} line={theme.ink} />
        <span style={{ fontWeight: 700, color: theme.ink, fontSize: 15 }}>{state.shards}</span>
      </div>
    </div>
  );
}

// ─── Bottom nav ─────────────────────────────────────
function PolarisNav({ tab, setTab, theme }) {
  const tabs = [
    { id: 'home',    label: '홈',     en: 'Home',  icon: '⌂' },
    { id: 'quest',   label: '퀘스트', en: 'Quest', icon: '☆' },
    { id: 'shop',    label: '상점',   en: 'Shop',  icon: '✦' },
    { id: 'profile', label: '내 정보', en: 'Me',    icon: '◉' },
  ];
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      background: theme.paper,
      borderTop: `1.5px solid ${theme.ink}`,
      padding: '6px 6px 12px',
      display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0,
      zIndex: 10,
    }}>
      {tabs.map(t => {
        const active = tab === t.id;
        return (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            appearance: 'none', background: 'transparent', border: 'none',
            font: 'inherit', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            padding: '8px 0',
            color: active ? theme.accent : theme.muted,
          }}>
            <span style={{ fontSize: 22, lineHeight: 1, fontWeight: 700 }}>{t.icon}</span>
            <span style={{ fontSize: 11, fontWeight: active ? 700 : 500 }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── AUTH: Login screen ─────────────────────────────
function AuthLogin({ theme, onAuth }) {
  const [email, setEmail] = usePolState('hello@polaris.app');
  const [pw, setPw] = usePolState('••••••');
  const [mode, setMode] = usePolState('login');
  return (
    <PaperBg theme={theme} style={{ width: '100%', height: '100%', padding: '40px 26px 26px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ textAlign: 'center', marginTop: 30 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, color: theme.muted, letterSpacing: 4, textTransform: 'uppercase' }}>
          <span style={{ color: theme.accent }}>✦</span> Polaris <span style={{ color: theme.accent }}>✦</span>
        </div>
        <h1 style={{ fontSize: 30, color: theme.ink, margin: '12px 0 6px', fontWeight: 700, lineHeight: 1.25 }}>
          손끝에서 그려지는<br/>일상의 빛
        </h1>
        <div style={{ fontSize: 13, color: theme.inkSoft, marginTop: 8 }}>
          별조각으로 키우는 나만의 아바타
        </div>
      </div>

      <div style={{ flex: 1 }} />

      <div style={{
        background: '#fff', border: `2px solid ${theme.ink}`,
        borderRadius: 10, padding: 18,
        boxShadow: `5px 5px 0 ${theme.ink}`,
      }}>
        <div style={{ display: 'flex', borderBottom: `1px solid ${theme.line}`, marginBottom: 14 }}>
          {['login', 'signup'].map(m => (
            <button key={m} onClick={() => setMode(m)} style={{
              flex: 1, appearance: 'none', background: 'transparent', border: 'none',
              padding: '8px 0', font: 'inherit', fontSize: 14, fontWeight: 600,
              color: mode === m ? theme.ink : theme.muted,
              borderBottom: mode === m ? `2px solid ${theme.accent}` : '2px solid transparent',
              cursor: 'pointer', marginBottom: -1,
            }}>{m === 'login' ? '로그인' : '회원가입'}</button>
          ))}
        </div>
        <label style={{ display: 'block', fontSize: 11, color: theme.muted, marginBottom: 4, letterSpacing: 1 }}>EMAIL</label>
        <input value={email} onChange={e => setEmail(e.target.value)} style={{
          width: '100%', padding: '10px 12px', font: 'inherit', fontSize: 14,
          border: `1.5px solid ${theme.line}`, borderRadius: 6, background: theme.paper, color: theme.ink,
          marginBottom: 12,
        }} />
        <label style={{ display: 'block', fontSize: 11, color: theme.muted, marginBottom: 4, letterSpacing: 1 }}>PASSWORD</label>
        <input type="password" value={pw} onChange={e => setPw(e.target.value)} style={{
          width: '100%', padding: '10px 12px', font: 'inherit', fontSize: 14,
          border: `1.5px solid ${theme.line}`, borderRadius: 6, background: theme.paper, color: theme.ink,
          marginBottom: 16,
        }} />
        <SketchButton theme={theme} primary onClick={onAuth} style={{ width: '100%' }}>
          {mode === 'login' ? '들어가기 →' : '캐릭터 입양하기 →'}
        </SketchButton>
        <div style={{ fontSize: 11, color: theme.muted, textAlign: 'center', marginTop: 10 }}>
          외부 가입 없이 · 이메일만으로 충분해요
        </div>
      </div>
    </PaperBg>
  );
}

// ─── AUTH: Character adoption ───────────────────────
function AuthAdopt({ theme, onComplete }) {
  const [species, setSpecies] = usePolState('bear');
  const [name, setName] = usePolState('');
  const [random, setRandom] = usePolState(false);
  const speciesList = ['bear', 'rabbit', 'fox'];
  function rollRandom() {
    setSpecies(speciesList[Math.floor(Math.random() * 3)]);
    setRandom(true);
    setTimeout(() => setRandom(false), 350);
  }
  return (
    <PaperBg theme={theme} style={{ width: '100%', height: '100%', padding: '24px 22px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 11, color: theme.muted, letterSpacing: 3, textTransform: 'uppercase' }}>STEP 2 / 2</div>
        <h2 style={{ fontSize: 22, color: theme.ink, margin: '8px 0 4px', fontWeight: 700 }}>친구를 입양해주세요</h2>
        <div style={{ fontSize: 12, color: theme.inkSoft }}>외형은 고정. 아이템으로 꾸며줄 수 있어요.</div>
      </div>

      <div style={{
        margin: '14px 0',
        padding: '20px 0 10px',
        background: '#fff',
        border: `2px solid ${theme.ink}`,
        borderRadius: 10,
        boxShadow: `4px 4px 0 ${theme.ink}`,
        display: 'flex', justifyContent: 'center', position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `repeating-linear-gradient(0deg, transparent 0 22px, ${theme.line}30 22px 23px)`,
          opacity: 0.6,
        }} />
        <div key={species + (random ? 'r' : '')} style={{ position: 'relative', animation: 'pop 0.35s ease' }}>
          <window.PolarisAnimal species={species} size={180} accessories={{}} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 14 }}>
        {speciesList.map(s => (
          <button key={s} onClick={() => setSpecies(s)} style={{
            appearance: 'none', font: 'inherit', cursor: 'pointer',
            padding: '8px 4px',
            background: species === s ? theme.ink : '#fff',
            color: species === s ? theme.paper : theme.ink,
            border: `2px solid ${theme.ink}`,
            borderRadius: 6,
            boxShadow: species === s ? 'none' : `3px 3px 0 ${theme.ink}`,
            transform: species === s ? 'translate(3px, 3px)' : 'none',
            fontWeight: 600, fontSize: 13,
          }}>
            {window.POLARIS_ANIMALS_META[s].ko}
          </button>
        ))}
      </div>

      <button onClick={rollRandom} style={{
        appearance: 'none', font: 'inherit', cursor: 'pointer',
        padding: '8px', background: 'transparent', color: theme.accent,
        border: `1.5px dashed ${theme.accent}`, borderRadius: 6, fontSize: 12, fontWeight: 600,
        marginBottom: 14,
      }}>↻ 무작위로 골라줘</button>

      <label style={{ display: 'block', fontSize: 11, color: theme.muted, marginBottom: 4, letterSpacing: 1 }}>이름 짓기</label>
      <input value={name} onChange={e => setName(e.target.value.slice(0, 10))} placeholder="예: 코코, 별이, 모루…" style={{
        width: '100%', padding: '12px 14px', font: 'inherit', fontSize: 15,
        border: `2px solid ${theme.ink}`, borderRadius: 6, background: '#fff', color: theme.ink,
        marginBottom: 14, boxShadow: `3px 3px 0 ${theme.ink}`,
      }} />

      <SketchButton theme={theme} primary disabled={!name.trim()}
        onClick={() => onComplete({ species, name: name.trim() })}
        style={{ width: '100%' }}>
        오늘부터 같이 살자 →
      </SketchButton>
    </PaperBg>
  );
}

// ─── HOME ─────────────────────────────────────────
function PolarisHome({ state, theme, openQuest, onPet }) {
  const todayDone = state.quests.filter(q => q.group === 'daily' && q.done).length;
  const todayTotal = state.quests.filter(q => q.group === 'daily').length;
  const nextRank = window.POLARIS.RANKS.find(r => r.min > state.totalShards);
  const currRank = window.POLARIS.RANKS.slice().reverse().find(r => state.totalShards >= r.min) || window.POLARIS.RANKS[0];
  const rankProg = nextRank
    ? Math.round(((state.totalShards - currRank.min) / (nextRank.min - currRank.min)) * 100)
    : 100;

  return (
    <div style={{ paddingBottom: 80 }}>
      <TopBar theme={theme} state={state} />

      {/* Stage with character */}
      <div style={{
        margin: '6px 18px 0',
        padding: '20px 14px 26px',
        background: state.equipped.bg === 's_bg_night' ? '#21314a' :
                    state.equipped.bg === 's_bg_grass' ? '#bcd4a4' :
                    state.equipped.bg === 's_bg_room' ? '#e2c9a8' : '#fff',
        border: `2px solid ${theme.ink}`,
        borderRadius: 14,
        boxShadow: `5px 5px 0 ${theme.ink}`,
        position: 'relative', overflow: 'hidden',
        textAlign: 'center',
      }}>
        {/* tape decor */}
        <div style={{ position: 'absolute', top: -10, left: '20%', width: 60, height: 18,
          background: 'rgba(220,180,100,0.55)', transform: 'rotate(-6deg)', border: '1px dashed rgba(0,0,0,0.15)' }} />
        <div style={{ position: 'absolute', top: -10, right: '20%', width: 60, height: 18,
          background: 'rgba(140,180,220,0.55)', transform: 'rotate(6deg)', border: '1px dashed rgba(0,0,0,0.15)' }} />

        <div style={{ fontSize: 11, color: state.equipped.bg === 's_bg_night' ? '#f0e6d2' : theme.muted, letterSpacing: 2 }}>
          나의 친구
        </div>
        <div style={{ fontSize: 22, color: state.equipped.bg === 's_bg_night' ? '#f9f3df' : theme.ink, fontWeight: 700, marginTop: 4 }}>
          {state.name} <span style={{ fontSize: 13, color: theme.muted, fontWeight: 500 }}>· {window.POLARIS_ANIMALS_META[state.species].ko}</span>
        </div>
        <button onClick={onPet} style={{
          appearance: 'none', background: 'transparent', border: 'none', cursor: 'pointer',
          marginTop: 10, padding: 0,
          animation: state.reaction === 'happy' ? 'wiggle 0.5s ease' :
                     state.reaction === 'blink' ? 'pop 0.3s ease' : 'none',
        }}>
          <window.PolarisAnimal species={state.species} size={200} accessories={state.equipped} reaction={state.reaction} line={theme.ink} />
        </button>
        <div style={{ fontSize: 11, color: state.equipped.bg === 's_bg_night' ? '#bcb398' : theme.muted, marginTop: 6 }}>
          ↑ 토닥토닥 해주세요
        </div>
      </div>

      {/* Today summary */}
      <div style={{ margin: '14px 18px 0' }}>
        <div style={{ fontSize: 11, color: theme.muted, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>오늘의 일과</div>
        <div style={{
          background: '#fff', border: `1.5px solid ${theme.line}`, borderRadius: 10,
          padding: 14,
        }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: theme.ink }}>
              일일 퀘스트 <span style={{ color: theme.accent }}>{todayDone}</span><span style={{ color: theme.muted }}>/{todayTotal}</span>
            </div>
            <div style={{ fontSize: 12, color: theme.muted }}>5월 12일 · 화</div>
          </div>
          <div style={{ marginTop: 10, display: 'flex', gap: 6 }}>
            {Array.from({ length: todayTotal }).map((_, i) => (
              <div key={i} style={{
                flex: 1, height: 10, borderRadius: 999,
                background: i < todayDone ? theme.accent : theme.paperDeep,
                border: `1px solid ${theme.ink}`,
              }} />
            ))}
          </div>
        </div>
      </div>

      {/* Rank progress */}
      <div style={{ margin: '14px 18px 0' }}>
        <div style={{
          background: '#fff', border: `1.5px solid ${theme.line}`, borderRadius: 10,
          padding: 14,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <div>
              <div style={{ fontSize: 11, color: theme.muted, letterSpacing: 2 }}>RANK</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: theme.ink }}>{currRank.title}</div>
            </div>
            <div style={{ fontSize: 11, color: theme.muted, textAlign: 'right' }}>
              다음 등급<br/>
              <span style={{ color: theme.ink, fontWeight: 600, fontSize: 13 }}>{nextRank ? nextRank.title : '최고 등급'}</span>
            </div>
          </div>
          <div style={{ height: 10, background: theme.paperDeep, borderRadius: 999, border: `1px solid ${theme.ink}`, overflow: 'hidden' }}>
            <div style={{ width: `${rankProg}%`, height: '100%', background: theme.accent, transition: 'width 0.4s' }} />
          </div>
          <div style={{ fontSize: 11, color: theme.muted, marginTop: 6, textAlign: 'right' }}>
            누적 ⭑ {state.totalShards}{nextRank ? ` / ${nextRank.min}` : ''}
          </div>
        </div>
      </div>

      {/* Quick quest peek */}
      <div style={{ margin: '14px 18px 0' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 6 }}>
          <div style={{ fontSize: 11, color: theme.muted, letterSpacing: 2, textTransform: 'uppercase' }}>지금 추천 미션</div>
          <div style={{ fontSize: 11, color: theme.accent, fontWeight: 600 }}>전체 보기 →</div>
        </div>
        {state.quests.filter(q => !q.done).slice(0, 2).map(q => (
          <QuestRow key={q.id} q={q} theme={theme} onTap={() => openQuest(q)} />
        ))}
      </div>
    </div>
  );
}

// ─── Quest Row ───────────────────────────────────
function QuestRow({ q, theme, onTap }) {
  const groupLabel = { daily: '일일', normal: '일반', story: '스토리' }[q.group];
  const groupColor = { daily: theme.accent, normal: theme.secondary, story: theme.success }[q.group];
  return (
    <button onClick={onTap} disabled={q.done} style={{
      appearance: 'none', font: 'inherit', cursor: q.done ? 'default' : 'pointer',
      width: '100%', textAlign: 'left',
      background: q.done ? theme.paperDeep : '#fff',
      border: `1.5px solid ${theme.line}`, borderRadius: 10,
      padding: 12, marginBottom: 8,
      display: 'flex', alignItems: 'center', gap: 12,
      opacity: q.done ? 0.65 : 1,
    }}>
      <div style={{
        width: 42, height: 42, borderRadius: 8,
        background: q.done ? theme.successSoft : groupColor + '22',
        border: `1.5px solid ${theme.line}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 22,
      }}>
        {q.done ? '✓' : q.emoji}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <span style={{
            fontSize: 9, fontWeight: 700, padding: '2px 6px',
            background: groupColor, color: '#fff', borderRadius: 4, letterSpacing: 1,
          }}>{groupLabel}</span>
          {q.tag && <span style={{ fontSize: 10, color: theme.muted }}># {q.tag}</span>}
        </div>
        <div style={{ fontSize: 15, fontWeight: 700, color: theme.ink, textDecoration: q.done ? 'line-through' : 'none' }}>
          {q.title}
        </div>
        <div style={{ fontSize: 11, color: theme.muted, marginTop: 1 }}>{q.hint}</div>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, color: theme.star, fontWeight: 700, fontSize: 14 }}>
          <window.ShardStar size={14} color={theme.star} line={theme.ink} />
          +{q.reward}
        </div>
        {!q.done && <div style={{ fontSize: 10, color: theme.accent, fontWeight: 600, marginTop: 2 }}>찍기 →</div>}
      </div>
    </button>
  );
}

// ─── QUEST screen with tabs ───────────────────────
function PolarisQuests({ state, theme, openQuest }) {
  const [group, setGroup] = usePolState('daily');
  const filtered = state.quests.filter(q => q.group === group);
  const tabs = [
    { id: 'daily',  label: '일일', desc: '매일 반복 · 5~10' },
    { id: 'normal', label: '일반', desc: '자기계발 · 20~30' },
    { id: 'story',  label: '스토리', desc: '시즌 한정 · 50+' },
  ];
  return (
    <div style={{ paddingBottom: 80 }}>
      <TopBar theme={theme} state={state} />

      <div style={{ margin: '0 18px' }}>
        <h2 style={{ fontSize: 22, color: theme.ink, margin: '4px 0 12px', fontWeight: 700 }}>오늘의 별조각</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 12 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setGroup(t.id)} style={{
              appearance: 'none', font: 'inherit', cursor: 'pointer',
              padding: '10px 6px',
              background: group === t.id ? theme.ink : '#fff',
              color: group === t.id ? theme.paper : theme.ink,
              border: `2px solid ${theme.ink}`,
              borderRadius: 8,
              boxShadow: group === t.id ? 'none' : `3px 3px 0 ${theme.ink}`,
              transform: group === t.id ? 'translate(3px, 3px)' : 'none',
              transition: 'all 0.1s',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{t.label}</div>
              <div style={{ fontSize: 9, opacity: 0.7, marginTop: 2 }}>{t.desc}</div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ padding: 24, textAlign: 'center', color: theme.muted, fontSize: 13 }}>
            아직 열린 미션이 없어요.
          </div>
        )}
        {filtered.map(q => <QuestRow key={q.id} q={q} theme={theme} onTap={() => openQuest(q)} />)}
      </div>
    </div>
  );
}

// ─── SHOP — sticker book ────────────────────────
function PolarisShop({ state, dispatch, theme }) {
  const [page, setPage] = usePolState('hat');
  const [preview, setPreview] = usePolState(null);
  const items = window.POLARIS.SHOP.filter(s => s.page === page);
  const pages = [
    { id: 'hat', label: '모자' },
    { id: 'acc', label: '소품' },
    { id: 'bg',  label: '배경' },
  ];

  // Preview-equip simulation
  const previewEquipped = preview
    ? (preview.slot === 'hat' ? { ...state.equipped, hat: preview.id } :
       preview.slot === 'acc' ? { ...state.equipped, acc: preview.id } :
       preview.slot === 'bg'  ? { ...state.equipped, bg: preview.id } : state.equipped)
    : state.equipped;

  return (
    <div style={{ paddingBottom: 80 }}>
      <TopBar theme={theme} state={state} />

      <div style={{ margin: '0 18px' }}>
        <h2 style={{ fontSize: 22, color: theme.ink, margin: '4px 0 4px', fontWeight: 700 }}>스티커 북</h2>
        <div style={{ fontSize: 12, color: theme.muted, marginBottom: 12 }}>한 장씩 넘기며 미리 입혀볼 수 있어요</div>

        {/* Page tabs — looks like notebook tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: -1, position: 'relative', zIndex: 2 }}>
          {pages.map(p => (
            <button key={p.id} onClick={() => { setPage(p.id); setPreview(null); }} style={{
              appearance: 'none', font: 'inherit', cursor: 'pointer',
              padding: '8px 16px',
              background: page === p.id ? '#fff' : theme.paperDeep,
              color: theme.ink, fontSize: 13, fontWeight: 700,
              border: `1.5px solid ${theme.ink}`,
              borderBottom: page === p.id ? '1.5px solid #fff' : `1.5px solid ${theme.ink}`,
              borderRadius: '8px 8px 0 0',
            }}>{p.label}</button>
          ))}
        </div>

        {/* Notebook page */}
        <div style={{
          background: '#fff', border: `1.5px solid ${theme.ink}`, borderRadius: '0 10px 10px 10px',
          padding: 14, position: 'relative', overflow: 'hidden',
        }}>
          {/* lined paper */}
          <div style={{ position: 'absolute', inset: 0,
            backgroundImage: `repeating-linear-gradient(0deg, transparent 0 28px, ${theme.line}40 28px 29px)` }} />

          {/* Preview pane */}
          <div style={{
            position: 'relative', textAlign: 'center', padding: '10px 0 14px',
            borderBottom: `1px dashed ${theme.line}`,
          }}>
            <window.PolarisAnimal species={state.species} size={130} accessories={previewEquipped} line={theme.ink} />
            <div style={{ fontSize: 11, color: preview ? theme.accent : theme.muted, marginTop: 2 }}>
              {preview ? `← 미리 입혀본 모습 · ${preview.title}` : '아래 스티커를 탭해서 미리보기'}
            </div>
          </div>

          {/* Stickers */}
          <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginTop: 12 }}>
            {items.map((it, idx) => {
              const owned = state.owned.includes(it.id);
              const equipped = state.equipped[it.slot] === it.id;
              const canBuy = state.shards >= it.cost;
              const rot = (idx % 4 - 2) * 1.5;
              return (
                <div key={it.id} style={{
                  background: theme.paper, border: `1.5px solid ${theme.ink}`, borderRadius: 8,
                  padding: 10, transform: `rotate(${rot}deg)`,
                  boxShadow: `2px 2px 0 ${theme.line}`,
                  position: 'relative',
                }}>
                  {it.limited && (
                    <div style={{
                      position: 'absolute', top: -6, right: 6,
                      fontSize: 9, fontWeight: 700, padding: '2px 6px',
                      background: theme.accent, color: '#fff', borderRadius: 4,
                      transform: 'rotate(8deg)', letterSpacing: 1,
                    }}>한정</div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 4,
                      background: it.swatch, border: `1.5px solid ${theme.ink}`,
                    }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: theme.ink, lineHeight: 1.2 }}>{it.title}</div>
                      <div style={{ fontSize: 10, color: theme.muted, marginTop: 1 }}>{it.en}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, gap: 4 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 3, fontWeight: 700, color: theme.ink, fontSize: 13 }}>
                      <window.ShardStar size={12} color={theme.star} line={theme.ink} />
                      {it.cost}
                    </div>
                    {owned ? (
                      <button onClick={() => dispatch({ type: 'EQUIP', slot: it.slot, id: equipped ? null : it.id })} style={{
                        appearance: 'none', font: 'inherit', cursor: 'pointer',
                        padding: '4px 10px', fontSize: 11, fontWeight: 700,
                        background: equipped ? theme.success : theme.successSoft,
                        color: equipped ? '#fff' : theme.success,
                        border: `1.5px solid ${theme.success}`, borderRadius: 4,
                      }}>{equipped ? '착용중' : '입히기'}</button>
                    ) : (
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button onClick={() => setPreview(preview?.id === it.id ? null : it)} style={{
                          appearance: 'none', font: 'inherit', cursor: 'pointer',
                          padding: '4px 8px', fontSize: 11, fontWeight: 600,
                          background: 'transparent', color: theme.ink,
                          border: `1.2px solid ${theme.line}`, borderRadius: 4,
                        }}>{preview?.id === it.id ? '↶' : '미리'}</button>
                        <button onClick={() => canBuy && dispatch({ type: 'BUY', item: it })} disabled={!canBuy} style={{
                          appearance: 'none', font: 'inherit', cursor: canBuy ? 'pointer' : 'not-allowed',
                          padding: '4px 10px', fontSize: 11, fontWeight: 700,
                          background: canBuy ? theme.ink : theme.line,
                          color: canBuy ? theme.paper : theme.muted,
                          border: 'none', borderRadius: 4,
                        }}>구매</button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PROFILE ─────────────────────────────────────
function PolarisProfile({ state, dispatch, theme }) {
  const rank = window.POLARIS.RANKS.slice().reverse().find(r => state.totalShards >= r.min) || window.POLARIS.RANKS[0];
  const totalDone = state.quests.filter(q => q.done).length + state.cumDone;
  return (
    <div style={{ paddingBottom: 80 }}>
      <TopBar theme={theme} state={state} />

      <div style={{ margin: '0 18px' }}>
        {/* Identity card */}
        <div style={{
          background: '#fff', border: `2px solid ${theme.ink}`, borderRadius: 12,
          padding: 16, boxShadow: `4px 4px 0 ${theme.ink}`,
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <div style={{
            width: 76, height: 76, borderRadius: 10,
            background: theme.paperDeep, border: `1.5px solid ${theme.ink}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
          }}>
            <window.PolarisAnimal species={state.species} size={90} accessories={state.equipped} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: theme.ink }}>{state.name}</div>
            <div style={{ fontSize: 12, color: theme.muted, marginTop: 2 }}>{state.email}</div>
            <div style={{ marginTop: 6, display: 'inline-flex', alignItems: 'center', gap: 4,
              padding: '3px 8px', background: theme.accent, color: '#fff',
              borderRadius: 999, fontSize: 11, fontWeight: 700 }}>
              ✦ {rank.title}
            </div>
          </div>
        </div>

        {/* Stat tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 12 }}>
          {[
            { label: '누적 미션', value: totalDone, suffix: '회' },
            { label: '누적 별조각', value: state.totalShards, suffix: '⭑' },
            { label: '연속 출석', value: 4, suffix: '일' },
          ].map((s, i) => (
            <div key={i} style={{
              background: '#fff', border: `1.5px solid ${theme.line}`, borderRadius: 10,
              padding: '12px 8px', textAlign: 'center',
            }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: theme.ink, lineHeight: 1 }}>
                {s.value}<span style={{ fontSize: 12, color: theme.muted, fontWeight: 500, marginLeft: 2 }}>{s.suffix}</span>
              </div>
              <div style={{ fontSize: 10, color: theme.muted, marginTop: 4, letterSpacing: 1 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Badges */}
        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: 11, color: theme.muted, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>업적 뱃지</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
            {window.POLARIS.BADGES.map(b => (
              <div key={b.id} style={{
                background: b.got ? '#fff' : theme.paperDeep,
                border: `1.5px solid ${b.got ? theme.ink : theme.line}`,
                borderRadius: 8, padding: 10,
                opacity: b.got ? 1 : 0.7,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: '50%',
                    background: b.got ? theme.star : theme.paperEdge,
                    border: `1.5px solid ${theme.ink}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14, color: b.got ? theme.ink : theme.muted,
                  }}>{b.got ? '✦' : '·'}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: theme.ink }}>{b.title}</div>
                </div>
                <div style={{ fontSize: 11, color: theme.muted, marginTop: 6 }}>{b.desc}</div>
                {b.progress && !b.got && <div style={{ fontSize: 10, color: theme.accent, fontWeight: 600, marginTop: 2 }}>{b.progress}</div>}
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
          <button onClick={() => dispatch({ type: 'LOGOUT' })} style={{
            appearance: 'none', font: 'inherit', cursor: 'pointer', flex: 1,
            padding: '10px', background: 'transparent', color: theme.muted,
            border: `1.2px solid ${theme.line}`, borderRadius: 6, fontSize: 12,
          }}>로그아웃</button>
          <button onClick={() => dispatch({ type: 'RESET' })} style={{
            appearance: 'none', font: 'inherit', cursor: 'pointer', flex: 1,
            padding: '10px', background: 'transparent', color: theme.muted,
            border: `1.2px solid ${theme.line}`, borderRadius: 6, fontSize: 12,
          }}>계정 탈퇴</button>
        </div>
      </div>
    </div>
  );
}

window.POLARIS_SCREENS = {
  PaperBg, TopBar, PolarisNav,
  AuthLogin, AuthAdopt,
  PolarisHome, PolarisQuests, PolarisShop, PolarisProfile,
  SketchButton, QuestRow,
};
