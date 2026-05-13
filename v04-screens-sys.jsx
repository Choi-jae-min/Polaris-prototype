// v04-screens-sys.jsx — shop, mock-purchase, inventory, me, ach, attend, notif, share.

const { useState: useStateS, useMemo: useMemoS } = React;

function ShopScreen({ theme, state, go, onPurchase, onOpenMock }) {
  const { TopBar, StarPill, PaperCard, PencilButton } = window.V04UI;
  const { MissionIcon } = window.P2_UI;
  const [tab, setTab] = useStateS('ALL');
  const items = window.V04.ITEMS;
  const list = tab === 'ALL' ? items : items.filter(it => it.cat === tab);

  return (
    <div style={{ width: '100%', height: '100%', background: theme.paper, color: theme.ink, display: 'flex', flexDirection: 'column', paddingBottom: 64 }}>
      <TopBar theme={theme}
        left={<div style={{ fontFamily: "'Gaegu', sans-serif", fontSize: 22, color: theme.ink, fontWeight: 700 }}>상점</div>}
        right={<StarPill theme={theme} value={state.stars} />}
      />

      {/* Mock 별조각 묶음 banner — open mock-purchase */}
      <div style={{ padding: '0 16px 10px' }}>
        <PaperCard theme={theme} soft style={{
          padding: 12, display: 'flex', gap: 10, alignItems: 'center',
          border: `1.5px dashed ${theme.line}`,
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: 999,
            background: theme.starSoft, border: `1.5px solid ${theme.line}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: theme.ink,
          }}>✦</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>별조각이 부족할 땐</div>
            <div style={{ fontSize: 10.5, color: theme.muted, marginTop: 1 }}>
              MVP에서는 실제 결제 없이 묶음 구매를 체험할 수 있어요.
            </div>
          </div>
          <PencilButton theme={theme} onClick={onOpenMock}>구매 →</PencilButton>
        </PaperCard>
      </div>

      <div style={{ padding: '0 12px 8px', display: 'flex', gap: 6, overflowX: 'auto' }}>
        {window.V04.SHOP_TABS.map(t => {
          const active = tab === t.id;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: '0 0 auto',
              background: active ? theme.ink : 'transparent',
              color: active ? theme.paper : theme.inkSoft,
              border: `1.5px solid ${active ? theme.ink : theme.line}`, borderRadius: 999,
              padding: '5px 12px', fontSize: 12, fontWeight: 600,
              fontFamily: "'Gowun Dodum', sans-serif", cursor: 'pointer',
            }}>{t.label}</button>
          );
        })}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 12px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {list.map(it => {
            const owned = (state.inv[it.id] || 0);
            const has = !it.consume && owned > 0;
            const cannot = state.stars < it.price || has;
            return (
              <PaperCard key={it.id} theme={theme} style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{
                  height: 78, background: theme.paperDeep, border: `1.5px solid ${theme.line}`,
                  borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  position: 'relative',
                }}>
                  <ItemPreview item={it} theme={theme} />
                  {has && (
                    <div style={{
                      position: 'absolute', top: 4, right: 4, fontSize: 9,
                      padding: '2px 6px', background: theme.success, color: '#fff',
                      borderRadius: 999, fontWeight: 700,
                    }}>보유</div>
                  )}
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.2 }}>{it.name}</div>
                <div style={{ fontSize: 10, color: theme.muted }}>
                  {it.consume ? `소모품 · 보유 ${owned}` : ['SKIN','ACCESSORY','BACKGROUND'].includes(it.cat) ? '장착형' : ''}
                </div>
                <PencilButton theme={theme}
                  primary={!cannot} disabled={cannot}
                  onClick={() => !cannot && onPurchase(it)}
                  style={{ fontSize: 12, padding: '8px 10px' }}>
                  {has ? '보유 중' : `✦ ${it.price}`}
                </PencilButton>
              </PaperCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ItemPreview({ item, theme }) {
  const { CharacterStage } = window.P2_UI;
  if (item.cat === 'SKIN') {
    return <div style={{
      width: 60, height: 60, borderRadius: 10,
      background: item.id === 'i_skin_night' ? theme.secondary : theme.starSoft,
      border: `1.5px solid ${theme.line}`,
    }} />;
  }
  if (item.cat === 'BACKGROUND') {
    return <CharacterStage charId="nova" theme={theme} size={68} bg={item.id} />;
  }
  if (item.cat === 'ACCESSORY') {
    return <CharacterStage charId="nova" theme={theme} size={68} acc={item.id} />;
  }
  // consumables
  const colorMap = { FOOD: theme.star, SOAP: theme.secondary };
  return (
    <div style={{
      width: 48, height: 48, borderRadius: 24,
      background: colorMap[item.cat] || theme.accent,
      border: `1.5px solid ${theme.ink}`, opacity: 0.7,
    }} />
  );
}

// Mock 별조각 묶음 구매 모달 (PRD §11.2)
function MockPurchaseModal({ theme, onPurchase, onClose }) {
  const { Overlay } = window.V04Core;
  const { PaperCard, PencilButton } = window.V04UI;
  const packs = window.V04.MOCK_PACKS;
  return (
    <Overlay theme={theme}>
      <div style={{
        background: theme.paper, color: theme.ink,
        width: '88%', maxWidth: 340,
        border: `1.5px solid ${theme.line}`, borderRadius: 18,
        boxShadow: `0 2px 0 ${theme.paperEdge}, 0 16px 36px rgba(0,0,0,0.18)`,
        overflow: 'hidden', animation: 'p2-pop 220ms ease-out',
      }}>
        <div style={{ padding: '14px 16px 4px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div style={{ fontFamily: "'Gaegu', sans-serif", fontSize: 18, fontWeight: 700 }}>별조각 묶음</div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: theme.muted, cursor: 'pointer', fontSize: 16 }}>×</button>
        </div>
        <div style={{ padding: '0 16px 4px', fontSize: 10.5, color: theme.muted }}>
          MVP에서는 실제 결제가 발생하지 않아요. 구매 흐름 체험용 Mock 기능입니다.
        </div>

        <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {packs.map(p => (
            <PaperCard key={p.id} theme={theme} soft style={{
              padding: 12, display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{
                width: 46, height: 46, borderRadius: 999,
                background: theme.starSoft, border: `1.5px solid ${theme.line}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, color: theme.star, fontWeight: 700,
              }}>✦</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{p.name}</div>
                <div style={{ fontSize: 11, color: theme.muted }}>+ ✦ {p.stars}</div>
              </div>
              <PencilButton theme={theme} primary onClick={() => onPurchase(p)} style={{ padding: '6px 12px', fontSize: 12 }}>
                {p.price}
              </PencilButton>
            </PaperCard>
          ))}
        </div>

        <div style={{ padding: '0 16px 14px', fontSize: 10, color: theme.muted, textAlign: 'center' }}>
          실결제 PG 연동은 MVP 범위 외예요.
        </div>
      </div>
    </Overlay>
  );
}

