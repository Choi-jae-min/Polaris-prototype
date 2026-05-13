// screens-2.jsx — Shop, Profile, Attendance, and bottom navigation.

const { CatChar, StarIcon, StarPill, SectionTitle } = window;

// ─── SHOP ──────────────────────────────────────────────
function ShopScreen({ state, dispatch, theme }) {
  const [tab, setTab] = React.useState('hat');
  const [toast, setToast] = React.useState(null);
  const tabs = [
    { id: 'hat', ko: '모자', en: 'Hats' },
    { id: 'accessory', ko: '액세서리', en: 'Accessories' },
    { id: 'consum', ko: '소모품', en: 'Items' },
  ];
  const list = window.CONST.SHOP_SEED.filter(i => i.kind === tab);

  function buy(item) {
    if (state.stars < item.cost) {
      setToast({ msg: '별조각이 부족해요', kind: 'err' });
      setTimeout(() => setToast(null), 1600);
      return;
    }
    if (!item.consumable && state.owned.includes(item.id)) {
      setToast({ msg: '이미 보유 중이에요', kind: 'info' });
      setTimeout(() => setToast(null), 1600);
      return;
    }
    dispatch({ type: 'BUY', item });
    setToast({ msg: `${item.title} 구매 완료!`, kind: 'ok' });
    setTimeout(() => setToast(null), 1800);
  }

  return (
    <div style={{ background: theme.bg, minHeight: '100%', paddingBottom: 90 }}>
      <div style={{ padding: '14px 18px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 22, fontFamily: 'Jua', color: theme.text }}>상점</div>
          <div style={{ fontSize: 10, color: theme.muted, fontFamily: 'Quicksand', letterSpacing: 1, fontWeight: 600 }}>STAR SHOP</div>
        </div>
        <StarPill count={state.stars} theme={theme} />
      </div>

      {/* Tabs */}
      <div style={{ padding: '0 14px', display: 'flex', gap: 6, marginBottom: 8 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: 1, border: 'none', padding: '8px 4px', borderRadius: 14,
            background: tab === t.id ? theme.accent : 'transparent',
            color: tab === t.id ? '#fff' : theme.textSoft,
            fontFamily: 'Jua', fontSize: 13, cursor: 'pointer',
          }}>
            {t.ko}
            <div style={{ fontSize: 8, fontFamily: 'Quicksand', letterSpacing: 0.5, opacity: 0.85, fontWeight: 600 }}>{t.en}</div>
          </button>
        ))}
      </div>

      <div style={{ padding: '8px 16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {list.map(item => {
          const owned = !item.consumable && state.owned.includes(item.id);
          return (
            <div key={item.id} style={{
              background: theme.card, borderRadius: 18, padding: 12,
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              display: 'flex', flexDirection: 'column', gap: 6,
            }}>
              <div style={{
                aspectRatio: '1', borderRadius: 14, background: theme.cardSoft,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative', overflow: 'hidden',
              }}>
                <ShopItemPreview item={item} theme={theme} />
                {owned && (
                  <div style={{ position: 'absolute', top: 6, right: 6, background: theme.success, color: '#fff', fontSize: 10, fontFamily: 'Jua', padding: '3px 8px', borderRadius: 999 }}>보유</div>
                )}
                {item.consumable && (
                  <div style={{ position: 'absolute', top: 6, right: 6, background: theme.secondary, color: '#fff', fontSize: 10, fontFamily: 'Jua', padding: '3px 8px', borderRadius: 999 }}>소모</div>
                )}
              </div>
              <div>
                <div style={{ fontFamily: 'Jua', fontSize: 13, color: theme.text }}>{item.title}</div>
                <div style={{ fontFamily: 'Quicksand', fontSize: 9, color: theme.muted, letterSpacing: 0.5 }}>{item.en}</div>
              </div>
              <button onClick={() => buy(item)} disabled={owned} style={{
                border: 'none', padding: '8px 10px', borderRadius: 12,
                background: owned ? theme.line : theme.text,
                color: owned ? theme.muted : '#fff',
                fontFamily: 'Jua', fontSize: 12, cursor: owned ? 'default' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
              }}>
                {owned ? '보유 중' : <>
                  <StarIcon size={13} color={theme.star} />
                  <span>{item.cost}</span>
                </>}
              </button>
            </div>
          );
        })}
      </div>

      {toast && (
        <div style={{
          position: 'absolute', left: 16, right: 16, bottom: 110,
          background: toast.kind === 'err' ? theme.accent : (toast.kind === 'ok' ? theme.success : theme.text),
          color: '#fff', padding: '12px 16px', borderRadius: 14,
          fontFamily: 'Jua', fontSize: 13, textAlign: 'center',
          boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
          animation: 'toastIn 0.25s ease-out',
        }}>{toast.msg}</div>
      )}
      <style>{`@keyframes toastIn { from { transform: translateY(20px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }`}</style>
    </div>
  );
}

