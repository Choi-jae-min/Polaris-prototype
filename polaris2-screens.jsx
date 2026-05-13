// polaris2-screens.jsx — All screens for Polaris MVP prototype.

const { useState, useEffect, useMemo, useRef } = React;
const { CharacterStage, StatusIcon, MissionIcon, Accessory } = window.P2_UI;
const P2 = window.P2;

// ── Layout primitives ─────────────────────────────
function Page({ theme, children, scroll = true, padded = true }) {
  return (
    <div style={{
      width: '100%', height: '100%', background: theme.paper, color: theme.ink,
      overflowY: scroll ? 'auto' : 'hidden', overflowX: 'hidden',
      padding: padded ? '14px 16px 96px' : 0,
      fontFamily: "'Gowun Dodum', 'Gaegu', system-ui, sans-serif",
      position: 'relative',
    }}>{children}</div>
  );
}

function TopBar({ theme, title, left, right }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '6px 2px 14px', gap: 8,
    }}>
      <div style={{ minWidth: 28 }}>{left}</div>
      <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: 0.4 }}>{title}</div>
      <div style={{ minWidth: 28, textAlign: 'right' }}>{right}</div>
    </div>
  );
}

// Star piece pill
function StarPill({ theme, value }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 10px', borderRadius: 999,
      background: theme.paperDeep, border: `1.5px solid ${theme.line}`,
      fontWeight: 700, fontSize: 13,
    }}>
      <svg viewBox="0 0 16 16" width="14" height="14"><path d="M8 1 l2 4 l5 0.6 l-3.6 3.4 l1 5 l-4.4 -2.5 l-4.4 2.5 l1 -5 l-3.6 -3.4 l5 -0.6 z"
        fill={theme.star} stroke={theme.ink} strokeWidth="0.8" strokeLinejoin="round"/></svg>
      {value}
    </div>
  );
}

function Btn({ theme, kind = 'primary', size = 'md', children, onClick, disabled, style }) {
  const styles = {
    primary:   { bg: theme.ink, fg: theme.paper, bd: theme.ink },
    secondary: { bg: theme.paper, fg: theme.ink, bd: theme.ink },
    ghost:     { bg: 'transparent', fg: theme.ink, bd: theme.line },
    soft:      { bg: theme.paperDeep, fg: theme.ink, bd: theme.line },
    accent:    { bg: theme.accent, fg: '#fff', bd: theme.ink },
  }[kind];
  const pad = size === 'sm' ? '6px 12px' : size === 'lg' ? '14px 22px' : '10px 16px';
  const fs = size === 'sm' ? 12 : size === 'lg' ? 15 : 13;
  return (
    <button onClick={onClick} disabled={disabled} style={{
      padding: pad, fontSize: fs, fontWeight: 700,
      background: styles.bg, color: styles.fg,
      border: `1.6px solid ${styles.bd}`, borderRadius: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'inherit',
      ...style,
    }}>{children}</button>
  );
}

function Card({ theme, children, style }) {
  return (
    <div style={{
      background: theme.paperDeep, border: `1.5px solid ${theme.line}`,
      borderRadius: 16, padding: 14, position: 'relative',
      ...style,
    }}>{children}</div>
  );
}