function MeScreen({ theme, state, go, onCare, onEquip, onUnequip, onUseConsumable, onRename, onLogout }) {
  const { TopBar, StarPill, PaperCard, StatBar, PencilButton, PaperDivider } = window.V04UI;
  const { CharacterStage } = window.P2_UI;
  const [tab, setTab] = useStateS('care'); // 'care' | 'inv' | 'profile'
  const ch = window.V04.CHARS.find(c => c.id === state.charId);
  const [editName, setEditName] = useStateS(false);
  const [draft, setDraft] = useStateS(state.charName);

  return (
    <div style={{ width: '100%', height: '100%', background: theme.paper, color: theme.ink, display: 'flex', flexDirection: 'column', paddingBottom: 64 }}>
      <TopBar theme={theme}
        left={<div style={{ fontFamily: "'Gaegu', sans-serif", fontSize: 22, color: theme.ink, fontWeight: 700 }}>마이</div>}
        right={<StarPill theme={theme} value={state.stars} />}
      />

      {/* hero with character */}
      <div style={{ padding: '4px 16px 8px' }}>
        <PaperCard theme={theme} soft style={{ padding: 12, display: 'flex', gap: 12, alignItems: 'center' }}>
          <CharacterStage charId={state.charId} theme={theme} size={96}
            bg={state.equipped.bg} acc={state.equipped.acc} />
          <div style={{ flex: 1, minWidth: 0 }}>
            {!editName ? (
              <>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                  <span style={{ fontFamily: "'Gaegu', sans-serif", fontSize: 22, fontWeight: 700 }}>{state.charName}</span>
                  <button onClick={() => { setDraft(state.charName); setEditName(true); }} style={{
                    background: 'transparent', border: 'none', color: theme.inkSoft, cursor: 'pointer', fontSize: 11,
                    fontFamily: "'Gowun Dodum', sans-serif",
                  }}>✎ 이름수정</button>
                </div>
                <div style={{ fontSize: 11, color: theme.muted }}>{ch.tagline}</div>
                <div style={{ fontSize: 12, color: theme.inkSoft, marginTop: 4 }}>Lv.{state.level} · EXP {state.exp}</div>
              </>
            ) : (
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <input value={draft} maxLength={10} onChange={e => setDraft(e.target.value)} style={{
                  flex: 1, padding: '6px 8px', background: theme.paper,
                  border: `1.5px solid ${theme.line}`, borderRadius: 8,
                  fontSize: 14, fontFamily: "'Gowun Dodum', sans-serif", outline: 'none',
                }} />
                <PencilButton theme={theme} primary onClick={() => { onRename(draft.trim() || state.charName); setEditName(false); }} style={{ padding: '6px 10px', fontSize: 12 }}>저장</PencilButton>
              </div>
            )}
          </div>
        </PaperCard>
      </div>

      {/* tabs */}
      <div style={{ display: 'flex', padding: '0 16px', gap: 6, marginBottom: 8 }}>
        {[
          { id: 'care', label: '돌봄' },
          { id: 'inv',  label: '인벤토리' },
          { id: 'profile', label: '프로필' },
        ].map(t => {
          const active = tab === t.id;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, background: active ? theme.ink : 'transparent',
              color: active ? theme.paper : theme.inkSoft,
              border: `1.5px solid ${active ? theme.ink : theme.line}`, borderRadius: 10,
              padding: '8px 0', fontSize: 12, fontWeight: 700,
              fontFamily: "'Gowun Dodum', sans-serif", cursor: 'pointer',
            }}>{t.label}</button>
          );
        })}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 12px' }}>
        {tab === 'care' && <CareTab theme={theme} state={state} onCare={onCare} onUseConsumable={onUseConsumable} />}
        {tab === 'inv'  && <InvTab theme={theme} state={state} onEquip={onEquip} onUnequip={onUnequip} onUseConsumable={onUseConsumable} />}
        {tab === 'profile' && <ProfileTab theme={theme} state={state} onLogout={onLogout} go={go} />}
      </div>
    </div>
  );
}

