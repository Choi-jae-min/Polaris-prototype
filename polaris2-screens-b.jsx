// polaris2-screens-b.jsx — Shop, inventory, char detail, achievements, notif, attend.

const { useState: useStateB } = React;
const { CharacterStage: CSB, MissionIcon: MIB } = window.P2_UI;
const { Page: PageB, TopBar: TopBarB, StarPill: StarPillB, Btn: BtnB, Card: CardB, Overlay: OverlayB } = window.P2_SCREENS_A;
const P2B = window.P2;

// Item icon — same dispatch as MissionIcon but tuned for shop
function ItemIcon({ item, theme, size = 36 }) {
  const s = { stroke: theme.ink, strokeWidth: 1.5, fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round' };
  let inner = null;
  switch (item.id) {
    case 'i_ribbon':  inner = <path d="M4 12 L14 22 L24 12 L20 6 L14 12 L8 6 Z" fill={theme.accent} {...s} />; break;
    case 'i_crown':   inner = <path d="M4 18 L7 6 L12 14 L14 4 L16 14 L21 6 L24 18 Z" fill={theme.star} {...s} />; break;
    case 'i_scarf':   inner = <path d="M4 8 Q14 14 24 8 L22 20 Q14 24 6 20 Z" fill={theme.secondary} {...s} />; break;
    case 'i_skin_night': inner = <g><circle cx="14" cy="14" r="9" fill={theme.secondary} {...s} /><circle cx="11" cy="11" r="1" fill={theme.star}/><circle cx="17" cy="14" r="1" fill={theme.star}/></g>; break;
    case 'i_skin_dawn':  inner = <g><circle cx="14" cy="14" r="9" fill={theme.accentSoft} {...s} /></g>; break;
    case 'i_bg_window':  inner = <g><rect x="4" y="4" width="20" height="18" rx="2" fill={theme.secondarySoft} {...s} /><line x1="14" y1="4" x2="14" y2="22" {...s}/><line x1="4" y1="13" x2="24" y2="13" {...s}/></g>; break;
    case 'i_bg_field':   inner = <g><rect x="4" y="4" width="20" height="18" rx="2" fill={theme.paper} {...s} /><path d="M4 18 Q14 12 24 18 L24 22 L4 22 Z" fill={theme.successSoft}/></g>; break;
    case 'i_bg_night':   inner = <g><rect x="4" y="4" width="20" height="18" rx="2" fill={theme.secondarySoft} {...s} /><circle cx="9" cy="9" r="1" fill={theme.star}/><circle cx="18" cy="11" r="1" fill={theme.star}/></g>; break;
    case 'i_food':       inner = <g><circle cx="14" cy="16" r="7" fill={theme.accentSoft} {...s} /><circle cx="11" cy="14" r="1" fill={theme.star}/><circle cx="16" cy="17" r="1" fill={theme.star}/></g>; break;
    case 'i_soap':       inner = <g><rect x="6" y="10" width="16" height="10" rx="3" fill={theme.secondarySoft} {...s} /><circle cx="20" cy="6" r="2" fill="#fff" {...s}/></g>; break;
    case 'i_toy':        inner = <g><circle cx="14" cy="14" r="8" fill={theme.successSoft} {...s} /><path d="M9 14 Q14 9 19 14 Q14 19 9 14" {...s}/></g>; break;
    case 'i_rest':       inner = <g><path d="M6 16 Q4 8 14 8 Q24 8 22 18 Q14 24 6 16 Z" fill={theme.starSoft} {...s} /><text x="9" y="18" fontSize="8" fill={theme.ink}>zz</text></g>; break;
    default: inner = <rect x="5" y="5" width="18" height="18" rx="4" fill={theme.paperDeep} {...s} />;
  }
  return <svg viewBox="0 0 28 28" width={size} height={size}>{inner}</svg>;
}

// ── Screen: Shop ─────────────────────────────────
function ShopScreen({ theme, state, onPurchase }) {
  const [tab, setTab] = useStateB('ALL');
  const items = tab === 'ALL' ? P2B.ITEMS : P2B.ITEMS.filter(i => i.cat === tab);
  return (
    <PageB theme={theme}>
      <TopBarB theme={theme} title="상점" right={<StarPillB theme={theme} value={state.stars} />} />
      {/* tabs */}
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', padding: '4px 2px 12px' }}>
        {P2B.SHOP_TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: '0 0 auto', padding: '6px 12px',
            background: tab === t.id ? theme.ink : 'transparent',
            color: tab === t.id ? theme.paper : theme.ink,
            border: `1.4px solid ${tab === t.id ? theme.ink : theme.line}`,
            borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit',
            fontSize: 12, fontWeight: 700,
          }}>{t.label}</button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {items.map(it => {
          const owned = state.inv[it.id] > 0;
          const reusable = !it.consume;
          const ownedTag = owned && reusable;
          return (
            <CardB key={it.id} theme={theme} style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'center', height: 60, alignItems: 'center', background: theme.paper, borderRadius: 10, border: `1px dashed ${theme.line}` }}>
                <ItemIcon item={it} theme={theme} size={42} />
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.2 }}>{it.name}</div>
              <div style={{ fontSize: 10, color: theme.muted }}>{it.consume ? '소모성' : '장착형'}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: theme.ink, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  ✦ {it.price}
                </span>
                <button onClick={() => !ownedTag && onPurchase(it)} disabled={ownedTag || state.stars < it.price}
                  style={{
                    padding: '5px 10px', fontSize: 11, fontWeight: 700,
                    background: ownedTag ? theme.successSoft : state.stars < it.price ? theme.paper : theme.ink,
                    color: ownedTag ? theme.success : state.stars < it.price ? theme.muted : theme.paper,
                    border: `1.2px solid ${ownedTag ? theme.success : theme.ink}`,
                    borderRadius: 8, cursor: ownedTag || state.stars < it.price ? 'default' : 'pointer',
                    fontFamily: 'inherit',
                  }}>
                  {ownedTag ? '보유 중' : it.consume && state.inv[it.id] > 0 ? `×${state.inv[it.id]} +1` : '구매'}
                </button>
              </div>
            </CardB>
          );
        })}
      </div>
    </PageB>
  );
}