// Bottom navigation
function BottomNav({ theme, screen, go }) {
  const items = [
    { id: 'home',  label: '홈',   icon: 'home' },
    { id: 'mission', label: '미션', icon: 'mission' },
    { id: 'shop',  label: '상점', icon: 'shop' },
    { id: 'ach',   label: '업적', icon: 'ach' },
    { id: 'me',    label: '마이', icon: 'me' },
  ];
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      display: 'flex', justifyContent: 'space-around',
      padding: '8px 10px 10px',
      background: theme.paper, borderTop: `1.5px solid ${theme.line}`,
      zIndex: 10,
    }}>
      {items.map(it => {
        const active = it.id === screen;
        return (
          <button key={it.id} onClick={() => go(it.id)} style={{
            background: 'transparent', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            color: active ? theme.ink : theme.muted, fontWeight: 700, fontSize: 11,
            fontFamily: 'inherit', padding: '4px 8px',
          }}>
            <NavIcon kind={it.icon} color={active ? theme.ink : theme.muted} active={active} />
            <span>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function NavIcon({ kind, color, active }) {
  const s = { stroke: color, strokeWidth: 1.6, fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round' };
  switch (kind) {
    case 'home':    return <svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 12 L12 4 L20 12 L20 20 L14 20 L14 14 L10 14 L10 20 L4 20 Z" {...s} fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.12 : 0}/></svg>;
    case 'mission': return <svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 4 H18 V22 L12 18 L6 22 Z" {...s} /></svg>;
    case 'shop':    return <svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 8 H20 L18 20 H6 Z" {...s} /><path d="M9 8 V6 Q9 4 12 4 Q15 4 15 6 V8" {...s} /></svg>;
    case 'ach':     return <svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 4 H18 V10 Q18 16 12 18 Q6 16 6 10 Z" {...s} /><path d="M10 20 H14" {...s} /></svg>;
    case 'me':      return <svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="9" r="4" {...s} /><path d="M4 22 Q4 14 12 14 Q20 14 20 22" {...s} /></svg>;
  }
  return null;
}

// ── Screen: Login ───────────────────────────────────
function LoginScreen({ theme, onLogin }) {
  return (
    <Page theme={theme} scroll={false}>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: 32 }}>
        <div style={{ position: 'relative', width: 200, height: 200, marginBottom: 16 }}>
          <CharacterStage charId="nova" theme={theme} size={200} float />
          <svg viewBox="0 0 200 200" width="200" height="200" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <g fill={theme.star} opacity="0.8">
              <circle cx="36" cy="38" r="2" />
              <circle cx="160" cy="46" r="1.6" />
              <circle cx="180" cy="120" r="1.8" />
              <circle cx="28" cy="150" r="1.6" />
            </g>
          </svg>
        </div>
        <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.5, fontFamily: "'Gaegu', sans-serif" }}>Polaris</div>
        <div style={{ fontSize: 13, color: theme.inkSoft, marginTop: 6, textAlign: 'center', lineHeight: 1.6 }}>
          당신의 일상이<br/>별이 되는 곳
        </div>
        <div style={{ marginTop: 30, width: '100%', maxWidth: 240, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Btn theme={theme} kind="primary" size="lg" onClick={onLogin}>이메일로 시작하기</Btn>
          <Btn theme={theme} kind="secondary" size="lg" onClick={onLogin}>둘러보기</Btn>
        </div>
        <div style={{ marginTop: 30, fontSize: 11, color: theme.muted, textAlign: 'center', lineHeight: 1.6 }}>
          오늘 한 일 하나가<br/>누군가의 빛이 될 수 있어요.
        </div>
      </div>
    </Page>
  );
}

// ── Screen: Character Selection ────────────────────
function SelectScreen({ theme, onSelect }) {
  const [active, setActive] = useState('nova');
  const chars = P2.CHARS;
  const c = chars.find(x => x.id === active);
  return (
    <Page theme={theme}>
      <TopBar theme={theme} title="별친구 고르기" />
      <div style={{ fontSize: 12, color: theme.inkSoft, marginBottom: 14, lineHeight: 1.6 }}>
        다섯 친구 중 한 명과 시작해요. 다른 친구는 별조각으로 차차 만날 수 있어요.
      </div>

      {/* Character row */}
      <div style={{ display: 'flex', gap: 6, padding: '4px 2px 10px', overflowX: 'auto' }}>
        {chars.map(ch => (
          <button key={ch.id} onClick={() => setActive(ch.id)} style={{
            flex: '0 0 auto', width: 60, height: 70,
            background: active === ch.id ? theme.paperDeep : 'transparent',
            border: `1.5px solid ${active === ch.id ? theme.ink : theme.line}`,
            borderRadius: 14, cursor: 'pointer', padding: 4,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'inherit',
          }}>
            <CharacterStage charId={ch.id} theme={theme} size={42} float={false} />
            <div style={{ fontSize: 10, fontWeight: 700, color: theme.ink, marginTop: 2 }}>{ch.name}</div>
          </button>
        ))}
      </div>

      {/* Active character card */}
      <Card theme={theme} style={{ marginTop: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6 }}>
          <CharacterStage charId={c.id} theme={theme} size={150} float />
        </div>
        <div style={{ textAlign: 'center', fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>{c.name}</div>
        <div style={{ textAlign: 'center', fontSize: 11, color: theme.muted, marginTop: 2 }}>{c.en}</div>
        <div style={{ textAlign: 'center', fontSize: 12, color: theme.inkSoft, marginTop: 8, lineHeight: 1.5 }}>{c.tagline}</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
          {c.keywords.map(k => (
            <span key={k} style={{ fontSize: 11, padding: '3px 9px', borderRadius: 999, background: theme.paper, border: `1px solid ${theme.line}`, color: theme.inkSoft }}>{k}</span>
          ))}
        </div>
        <div style={{ marginTop: 12, padding: 12, background: theme.paper, borderRadius: 12, fontSize: 12, lineHeight: 1.6, color: theme.inkSoft, border: `1px dashed ${theme.line}` }}>
          {c.intro}
        </div>
        <div style={{ marginTop: 10, fontSize: 12, fontStyle: 'italic', color: theme.muted, textAlign: 'center' }}>
          “{c.sample}”
        </div>
      </Card>

      <div style={{ marginTop: 14 }}>
        <Btn theme={theme} kind="primary" size="lg" onClick={() => onSelect(c.id)} style={{ width: '100%' }}>
          {c.name}와 시작하기
        </Btn>
      </div>
    </Page>
  );
}

// ── Screen: Name Setting ───────────────────────────
function NameScreen({ theme, charId, onDone }) {
  const c = P2.CHARS.find(x => x.id === charId);
  const [name, setName] = useState(c.name);
  const valid = name.trim().length > 0 && name.length <= 10;
  return (
    <Page theme={theme}>
      <TopBar theme={theme} title="이름 짓기" />
      <div style={{ display: 'flex', justifyContent: 'center', margin: '10px 0 12px' }}>
        <CharacterStage charId={charId} theme={theme} size={170} float />
      </div>
      <div style={{ fontSize: 13, color: theme.inkSoft, textAlign: 'center', lineHeight: 1.6, marginBottom: 18 }}>
        이 친구를 어떻게 부를까요?<br/>
        <span style={{ fontSize: 11, color: theme.muted }}>※ 언제든 바꿀 수 있어요</span>
      </div>
      <Card theme={theme}>
        <div style={{ fontSize: 11, color: theme.muted, marginBottom: 6 }}>이름 (최대 10자)</div>
        <input
          value={name} onChange={e => setName(e.target.value.slice(0, 10))}
          placeholder="별친구 이름"
          style={{
            width: '100%', padding: '10px 12px', fontSize: 16,
            background: theme.paper, color: theme.ink,
            border: `1.5px solid ${theme.line}`, borderRadius: 10, fontFamily: 'inherit',
          }} />
        <div style={{ textAlign: 'right', fontSize: 11, color: theme.muted, marginTop: 4 }}>{name.length} / 10</div>
      </Card>
      <div style={{ marginTop: 14 }}>
        <Btn theme={theme} kind="primary" size="lg" disabled={!valid}
          onClick={() => onDone(name.trim())} style={{ width: '100%' }}>
          이 이름으로 시작
        </Btn>
      </div>
    </Page>
  );
}

// ── Status row ────────────────────────────────────
function StatusRow({ theme, statuses }) {
  const items = [
    { k: 'hunger', label: '허기' },
    { k: 'sleep',  label: '졸림' },
    { k: 'dirty',  label: '꼬질' },
    { k: 'bored',  label: '심심' },
    { k: 'love',   label: '애정' },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
      {items.map(it => {
        const v = statuses[it.k];
        const level = P2.statusLabel(v);
        return (
          <div key={it.k} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            padding: '8px 4px', background: theme.paper, border: `1px solid ${theme.line}`, borderRadius: 12,
          }}>
            <StatusIcon kind={it.k === 'love' ? 'love' : it.k} theme={theme} level={level} />
            <div style={{ fontSize: 10, color: theme.inkSoft, fontWeight: 700 }}>{it.label}</div>
            <div style={{ width: '100%', height: 4, background: theme.line, borderRadius: 2, overflow: 'hidden' }}>
              <div style={{ width: `${v}%`, height: '100%', background: level === 'bad' ? theme.accent : level === 'normal' ? theme.star : theme.success }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Screen: Home ──────────────────────────────────
function HomeScreen({ theme, state, go, onPetCharacter, currentMission }) {
  const c = P2.CHARS.find(x => x.id === state.charId);
  const greet = P2.REACT.greet[state.charId];
  return (
    <Page theme={theme}>
      <TopBar
        theme={theme}
        left={<button onClick={() => go('notif')} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: theme.ink, padding: 4, position: 'relative' }}>
          <svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 18 V11 Q6 6 12 6 Q18 6 18 11 V18 L20 20 H4 Z" fill="none" stroke={theme.ink} strokeWidth="1.6" strokeLinejoin="round"/><circle cx="12" cy="22" r="1.5" fill={theme.ink}/></svg>
          {state.unread > 0 && <span style={{ position: 'absolute', top: 2, right: 2, width: 7, height: 7, borderRadius: '50%', background: theme.accent, border: `1px solid ${theme.paper}` }}/>}
        </button>}
        title={state.charName || c.name}
        right={<StarPill theme={theme} value={state.stars} />}
      />

      {/* Character scene */}
      <Card theme={theme} style={{ padding: 16, textAlign: 'center' }}>
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', margin: '8px 0 4px' }}>
          <button onClick={onPetCharacter} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}>
            <CharacterStage
              charId={state.charId}
              theme={theme}
              size={170}
              bg={state.equipped.bg}
              acc={state.equipped.acc}
              float
            />
          </button>
        </div>
        <div style={{ fontSize: 13, color: theme.inkSoft, fontStyle: 'italic', marginTop: 6 }}>
          “{greet}”
        </div>
        <div style={{ fontSize: 11, color: theme.muted, marginTop: 4 }}>↑ 토닥토닥 해주세요</div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 10, fontSize: 11, color: theme.inkSoft }}>
          <span style={{ fontWeight: 700 }}>Lv.{state.level}</span>
          <div style={{ width: 110, height: 6, background: theme.line, borderRadius: 3, overflow: 'hidden' }}>
            <div style={{ width: `${(state.exp % 50) * 2}%`, height: '100%', background: theme.success }}/>
          </div>
          <span>{state.exp % 50}/50</span>
        </div>
      </Card>

      {/* Status row */}
      <div style={{ marginTop: 14 }}>
        <div style={{ fontSize: 11, color: theme.muted, marginBottom: 6, padding: '0 2px' }}>오늘의 상태</div>
        <StatusRow theme={theme} statuses={state.statuses} />
      </div>

      {/* Today mission card */}
      <div style={{ marginTop: 16 }}>
        <div style={{ fontSize: 11, color: theme.muted, marginBottom: 6, padding: '0 2px' }}>오늘의 미션</div>
        <MissionCard theme={theme} mission={currentMission} charId={state.charId} onAction={(act) => go('mission', act)} />
      </div>

      {/* Bottom quick row */}
      <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        <QuickTile theme={theme} label="상점" sub={`${P2.ITEMS.length}종`} onClick={() => go('shop')} kind="shop" />
        <QuickTile theme={theme} label="업적" sub={`${state.unclaimed}개 대기`} onClick={() => go('ach')} kind="ach" />
        <QuickTile theme={theme} label="출석"  sub={`${state.streak}일째`} onClick={() => go('attend')} kind="calendar" />
      </div>
    </Page>
  );
}

function QuickTile({ theme, label, sub, onClick, kind }) {
  return (
    <button onClick={onClick} style={{
      padding: '12px 10px', background: theme.paperDeep,
      border: `1.5px solid ${theme.line}`, borderRadius: 14, cursor: 'pointer',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
      fontFamily: 'inherit', color: theme.ink,
    }}>
      <NavIcon kind={kind === 'calendar' ? 'ach' : kind} color={theme.ink} />
      <div style={{ fontSize: 12, fontWeight: 700 }}>{label}</div>
      <div style={{ fontSize: 10, color: theme.muted }}>{sub}</div>
    </button>
  );
}

// ── Mission Card (home/mission tab) ──────────────
function MissionCard({ theme, mission, charId, onAction }) {
  if (!mission) {
    return (
      <Card theme={theme} style={{ textAlign: 'center', padding: 20 }}>
        <div style={{ fontSize: 13, color: theme.inkSoft }}>오늘 받은 미션을 다 끝냈어요</div>
        <div style={{ fontSize: 11, color: theme.muted, marginTop: 4 }}>내일 다시 만나요</div>
      </Card>
    );
  }
  const phrase = P2.PHRASES[mission.id]?.[charId] || mission.title;
  return (
    <Card theme={theme}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <div style={{
          width: 52, height: 52, borderRadius: 14, background: theme.starSoft,
          border: `1.5px solid ${theme.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto',
        }}>
          <MissionIcon kind={mission.icon} theme={theme} size={32} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 11, color: theme.muted }}>AI가 골랐어요 · {mission.mins}분 · ★{mission.diff}</div>
          <div style={{ fontSize: 17, fontWeight: 700, marginTop: 2, letterSpacing: -0.3 }}>{mission.title}</div>
          <div style={{ marginTop: 8, padding: '8px 10px', background: theme.paper, border: `1px dashed ${theme.line}`, borderRadius: 10, fontSize: 12, color: theme.inkSoft, lineHeight: 1.5, position: 'relative' }}>
            <div style={{ position: 'absolute', left: 12, top: -6, width: 8, height: 8, transform: 'rotate(45deg)', background: theme.paper, borderTop: `1px dashed ${theme.line}`, borderLeft: `1px dashed ${theme.line}` }}/>
            <span style={{ fontWeight: 700, marginRight: 4 }}>{P2.CHARS.find(c => c.id === charId).name}:</span>“{phrase}”
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, fontSize: 12, color: theme.inkSoft }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ display: 'inline-flex', gap: 3, alignItems: 'center' }}>
            <svg viewBox="0 0 16 16" width="12" height="12"><path d="M8 1 l2 4 l5 0.6 l-3.6 3.4 l1 5 l-4.4 -2.5 l-4.4 2.5 l1 -5 l-3.6 -3.4 l5 -0.6 z" fill={theme.star} stroke={theme.ink} strokeWidth="0.6"/></svg>
            +{mission.reward}
          </span>
          <span>EXP +{mission.exp}</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <Btn theme={theme} kind="soft" onClick={() => onAction('reject')} style={{ flex: 1 }}>다른 미션 보기</Btn>
        <Btn theme={theme} kind="primary" onClick={() => onAction('complete')} style={{ flex: 1.5 }}>해냈어요</Btn>
      </div>
    </Card>
  );
}

// ── Screen: Mission Detail Tab — list of today's missions ──
function MissionScreen({ theme, state, current, todaysOffers, go, onCompleteMission, onRejectMission, onPickNext }) {
  return (
    <Page theme={theme}>
      <TopBar theme={theme} title="미션" right={<StarPill theme={theme} value={state.stars} />} />
      <div style={{ fontSize: 11, color: theme.muted, marginBottom: 8 }}>현재 미션</div>
      <MissionCard theme={theme} mission={current} charId={state.charId} onAction={(act) => {
        if (act === 'complete') onCompleteMission();
        if (act === 'reject')   onRejectMission();
      }} />

      <div style={{ marginTop: 16, fontSize: 11, color: theme.muted, marginBottom: 6 }}>오늘 받은 미션 ({todaysOffers.length})</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {todaysOffers.map(o => (
          <Card key={o.key} theme={theme} style={{ padding: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: theme.paper, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${theme.line}` }}>
                <MissionIcon kind={o.icon} theme={theme} size={20} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{o.title}</div>
                <div style={{ fontSize: 10, color: theme.muted }}>{statusLabel(o.status)} · ★{o.diff} · +{o.reward}</div>
              </div>
              <div style={{ fontSize: 11, color: theme.muted }}>{o.status === 'COMPLETED' ? '✓' : o.status === 'REJECTED' ? '✕' : '—'}</div>
            </div>
          </Card>
        ))}
        {todaysOffers.length === 0 && (
          <Card theme={theme} style={{ padding: 16, textAlign: 'center', color: theme.muted, fontSize: 12 }}>
            아직 기록이 없어요
          </Card>
        )}
      </div>
    </Page>
  );
}
function statusLabel(s) { return s === 'OFFERED' ? '진행 중' : s === 'COMPLETED' ? '완료' : s === 'REJECTED' ? '거절' : '대기'; }

// ── Modal: Mission Complete result ───────────────
function CompleteModal({ theme, mission, charId, onClose }) {
  const c = P2.CHARS.find(x => x.id === charId);
  const reaction = P2.REACT.complete[charId];
  return (
    <Overlay onClose={onClose}>
      <div style={{
        background: theme.paper, color: theme.ink,
        border: `1.5px solid ${theme.ink}`, borderRadius: 18,
        width: '86%', maxWidth: 320, padding: 18, position: 'relative',
        boxShadow: `4px 6px 0 ${theme.line}`,
      }}>
        <ShardRain theme={theme} />
        <div style={{ textAlign: 'center', fontSize: 11, color: theme.muted }}>미션 완료</div>
        <div style={{ textAlign: 'center', fontSize: 18, fontWeight: 700, marginTop: 2 }}>{mission.title}</div>
        <div style={{ display: 'flex', justifyContent: 'center', margin: '10px 0 6px' }}>
          <CharacterStage charId={charId} theme={theme} size={110} float />
        </div>
        <div style={{ fontSize: 13, fontStyle: 'italic', color: theme.inkSoft, textAlign: 'center' }}>
          “{reaction}”
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 14 }}>
          <div style={{ background: theme.starSoft, padding: '8px 14px', borderRadius: 12, border: `1px solid ${theme.line}`, fontSize: 13, fontWeight: 700 }}>
            ✦ +{mission.reward} 별조각
          </div>
          <div style={{ background: theme.successSoft, padding: '8px 14px', borderRadius: 12, border: `1px solid ${theme.line}`, fontSize: 13, fontWeight: 700 }}>
            EXP +{mission.exp}
          </div>
        </div>
        <div style={{ marginTop: 14, fontSize: 11, color: theme.muted, textAlign: 'center' }}>
          업적 진행도가 갱신됐어요
        </div>
        <div style={{ marginTop: 14 }}>
          <Btn theme={theme} kind="primary" size="lg" onClick={onClose} style={{ width: '100%' }}>확인</Btn>
        </div>
      </div>
    </Overlay>
  );
}