function ShopItemPreview({ item, theme }) {
  // For wearables: show cat with item. For consumables: large emoji.
  if (item.consumable) {
    const emoji = { c_food: '🐟', c_milk: '🥛', c_toy: '🪶' }[item.id] || '✨';
    return <div style={{ fontSize: 52 }}>{emoji}</div>;
  }
  return (
    <div style={{ transform: 'scale(0.7)', transformOrigin: 'center' }}>
      <CatChar
        size={130}
        palette={theme.cat}
        hat={item.slot === 'hat' ? item.id.replace('h_', '') : null}
        accessory={item.slot === 'accessory' ? item.id.replace('a_', '') === 'bow' ? 'bowtie' : 'scarf' : null}
      />
    </div>
  );
}

// ─── PROFILE / ACHIEVEMENTS ────────────────────────────
function ProfileScreen({ state, dispatch, theme }) {
  const { catName, level, exp, stars, equipped, owned, achievements } = state;
  const [editName, setEditName] = React.useState(false);
  const [nameDraft, setNameDraft] = React.useState(catName);

  const wearables = window.CONST.SHOP_SEED.filter(i => !i.consumable && owned.includes(i.id));
  const totalDone = state.missions.filter(m => m.done).length;
  const streak = 3;

  return (
    <div style={{ background: theme.bg, minHeight: '100%', paddingBottom: 90 }}>
      <div style={{ padding: '14px 18px 8px' }}>
        <div style={{ fontSize: 22, fontFamily: 'Jua', color: theme.text }}>마이</div>
        <div style={{ fontSize: 10, color: theme.muted, fontFamily: 'Quicksand', letterSpacing: 1, fontWeight: 600 }}>MY PROFILE</div>
      </div>

      {/* Profile card */}
      <div style={{
        margin: '6px 16px 0', borderRadius: 24, padding: 16,
        background: theme.headerGrad,
      }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ background: 'rgba(255,255,255,0.5)', borderRadius: 20, padding: 4 }}>
            <CatChar size={88} palette={theme.cat} hat={equipped.hat} accessory={equipped.accessory} />
          </div>
          <div style={{ flex: 1 }}>
            {editName ? (
              <input
                value={nameDraft}
                maxLength={10}
                autoFocus
                onChange={e => setNameDraft(e.target.value)}
                onBlur={() => { dispatch({ type: 'RENAME', name: nameDraft || catName }); setEditName(false); }}
                onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur(); }}
                style={{ fontFamily: 'Jua', fontSize: 18, padding: '4px 8px', borderRadius: 8, border: `2px solid ${theme.accent}`, background: '#fff', color: theme.text, width: '100%', boxSizing: 'border-box' }}
              />
            ) : (
              <div onClick={() => { setNameDraft(catName); setEditName(true); }} style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontFamily: 'Jua', fontSize: 22, color: theme.text }}>{catName}</span>
                <span style={{ fontSize: 14, opacity: 0.6 }}>✏️</span>
              </div>
            )}
            <div style={{ fontFamily: 'Quicksand', fontSize: 11, color: theme.textSoft, marginTop: 2 }}>백수 고양이 · NEET Cat</div>
            <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
              <div style={{ background: 'rgba(255,255,255,0.7)', padding: '4px 10px', borderRadius: 999, fontFamily: 'Jua', fontSize: 12, color: theme.text }}>Lv. {level}</div>
              <div style={{ background: 'rgba(255,255,255,0.7)', padding: '4px 10px', borderRadius: 999, display: 'inline-flex', gap: 4, alignItems: 'center' }}>
                <StarIcon size={13} color={theme.star} />
                <span style={{ fontFamily: 'Jua', fontSize: 12, color: theme.text }}>{stars}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          {[
            { ko: '미션', en: 'Done', val: totalDone },
            { ko: '연속 출석', en: 'Streak', val: `${streak}일` },
            { ko: '업적', en: 'Badges', val: achievements.filter(a => a.got).length },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, background: 'rgba(255,255,255,0.65)', borderRadius: 14, padding: '8px 4px', textAlign: 'center' }}>
              <div style={{ fontFamily: 'Jua', fontSize: 17, color: theme.text }}>{s.val}</div>
              <div style={{ fontFamily: 'Gowun Dodum', fontSize: 10, color: theme.textSoft }}>{s.ko}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Equipment / wardrobe */}
      <div style={{ padding: '18px 18px 0' }}>
        <SectionTitle ko="옷장" en="WARDROBE" theme={theme} />
        <div style={{ background: theme.card, borderRadius: 18, padding: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
            <div style={{ flex: 1, fontSize: 11, color: theme.muted, fontFamily: 'Quicksand', letterSpacing: 1, fontWeight: 600 }}>HAT</div>
            <div style={{ flex: 1, fontSize: 11, color: theme.muted, fontFamily: 'Quicksand', letterSpacing: 1, fontWeight: 600 }}>ACCESSORY</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <SlotPicker slot="hat" equipped={equipped.hat} owned={wearables} dispatch={dispatch} theme={theme} />
            <SlotPicker slot="accessory" equipped={equipped.accessory} owned={wearables} dispatch={dispatch} theme={theme} />
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div style={{ padding: '18px 18px 0' }}>
        <SectionTitle ko="업적" en="ACHIEVEMENTS" theme={theme} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {achievements.map(a => (
            <div key={a.id} style={{
              background: a.got ? theme.successSoft : theme.card,
              border: a.got ? `2px solid ${theme.success}` : 'none',
              borderRadius: 16, padding: '12px 14px',
              display: 'flex', alignItems: 'center', gap: 12,
              boxShadow: a.got ? 'none' : '0 2px 6px rgba(0,0,0,0.04)',
            }}>
              <div style={{
                width: 42, height: 42, borderRadius: 12,
                background: a.got ? theme.success : theme.line,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, color: '#fff',
              }}>{a.got ? '🏆' : '🔒'}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'Jua', fontSize: 14, color: theme.text }}>{a.title}</div>
                <div style={{ fontFamily: 'Gowun Dodum', fontSize: 11, color: theme.textSoft }}>{a.desc}{a.progress ? ` · ${a.progress}` : ''}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 3, fontFamily: 'Jua', fontSize: 12, color: theme.text }}>
                <StarIcon size={13} color={theme.star} />+{a.reward}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SlotPicker({ slot, equipped, owned, dispatch, theme }) {
  const items = owned.filter(i => i.slot === slot);
  return (
    <div style={{ flex: 1, background: theme.cardSoft, borderRadius: 14, padding: 8, display: 'flex', gap: 6, overflowX: 'auto' }}>
      <button onClick={() => dispatch({ type: 'EQUIP', slot, id: null })} style={{
        border: equipped === null ? `2px solid ${theme.accent}` : `2px solid ${theme.line}`,
        background: '#fff', width: 50, height: 50, borderRadius: 12, cursor: 'pointer',
        flexShrink: 0, fontFamily: 'Quicksand', fontSize: 10, color: theme.muted, fontWeight: 600,
      }}>NONE</button>
      {items.map(it => {
        const key = it.slot === 'hat' ? it.id.replace('h_', '') : (it.id === 'a_bow' ? 'bowtie' : 'scarf');
        const selected = equipped === key;
        return (
          <button key={it.id} onClick={() => dispatch({ type: 'EQUIP', slot, id: key })} style={{
            border: selected ? `2px solid ${theme.accent}` : `2px solid transparent`,
            background: '#fff', width: 50, height: 50, borderRadius: 12, cursor: 'pointer',
            flexShrink: 0, padding: 0, overflow: 'hidden',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ transform: 'scale(0.35) translateY(-10px)', transformOrigin: 'center' }}>
              <CatChar size={120} palette={theme.cat}
                hat={slot === 'hat' ? key : null}
                accessory={slot === 'accessory' ? key : null} />
            </div>
          </button>
        );
      })}
      {items.length === 0 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 12px', color: theme.muted, fontSize: 11, fontFamily: 'Gowun Dodum' }}>상점에서 구매 →</div>
      )}
    </div>
  );
}