// ── Screen: Achievements ─────────────────────────
function AchScreen({ theme, state, onClaim }) {
  const [tab, setTab] = useStateB('all');
  const list = tab === 'all' ? P2B.ACHIEVES : P2B.ACHIEVES.filter(a => a.type === tab);
  const ach = state.ach;
  return (
    <PageB theme={theme}>
      <TopBarB theme={theme} title="업적" right={<StarPillB theme={theme} value={state.stars} />} />
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', padding: '4px 2px 12px' }}>
        {P2B.ACH_TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: '0 0 auto', padding: '6px 12px',
            background: tab === t.id ? theme.ink : 'transparent',
            color: tab === t.id ? theme.paper : theme.ink,
            border: `1.4px solid ${tab === t.id ? theme.ink : theme.line}`,
            borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit',
            fontSize: 12, fontWeight: 700,
          }}>{t.label}</button>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {list.map(a => {
          const cur = ach[a.id] || a;
          const pct = Math.min(100, (cur.progress / a.goal) * 100);
          return (
            <CardB key={a.id} theme={theme} style={{ padding: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{a.name}</div>
                  <div style={{ fontSize: 11, color: theme.muted, marginTop: 1 }}>{a.desc}</div>
                </div>
                <div style={{ fontSize: 11, fontWeight: 700, color: theme.ink, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  ✦ {a.reward}
                </div>
              </div>
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ flex: 1, height: 6, background: theme.line, borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ width: `${pct}%`, height: '100%', background: cur.done ? theme.success : theme.star }}/>
                </div>
                <div style={{ fontSize: 10, color: theme.muted, fontWeight: 700 }}>
                  {cur.progress} / {a.goal}
                </div>
              </div>
              {cur.done && !cur.claimed && (
                <div style={{ marginTop: 8 }}>
                  <BtnB theme={theme} kind="primary" size="sm" onClick={() => onClaim(a.id)} style={{ width: '100%' }}>
                    별조각 {a.reward}개 받기
                  </BtnB>
                </div>
              )}
              {cur.claimed && (
                <div style={{ marginTop: 8, fontSize: 11, color: theme.success, textAlign: 'center', fontWeight: 700 }}>
                  ✓ 보상 수령 완료
                </div>
              )}
            </CardB>
          );
        })}
      </div>
    </PageB>
  );
}

// ── Screen: Me / Character Detail (with care actions + inventory) ──
function MeScreen({ theme, state, onCare, onEquip, onUnequip, onUseConsumable, onRename, go }) {
  const [tab, setTab] = useStateB('care'); // care | items
  const [edit, setEdit] = useStateB(false);
  const [name, setName] = useStateB(state.charName);
  const c = P2B.CHARS.find(x => x.id === state.charId);

  return (
    <PageB theme={theme}>
      <TopBarB theme={theme} title="마이" right={<StarPillB theme={theme} value={state.stars} />} />

      <CardB theme={theme} style={{ textAlign: 'center', padding: 16 }}>
        <div style={{ fontSize: 11, color: theme.muted }}>나의 별친구</div>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.4, marginTop: 2, cursor: 'pointer' }}
          onClick={() => setEdit(true)}>
          {state.charName} <span style={{ fontSize: 12, color: theme.muted }}>· {c.name}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', margin: '6px 0' }}>
          <CSB charId={state.charId} theme={theme} size={150} bg={state.equipped.bg} acc={state.equipped.acc} float />
        </div>
        <div style={{ fontSize: 12, color: theme.inkSoft, fontStyle: 'italic' }}>“{c.sample}”</div>
        <div style={{ marginTop: 10, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 700 }}>Lv.{state.level}</span>
          <div style={{ width: 130, height: 6, background: theme.line, borderRadius: 3, overflow: 'hidden' }}>
            <div style={{ width: `${(state.exp % 50) * 2}%`, height: '100%', background: theme.success }}/>
          </div>
          <span style={{ fontSize: 11, color: theme.muted }}>{state.exp}/{state.level * 50}</span>
        </div>

        {/* status */}
        <div style={{ marginTop: 12 }}>
          <window.P2_SCREENS_A.StatusRow theme={theme} statuses={state.statuses} />
        </div>
      </CardB>

      {edit && (
        <OverlayB onClose={() => setEdit(false)}>
          <div style={{ background: theme.paper, border: `1.5px solid ${theme.ink}`, borderRadius: 16, padding: 16, width: 260 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>이름 바꾸기</div>
            <input value={name} onChange={e => setName(e.target.value.slice(0, 10))} style={{
              width: '100%', padding: '10px 12px', fontSize: 14,
              background: theme.paperDeep, border: `1.5px solid ${theme.line}`, borderRadius: 10,
              color: theme.ink, fontFamily: 'inherit',
            }}/>
            <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
              <BtnB theme={theme} kind="ghost" onClick={() => setEdit(false)} style={{ flex: 1 }}>취소</BtnB>
              <BtnB theme={theme} kind="primary" onClick={() => { onRename(name); setEdit(false); }} style={{ flex: 1 }}>저장</BtnB>
            </div>
          </div>
        </OverlayB>
      )}

      {/* sub-tabs */}
      <div style={{ display: 'flex', gap: 6, margin: '14px 0 10px', padding: 4, background: theme.paperDeep, borderRadius: 12, border: `1px solid ${theme.line}` }}>
        {[{id:'care',l:'돌봄'}, {id:'items',l:'인벤토리'}, {id:'codex',l:'캐릭터 도감'}].map(s => (
          <button key={s.id} onClick={() => setTab(s.id)} style={{
            flex: 1, padding: '8px 10px', fontSize: 12, fontWeight: 700,
            background: tab === s.id ? theme.paper : 'transparent',
            color: tab === s.id ? theme.ink : theme.muted,
            border: tab === s.id ? `1.2px solid ${theme.line}` : '1.2px solid transparent',
            borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit',
          }}>{s.l}</button>
        ))}
      </div>

      {tab === 'care' && <CareTab theme={theme} state={state} onCare={onCare} onUseConsumable={onUseConsumable} />}
      {tab === 'items' && <InventoryTab theme={theme} state={state} onEquip={onEquip} onUnequip={onUnequip} onUseConsumable={onUseConsumable} />}
      {tab === 'codex' && <CodexTab theme={theme} state={state} />}
    </PageB>
  );
}

// Care actions
function CareTab({ theme, state, onCare, onUseConsumable }) {
  const actions = [
    { id: 'feed',   label: '밥 주기',     icon: '🍙', sub: '허기 회복',  cost: '✦5 또는 별사탕밥', stat: 'hunger', item: 'i_food', costStar: 5 },
    { id: 'sleep',  label: '재우기',      icon: '😴', sub: '졸림 회복',  cost: '무료 · 1h CD',     stat: 'sleep',  costStar: 0 },
    { id: 'wash',   label: '씻기기',      icon: '🛁', sub: '꼬질 회복',  cost: '구름비누 1개',     stat: 'dirty',  item: 'i_soap', costStar: 5 },
    { id: 'play',   label: '놀아주기',    icon: '🎈', sub: '심심 회복',  cost: '✦2 또는 작은 공',  stat: 'bored',  item: 'i_toy',  costStar: 2 },
    { id: 'pet',    label: '쓰다듬기',    icon: '🤲', sub: '애정 +',     cost: '무료 · 3회/일',    stat: 'love',   costStar: 0 },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {actions.map(a => (
        <CardB key={a.id} theme={theme} style={{ padding: 12 }}>
          <div style={{ fontSize: 22, marginBottom: 4 }}>{a.icon}</div>
          <div style={{ fontSize: 13, fontWeight: 700 }}>{a.label}</div>
          <div style={{ fontSize: 11, color: theme.muted, marginTop: 1 }}>{a.sub}</div>
          <div style={{ fontSize: 10, color: theme.inkSoft, marginTop: 6 }}>{a.cost}</div>
          <div style={{ marginTop: 8 }}>
            <BtnB theme={theme} kind="primary" size="sm" onClick={() => onCare(a)} style={{ width: '100%' }}>
              하기
            </BtnB>
          </div>
        </CardB>
      ))}
    </div>
  );
}

function InventoryTab({ theme, state, onEquip, onUnequip, onUseConsumable }) {
  const owned = P2B.ITEMS.filter(i => (state.inv[i.id] || 0) > 0);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* equipped row */}
      <CardB theme={theme} style={{ padding: 12 }}>
        <div style={{ fontSize: 11, color: theme.muted, marginBottom: 6 }}>장착 중</div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['skin','acc','bg'].map(slot => {
            const id = state.equipped[slot];
            const item = id ? P2B.ITEMS.find(i => i.id === id) : null;
            return (
              <div key={slot} style={{ flex: 1, padding: 10, background: theme.paper, border: `1px dashed ${theme.line}`, borderRadius: 10, textAlign: 'center' }}>
                <div style={{ fontSize: 10, color: theme.muted, marginBottom: 4 }}>{slot === 'skin' ? '스킨' : slot === 'acc' ? '장식' : '배경'}</div>
                {item ? (
                  <div onClick={() => onUnequip(slot)} style={{ cursor: 'pointer' }}>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                      <ItemIcon item={item} theme={theme} size={28} />
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 700, marginTop: 4 }}>{item.name}</div>
                    <div style={{ fontSize: 9, color: theme.muted, marginTop: 2 }}>탭하여 해제</div>
                  </div>
                ) : (
                  <div style={{ fontSize: 11, color: theme.muted, padding: '14px 0' }}>비어 있음</div>
                )}
              </div>
            );
          })}
        </div>
      </CardB>

      <div style={{ fontSize: 11, color: theme.muted, padding: '0 2px' }}>보유 아이템 ({owned.length})</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {owned.map(it => {
          const equipped = state.equipped[it.slot] === it.id;
          return (
            <CardB key={it.id} theme={theme} style={{ padding: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'center', height: 50, alignItems: 'center', background: theme.paper, borderRadius: 8, border: `1px dashed ${theme.line}` }}>
                <ItemIcon item={it} theme={theme} size={32} />
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, marginTop: 6 }}>{it.name}</div>
              <div style={{ fontSize: 10, color: theme.muted }}>
                {it.consume ? `${state.inv[it.id]}개 보유` : equipped ? '장착 중' : '미장착'}
              </div>
              <div style={{ marginTop: 6 }}>
                {it.consume ? (
                  <BtnB theme={theme} kind="soft" size="sm" onClick={() => onUseConsumable(it)} style={{ width: '100%' }}>사용</BtnB>
                ) : equipped ? (
                  <BtnB theme={theme} kind="ghost" size="sm" onClick={() => onUnequip(it.slot)} style={{ width: '100%' }}>해제</BtnB>
                ) : (
                  <BtnB theme={theme} kind="primary" size="sm" onClick={() => onEquip(it)} style={{ width: '100%' }}>장착</BtnB>
                )}
              </div>
            </CardB>
          );
        })}
        {owned.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: 20, color: theme.muted, fontSize: 12 }}>
            아직 보유한 아이템이 없어요
          </div>
        )}
      </div>
    </div>
  );
}