function ShardRain({ theme }) {
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '100%', pointerEvents: 'none', overflow: 'hidden', borderRadius: 18 }}>
      {Array.from({ length: 12 }).map((_, i) => (
        <svg key={i} viewBox="0 0 12 12" width="14" height="14" style={{
          position: 'absolute',
          left: `${(i * 9 + 5) % 95}%`,
          top: '-10%',
          animation: `p2-fall ${1.6 + (i % 5) * 0.18}s ease-in ${i * 0.07}s 1 forwards`,
        }}>
          <path d="M6 0 l1.5 3.5 l4.5 0.5 l-3.4 3 l1 4.5 l-3.6 -2.2 l-3.6 2.2 l1 -4.5 l-3.4 -3 l4.5 -0.5 z"
            fill={theme.star} stroke={theme.ink} strokeWidth="0.4" />
        </svg>
      ))}
    </div>
  );
}

// ── Modal: Mission Reject ────────────────────────
function RejectModal({ theme, mission, charId, onConfirm, onClose }) {
  const [reason, setReason] = useState(null);
  return (
    <Overlay onClose={onClose}>
      <div style={{
        background: theme.paper, border: `1.5px solid ${theme.ink}`, borderRadius: 18,
        width: '86%', maxWidth: 320, padding: 18, color: theme.ink,
        boxShadow: `4px 6px 0 ${theme.line}`,
      }}>
        <div style={{ textAlign: 'center', fontSize: 11, color: theme.muted }}>다른 미션 보기</div>
        <div style={{ textAlign: 'center', fontSize: 16, fontWeight: 700, marginTop: 2 }}>왜 패스할까요?</div>
        <div style={{ textAlign: 'center', fontSize: 11, color: theme.muted, marginTop: 4 }}>거절은 실패가 아니에요 — 다음 미션을 더 잘 고르려고요</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 12 }}>
          {P2.REJECT_REASONS.map(r => (
            <button key={r} onClick={() => setReason(r)} style={{
              padding: '10px 12px', fontSize: 13, textAlign: 'left',
              background: reason === r ? theme.ink : theme.paperDeep,
              color: reason === r ? theme.paper : theme.ink,
              border: `1.5px solid ${reason === r ? theme.ink : theme.line}`,
              borderRadius: 12, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600,
            }}>{r}</button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <Btn theme={theme} kind="ghost" onClick={onClose} style={{ flex: 1 }}>돌아가기</Btn>
          <Btn theme={theme} kind="primary" disabled={!reason} onClick={() => onConfirm(reason)} style={{ flex: 1.4 }}>다른 미션 받기</Btn>
        </div>
      </div>
    </Overlay>
  );
}

function Overlay({ children, onClose }) {
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
      animation: 'p2-fade 0.18s ease-out',
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{ animation: 'p2-pop 0.22s ease-out' }}>{children}</div>
    </div>
  );
}

window.P2_SCREENS_A = { Page, TopBar, StarPill, Btn, Card, BottomNav, LoginScreen, SelectScreen, NameScreen, HomeScreen, MissionScreen, CompleteModal, RejectModal, Overlay, MissionCard, StatusRow };