function CareTab({ theme, state, onCare, onUseConsumable }) {
  const { PaperCard, StatBar, PencilButton, PaperDivider } = window.V04UI;
  return (
    <div>
      <PaperCard theme={theme}>
        <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 10 }}>상태</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <StatBar theme={theme} kind="hunger"      label="허기" value={state.statuses.hunger} />
          <StatBar theme={theme} kind="fatigue"     label="피로" value={state.statuses.fatigue} />
          <StatBar theme={theme} kind="cleanliness" label="청결" value={state.statuses.cleanliness} />
        </div>
      </PaperCard>

      <PaperDivider theme={theme} label="돌봄 액션" />

      {window.V04.CARE.map(a => {
        const haveItem = a.costItem && (state.inv[a.costItem] || 0) > 0;
        const canStar = a.costStar > 0 ? state.stars >= a.costStar : true;
        const canDo = a.costItem === null ? canStar : (haveItem || canStar);
        const costLabel = a.costItem
          ? (haveItem ? `${itemNameOf(a.costItem)} 1개 사용` : `✦ ${a.costStar}`)
          : a.costStar > 0 ? `✦ ${a.costStar}` : '무료';
        return (
          <PaperCard key={a.id} theme={theme} soft style={{
            padding: 12, display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8,
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{a.label}</div>
              <div style={{ fontSize: 11, color: theme.muted, marginTop: 1 }}>
                {window.V04UI.STATUS_LABELS[a.stat]} 회복 · {costLabel}
              </div>
            </div>
            <PencilButton theme={theme} primary={canDo} disabled={!canDo}
              onClick={() => canDo && onCare(a)} style={{ padding: '8px 14px', fontSize: 12 }}>
              하기
            </PencilButton>
          </PaperCard>
        );
      })}
    </div>
  );
}