// ─── ATTENDANCE MODAL ─────────────────────────────────
function AttendanceModal({ onClose, state, dispatch, theme }) {
  const today = 12;
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const checked = state.attendance;
  const todayChecked = checked.includes(today);

  function check() {
    if (todayChecked) return;
    dispatch({ type: 'CHECK_IN', day: today });
  }

  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, background: 'rgba(20,15,10,0.45)',
      backdropFilter: 'blur(4px)', zIndex: 200,
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      animation: 'fadeIn 0.2s ease-out',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: theme.bg, width: '100%', borderRadius: '28px 28px 0 0',
        padding: '20px 18px 24px',
        animation: 'sheetUp 0.3s cubic-bezier(0.2, 0.8, 0.3, 1)',
      }}>
        <div style={{ width: 40, height: 4, background: theme.line, borderRadius: 2, margin: '0 auto 14px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 }}>
          <div>
            <div style={{ fontFamily: 'Jua', fontSize: 20, color: theme.text }}>5월 출석</div>
            <div style={{ fontFamily: 'Quicksand', fontSize: 10, color: theme.muted, letterSpacing: 1, fontWeight: 600 }}>MAY ATTENDANCE · {checked.length} DAYS</div>
          </div>
          <div style={{ display: 'flex', gap: 4, alignItems: 'center', fontFamily: 'Jua', fontSize: 13, color: theme.text, background: theme.card, padding: '6px 12px', borderRadius: 999 }}>
            🔥 3일 연속
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
          {['일','월','화','수','목','금','토'].map(d => (
            <div key={d} style={{ textAlign: 'center', fontSize: 11, color: theme.muted, fontFamily: 'Gowun Dodum', padding: 4 }}>{d}</div>
          ))}
          {Array.from({ length: 3 }, (_, i) => <div key={`pad${i}`} />)}
          {days.map(d => {
            const isChecked = checked.includes(d);
            const isToday = d === today;
            const isFuture = d > today;
            return (
              <div key={d} style={{
                aspectRatio: '1', borderRadius: 12,
                background: isChecked ? theme.accent : (isToday ? theme.card : (isFuture ? 'transparent' : theme.cardSoft)),
                border: isToday && !isChecked ? `2px solid ${theme.accent}` : 'none',
                color: isChecked ? '#fff' : (isFuture ? theme.muted : theme.text),
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Jua', fontSize: 13, position: 'relative',
                opacity: isFuture ? 0.4 : 1,
              }}>
                {isChecked ? '⭐' : d}
              </div>
            );
          })}
        </div>

        <button onClick={check} disabled={todayChecked} style={{
          marginTop: 18, width: '100%', border: 'none',
          background: todayChecked ? theme.line : theme.accent,
          color: todayChecked ? theme.muted : '#fff',
          padding: '14px', borderRadius: 18, fontFamily: 'Jua', fontSize: 15,
          cursor: todayChecked ? 'default' : 'pointer',
          boxShadow: todayChecked ? 'none' : `0 4px 0 ${theme.text}`,
        }}>{todayChecked ? '오늘 출석 완료! · Checked' : '출석하고 +5 ⭐ 받기'}</button>
      </div>
      <style>{`
        @keyframes sheetUp { from { transform: translateY(100%) } to { transform: translateY(0) } }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
      `}</style>
    </div>
  );
}