function CodexTab({ theme, state }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {P2B.CHARS.map(c => {
        const owned = c.id === state.charId;
        return (
          <CardB key={c.id} theme={theme} style={{ padding: 12, textAlign: 'center', opacity: owned ? 1 : 0.7 }}>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{ filter: owned ? 'none' : 'grayscale(0.9)' }}>
                <CSB charId={c.id} theme={theme} size={70} float={false} />
              </div>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, marginTop: 4 }}>{c.name}</div>
            <div style={{ fontSize: 10, color: theme.muted, marginTop: 2, lineHeight: 1.4 }}>{c.tagline}</div>
            <div style={{ marginTop: 8, fontSize: 11, color: owned ? theme.success : theme.muted, fontWeight: 700 }}>
              {owned ? '✓ 보유 중' : '✦ 별조각으로 만나기'}
            </div>
          </CardB>
        );
      })}
    </div>
  );
}

// ── Screen: Notifications ────────────────────────
function NotifScreen({ theme, state, onRead, go }) {
  return (
    <PageB theme={theme}>
      <TopBarB theme={theme}
        left={<button onClick={() => go('home')} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: theme.ink }}>
          <svg viewBox="0 0 24 24" width="20" height="20"><path d="M15 6 L9 12 L15 18" fill="none" stroke={theme.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>}
        title="알림"
        right={<StarPillB theme={theme} value={state.stars} />}
      />
      <div style={{ fontSize: 11, color: theme.muted, marginBottom: 8 }}>오늘 {P2B.CHARS.find(c => c.id === state.charId).name}가 들려준 말</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {state.notifs.map(n => (
          <button key={n.id} onClick={() => onRead(n.id)} style={{
            textAlign: 'left', background: n.read ? theme.paperDeep : theme.paperDeep,
            border: `1.5px solid ${n.read ? theme.line : theme.accent}`,
            borderRadius: 14, padding: 12, fontFamily: 'inherit', cursor: 'pointer', color: theme.ink,
            position: 'relative',
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <CSB charId={state.charId} theme={theme} size={36} float={false} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{n.title}</div>
                  <div style={{ fontSize: 10, color: theme.muted }}>{n.when}</div>
                </div>
                <div style={{ fontSize: 12, color: theme.inkSoft, marginTop: 4, lineHeight: 1.5 }}>{n.body}</div>
              </div>
              {!n.read && <span style={{ width: 7, height: 7, borderRadius: '50%', background: theme.accent, flex: '0 0 auto', marginTop: 6 }}/>}
            </div>
          </button>
        ))}
      </div>
    </PageB>
  );
}

// ── Screen: Attendance Calendar ───────────────────
function AttendScreen({ theme, state, go, onCheckIn }) {
  const today = state.today;
  const checked = state.checkedToday;
  // Render mini calendar — current week + previous week, 14 cells
  const cells = [];
  for (let i = 13; i >= 0; i--) {
    const d = today - i;
    cells.push({ d, marked: state.attend[d], today: d === today });
  }
  return (
    <PageB theme={theme}>
      <TopBarB theme={theme}
        left={<button onClick={() => go('home')} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: theme.ink }}>
          <svg viewBox="0 0 24 24" width="20" height="20"><path d="M15 6 L9 12 L15 18" fill="none" stroke={theme.ink} strokeWidth="2" strokeLinecap="round"/></svg>
        </button>}
        title="출석"
        right={<StarPillB theme={theme} value={state.stars} />}
      />
      <CardB theme={theme} style={{ textAlign: 'center', padding: 16 }}>
        <div style={{ fontSize: 11, color: theme.muted }}>연속 출석</div>
        <div style={{ fontSize: 28, fontWeight: 700, marginTop: 2, letterSpacing: -0.5 }}>{state.streak}일째</div>
        <div style={{ fontSize: 11, color: theme.muted, marginTop: 2 }}>
          {checked ? '오늘 별을 찍었어요' : '오늘 별을 아직 못 찍었어요'}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 5, marginTop: 14, marginBottom: 4 }}>
          {['일','월','화','수','목','금','토'].map(d => (
            <div key={d} style={{ fontSize: 10, color: theme.muted }}>{d}</div>
          ))}
          {cells.map((c, i) => (
            <div key={i} style={{
              height: 32, borderRadius: 8, border: `1px solid ${c.today ? theme.ink : theme.line}`,
              background: c.marked ? theme.starSoft : theme.paper,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 700,
              color: c.marked ? theme.ink : theme.muted,
            }}>
              {c.marked ? '★' : ''}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12 }}>
          <BtnB theme={theme} kind="primary" size="lg" disabled={checked} onClick={onCheckIn} style={{ width: '100%' }}>
            {checked ? '오늘 출석 완료' : '오늘의 출석 도장 ✦'}
          </BtnB>
        </div>
      </CardB>

      <div style={{ marginTop: 14, fontSize: 11, color: theme.muted, padding: '0 2px' }}>출석 업적</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 6 }}>
        {P2B.ACHIEVES.filter(a => a.type === 'attend').map(a => (
          <CardB key={a.id} theme={theme} style={{ padding: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{a.name}</div>
                <div style={{ fontSize: 11, color: theme.muted }}>{a.desc}</div>
              </div>
              <div style={{ fontSize: 11, color: theme.ink, fontWeight: 700 }}>✦ {a.reward}</div>
            </div>
          </CardB>
        ))}
      </div>
    </PageB>
  );
}

window.P2_SCREENS_B = { ShopScreen, AchScreen, MeScreen, NotifScreen, AttendScreen, ItemIcon };