function itemNameOf(id) {
  const it = window.V04.ITEMS.find(i => i.id === id);
  return it ? it.name : id;
}

function InvTab({ theme, state, onEquip, onUnequip, onUseConsumable }) {
  const { PaperCard, PencilButton, PaperDivider } = window.V04UI;
  const owned = window.V04.ITEMS.filter(it => (state.inv[it.id] || 0) > 0);
  const wearable = owned.filter(it => !it.consume);
  const consumable = owned.filter(it => it.consume);

  if (owned.length === 0) {
    return <div style={{ textAlign: 'center', color: theme.muted, fontSize: 12, padding: '30px 0' }}>
      아직 보유한 아이템이 없어요. 상점을 들러보세요.
    </div>;
  }

  return (
    <div>
      {wearable.length > 0 && (
        <>
          <div style={{ fontSize: 12, color: theme.muted, fontWeight: 700, marginBottom: 6 }}>장착형</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
            {wearable.map(it => {
              const isOn = state.equipped[it.slot] === it.id;
              return (
                <PaperCard key={it.id} theme={theme} style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{
                    height: 68, background: theme.paperDeep, border: `1.5px solid ${theme.line}`,
                    borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <ItemPreview item={it} theme={theme} />
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>{it.name}</div>
                  <PencilButton theme={theme} primary={!isOn} ghost={isOn}
                    onClick={() => isOn ? onUnequip(it.slot) : onEquip(it)}
                    style={{ fontSize: 11, padding: '6px 8px' }}>
                    {isOn ? '해제' : '장착'}
                  </PencilButton>
                </PaperCard>
              );
            })}
          </div>
        </>
      )}

      {consumable.length > 0 && (
        <>
          <div style={{ fontSize: 12, color: theme.muted, fontWeight: 700, marginBottom: 6 }}>소모품</div>
          {consumable.map(it => (
            <PaperCard key={it.id} theme={theme} soft style={{
              padding: 10, display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 8,
                background: theme.paperDeep, border: `1.5px solid ${theme.line}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <ItemPreview item={it} theme={theme} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 700 }}>{it.name}</div>
                <div style={{ fontSize: 10.5, color: theme.muted }}>보유 {state.inv[it.id]}개</div>
              </div>
              <PencilButton theme={theme} onClick={() => onUseConsumable(it)} style={{ fontSize: 11, padding: '6px 10px' }}>사용</PencilButton>
            </PaperCard>
          ))}
        </>
      )}
    </div>
  );
}

function ProfileTab({ theme, state, onLogout, go }) {
  const { PaperCard, PencilButton, PaperDivider } = window.V04UI;
  return (
    <div>
      <PaperCard theme={theme} soft>
        <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>내 정보</div>
        <Row label="가입 이메일" value="hi@polaris.app" theme={theme} />
        <Row label="누적 별조각" value={`✦ ${state.stars + 42}`} theme={theme} />
        <Row label="누적 완료" value={`${(state.todaysOffers.filter(o => o.status === 'COMPLETED').length) + 18}개`} theme={theme} />
        <Row label="누적 출석" value={`${state.streak}일 연속`} theme={theme} />
      </PaperCard>

      <PaperDivider theme={theme} label="설정" />

      <PaperCard theme={theme}>
        <Row label="알림" value="ON · 저녁" theme={theme} />
        <Row label="말투 선호" value="다정하게" theme={theme} />
        <Row label="지역/날씨" value="서울 · 반영" theme={theme} />
      </PaperCard>

      <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <PencilButton theme={theme} ghost onClick={() => go && go('share')}>내 카드 공유하기 →</PencilButton>
        <PencilButton theme={theme} ghost onClick={onLogout}>로그아웃</PencilButton>
        <div style={{ fontSize: 10, color: theme.muted, textAlign: 'center' }}>
          Polaris MVP v0.4 · prototype
        </div>
      </div>
    </div>
  );
}
function Row({ label, value, theme }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 12 }}>
      <span style={{ color: theme.muted }}>{label}</span>
      <span style={{ color: theme.ink, fontWeight: 600 }}>{value}</span>
    </div>
  );
}

function AchScreen({ theme, state, go, onClaim }) {
  const { TopBar, StarPill, PaperCard, PencilButton } = window.V04UI;
  const [tab, setTab] = useStateS('all');
  const all = window.V04.ACHIEVES.map(a => ({ ...a, ...(state.achievements[a.id] || {}) }));
  const list = tab === 'all' ? all : all.filter(a => a.type === tab);

  return (
    <div style={{ width: '100%', height: '100%', background: theme.paper, color: theme.ink, display: 'flex', flexDirection: 'column', paddingBottom: 64 }}>
      <TopBar theme={theme}
        left={<div style={{ fontFamily: "'Gaegu', sans-serif", fontSize: 22, color: theme.ink, fontWeight: 700 }}>업적</div>}
        right={<StarPill theme={theme} value={state.stars} />}
      />
      <div style={{ padding: '0 12px 8px', display: 'flex', gap: 6, overflowX: 'auto' }}>
        {window.V04.ACH_TABS.map(t => {
          const active = tab === t.id;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: '0 0 auto',
              background: active ? theme.ink : 'transparent',
              color: active ? theme.paper : theme.inkSoft,
              border: `1.5px solid ${active ? theme.ink : theme.line}`, borderRadius: 999,
              padding: '5px 12px', fontSize: 12, fontWeight: 600,
              fontFamily: "'Gowun Dodum', sans-serif", cursor: 'pointer',
            }}>{t.label}</button>
          );
        })}
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {list.map(a => {
          const pct = Math.min(100, (a.progress / a.goal) * 100);
          return (
            <PaperCard key={a.id} theme={theme} soft style={{ padding: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 40, height: 40, flex: '0 0 40px',
                  background: a.done ? theme.successSoft : theme.paperDeep,
                  border: `1.5px solid ${theme.line}`, borderRadius: 10,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18, color: a.done ? theme.success : theme.muted,
                }}>{a.done ? '✓' : '✦'}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: theme.ink }}>{a.name}</div>
                  <div style={{ fontSize: 10.5, color: theme.muted }}>{a.desc} · ✦ {a.reward}</div>
                  <div style={{
                    marginTop: 4, height: 4, background: theme.paper, border: `1px solid ${theme.line}`,
                    borderRadius: 2, overflow: 'hidden',
                  }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: a.done ? theme.success : theme.star }} />
                  </div>
                  <div style={{ fontSize: 10, color: theme.muted, marginTop: 2 }}>{a.progress} / {a.goal}</div>
                </div>
                {a.done && !a.claimed ? (
                  <PencilButton theme={theme} primary onClick={() => onClaim(a.id)} style={{ padding: '6px 10px', fontSize: 11 }}>받기</PencilButton>
                ) : a.claimed ? (
                  <span style={{ fontSize: 10, color: theme.muted, padding: '6px 8px' }}>수령</span>
                ) : null}
              </div>
            </PaperCard>
          );
        })}
      </div>
    </div>
  );
}

function AttendScreen({ theme, state, go, onCheckIn }) {
  const { TopBar, StarPill, PaperCard, PencilButton } = window.V04UI;
  // build a 4-week grid; "today" = state.today (1-30)
  const days = Array.from({ length: 28 }, (_, i) => i + 1);

  return (
    <div style={{ width: '100%', height: '100%', background: theme.paper, color: theme.ink, display: 'flex', flexDirection: 'column' }}>
      <TopBar theme={theme}
        left={<button onClick={() => go('home')} style={{
          background: 'transparent', border: 'none', color: theme.inkSoft, cursor: 'pointer',
          fontSize: 14, padding: 2, fontFamily: "'Gowun Dodum', sans-serif",
        }}>← 뒤로</button>}
        right={<StarPill theme={theme} value={state.stars} />}
        title="출석 도장"
      />
      <div style={{ flex: 1, padding: '4px 16px', overflowY: 'auto' }}>
        <PaperCard theme={theme} soft>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontFamily: "'Gaegu', sans-serif", fontSize: 26, fontWeight: 700 }}>{state.streak}</span>
            <span style={{ fontSize: 11, color: theme.muted }}>일 연속 · 누적 보상 ✦ {state.streak * 3}</span>
          </div>
          <div style={{ fontSize: 10.5, color: theme.muted, marginTop: 4 }}>매일 출석할 때마다 별조각 +3</div>
        </PaperCard>

        <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
          {['일','월','화','수','목','금','토'].map(d => (
            <div key={d} style={{ fontSize: 10, color: theme.muted, textAlign: 'center', fontWeight: 700 }}>{d}</div>
          ))}
          {days.map(d => {
            const did = state.attend[d];
            const today = d === state.today;
            return (
              <div key={d} style={{
                aspectRatio: '1 / 1', borderRadius: 10,
                background: did ? theme.successSoft : theme.paperDeep,
                border: `1.5px ${today ? 'solid' : 'dashed'} ${today ? theme.accent : theme.line}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, color: did ? theme.success : theme.muted,
                position: 'relative',
              }}>
                {did ? '✦' : d}
                {today && <div style={{
                  position: 'absolute', bottom: -2, fontSize: 8, color: theme.accent, fontWeight: 700,
                }}>today</div>}
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 14 }}>
          <PencilButton theme={theme} primary={!state.checkedToday} disabled={state.checkedToday}
            onClick={onCheckIn} style={{ width: '100%' }}>
            {state.checkedToday ? '오늘은 이미 출석했어요' : '오늘 출석 도장 ✦'}
          </PencilButton>
        </div>
      </div>
    </div>
  );
}

function NotifScreen({ theme, state, go, onRead }) {
  const { TopBar, PaperCard } = window.V04UI;
  return (
    <div style={{ width: '100%', height: '100%', background: theme.paper, color: theme.ink, display: 'flex', flexDirection: 'column' }}>
      <TopBar theme={theme}
        left={<button onClick={() => go('home')} style={{
          background: 'transparent', border: 'none', color: theme.inkSoft, cursor: 'pointer',
          fontSize: 14, padding: 2, fontFamily: "'Gowun Dodum', sans-serif",
        }}>← 뒤로</button>}
        title="알림함"
        sub={state.unread > 0 ? `읽지 않은 알림 ${state.unread}개` : '모두 읽었어요'}
      />
      <div style={{ flex: 1, padding: '8px 16px 12px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {state.notifs.map(n => (
          <PaperCard key={n.id} theme={theme} soft={n.read}
            onClick={() => !n.read && onRead(n.id)}
            style={{
              padding: 12, cursor: !n.read ? 'pointer' : 'default',
              border: `1.5px solid ${n.read ? theme.line : theme.accent}`,
            }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: n.read ? theme.inkSoft : theme.ink }}>{n.title}</span>
              <span style={{ fontSize: 10, color: theme.muted }}>{n.when}</span>
            </div>
            <div style={{ fontSize: 12, color: theme.inkSoft, marginTop: 4 }}>{n.body}</div>
          </PaperCard>
        ))}
      </div>
    </div>
  );
}

// ── Share Card (PRD §10) ────────────────
function ShareScreen({ theme, state, go, onShared, onDownload }) {
  const { TopBar, StarPill, PaperCard, PencilButton } = window.V04UI;
  const ch = window.V04.CHARS.find(c => c.id === state.charId);
  const completed = state.todaysOffers.filter(o => o.status === 'COMPLETED').length;
  const todayStars = state.todaysOffers.filter(o => o.status === 'COMPLETED').reduce((a, b) => a + b.reward, 0);

  return (
    <div style={{ width: '100%', height: '100%', background: theme.paper, color: theme.ink, display: 'flex', flexDirection: 'column' }}>
      <TopBar theme={theme}
        left={<button onClick={() => go('home')} style={{
          background: 'transparent', border: 'none', color: theme.inkSoft, cursor: 'pointer',
          fontSize: 14, padding: 2, fontFamily: "'Gowun Dodum', sans-serif",
        }}>← 뒤로</button>}
        title="내 별친구 카드"
        right={<StarPill theme={theme} value={state.stars} />}
      />

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 12px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 14px' }}>
          <SharableCard theme={theme} state={state} ch={ch} completed={completed} todayStars={todayStars} />
        </div>

        <PaperCard theme={theme} soft style={{ marginBottom: 10 }}>
          <div style={{ fontSize: 11.5, color: theme.muted, lineHeight: 1.5 }}>
            공유 보상은 실제 외부 SNS 게시 여부가 아니라, 공유 기능 사용 이벤트 기준으로 지급돼요.
            하루 1회까지 ✦ 10 을 받을 수 있어요.
          </div>
        </PaperCard>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <PencilButton theme={theme} primary onClick={onShared}
            disabled={state.shareRewardedToday}>
            {state.shareRewardedToday ? '오늘 공유 보상은 받았어요' : '공유하기 ✦ +10'}
          </PencilButton>
          <PencilButton theme={theme} ghost onClick={onDownload}>이미지로 저장</PencilButton>
        </div>
      </div>
    </div>
  );
}

function SharableCard({ theme, state, ch, completed, todayStars }) {
  const { CharacterStage } = window.P2_UI;
  const phrase = window.V04.GREET[state.charId];
  return (
    <div style={{
      width: 300, padding: 18,
      background: theme.paperDeep,
      border: `2px solid ${theme.ink}`, borderRadius: 18,
      boxShadow: `4px 4px 0 ${theme.line}`,
      position: 'relative', overflow: 'hidden',
    }}>
      {/* tiny stars */}
      <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} width="300" height="100%">
        {[[20,28],[260,40],[40,200],[270,220],[150,280],[260,300]].map(([cx,cy],i) =>
          <g key={i} fill={theme.star} opacity="0.5"><circle cx={cx} cy={cy} r="1.4" /></g>
        )}
      </svg>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', position: 'relative' }}>
        <div style={{ fontFamily: "'Gaegu', sans-serif", fontSize: 18, fontWeight: 700, color: theme.ink }}>Polaris</div>
        <div style={{ fontSize: 10.5, color: theme.muted }}>당신의 일상이 별이 되는 곳</div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', margin: '10px 0 6px', position: 'relative' }}>
        <CharacterStage charId={state.charId} theme={theme} size={170}
          bg={state.equipped.bg} acc={state.equipped.acc} />
      </div>

      <div style={{ textAlign: 'center', position: 'relative' }}>
        <div style={{ fontFamily: "'Gaegu', sans-serif", fontSize: 22, fontWeight: 700 }}>
          {state.charName} <span style={{ fontSize: 12, color: theme.muted, fontWeight: 500 }}>Lv.{state.level}</span>
        </div>
        <div style={{ fontSize: 11, color: theme.muted }}>{ch.tagline}</div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-around', margin: '10px 0', gap: 8, position: 'relative' }}>
        <Stat theme={theme} value={`${completed}`} label="오늘 미션" />
        <Stat theme={theme} value={`✦ ${todayStars}`} label="오늘의 별조각" />
        <Stat theme={theme} value={`${state.streak}일`} label="연속 출석" />
      </div>

      <div style={{
        background: theme.paper, border: `1.5px dashed ${theme.line}`, borderRadius: 12,
        padding: '10px 12px', textAlign: 'center', position: 'relative',
      }}>
        <div style={{ fontSize: 13, color: theme.ink, fontFamily: "'Gowun Dodum', sans-serif" }}>"{phrase}"</div>
      </div>
    </div>
  );
}

function Stat({ theme, value, label }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontFamily: "'Gaegu', sans-serif", fontSize: 16, fontWeight: 700, color: theme.ink, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 10, color: theme.muted, marginTop: 2 }}>{label}</div>
    </div>
  );
}

window.V04Sys = {
  ShopScreen, MockPurchaseModal, MeScreen, AchScreen, AttendScreen, NotifScreen, ShareScreen,
};