// ─── BOTTOM NAV ────────────────────────────────────────
function BottomNav({ tab, setTab, theme }) {
  const tabs = [
    { id: 'home', ko: '홈', en: 'Home', icon: '🏠' },
    { id: 'mission', ko: '미션', en: 'Mission', icon: '🎯' },
    { id: 'shop', ko: '상점', en: 'Shop', icon: '🛍️' },
    { id: 'profile', ko: '마이', en: 'My', icon: '👤' },
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      background: theme.card, borderRadius: '24px 24px 0 0',
      boxShadow: '0 -2px 20px rgba(0,0,0,0.06)',
      padding: '10px 12px 14px',
      display: 'flex', justifyContent: 'space-around',
      zIndex: 30,
    }}>
      {tabs.map(t => {
        const active = tab === t.id;
        return (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            border: 'none', background: 'transparent',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            padding: '6px 12px', borderRadius: 14,
            cursor: 'pointer',
          }}>
            <div style={{
              fontSize: 22, transition: 'transform 0.15s',
              transform: active ? 'translateY(-2px) scale(1.1)' : 'none',
              filter: active ? 'none' : 'grayscale(0.6) opacity(0.55)',
            }}>{t.icon}</div>
            <div style={{
              fontFamily: 'Jua', fontSize: 11,
              color: active ? theme.accent : theme.muted,
            }}>{t.ko}</div>
          </button>
        );
      })}
    </div>
  );
}

window.ShopScreen = ShopScreen;
window.ProfileScreen = ProfileScreen;
window.AttendanceModal = AttendanceModal;
window.BottomNav = BottomNav;
