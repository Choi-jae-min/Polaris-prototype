(function(){
// nova-screens-b.jsx — Shop, Constellation/achievements, Me/profile, Mission flow modal
const { useState: useNB, useEffect: useNBE, useRef: useNBR } = React;

const { NovaBg, NCard, NButton, NovaTopBar } = window.NOVA_SCREENS_A;

// ─── SHOP — slot-based with constellation panel layout ─────
function NovaShop({ state, dispatch, theme }) {
  const [slot, setSlot] = useNB('HEAD');
  const [preview, setPreview] = useNB(null);
  const stage = window.NOVA.STAGES.find(s => state.level >= s.min && state.level <= s.max);
  const slots = [
    { id: 'HEAD', label: '머리' },
    { id: 'FACE', label: '얼굴' },
    { id: 'BODY', label: '몸' },
    { id: 'BACKGROUND', label: '배경' },
    { id: 'EFFECT', label: '효과' },
    { id: 'CONSUMABLE', label: '소모품' },
  ];
  const items = slot === 'CONSUMABLE'
    ? window.NOVA.SHOP.filter(s => s.consumable)
    : window.NOVA.SHOP.filter(s => s.slot === slot);
  const previewAcc = preview
    ? { ...state.equipped, [preview.slot]: preview.id }
    : state.equipped;

  return (
    <div style={{ paddingBottom: 96, color: theme.ink }}>
      <NovaTopBar theme={theme} state={state} />
      <div style={{ padding: '4px 18px 0' }}>
        <h2 style={{ fontFamily: "'Gowun Batang', serif", fontSize: 22, fontWeight: 700, margin: '0 0 4px' }}>별조각 상점</h2>
        <div style={{ fontSize: 11, color: theme.muted, marginBottom: 14 }}>
          노바를 꾸며줄 작은 별빛들 · 슬롯당 한 개 장착
        </div>

        {/* Preview pane */}
        <NCard theme={theme} padding={0} style={{ overflow: 'hidden', marginBottom: 12 }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '14px 12px',
            background: `radial-gradient(circle at 50% 70%, ${theme.starSoft}33 0%, transparent 60%)`,
            position: 'relative', overflow: 'hidden',
          }}>
            <window.NOVA_VISUAL.NovaStage stage={stage.id} accessories={previewAcc} theme={theme} size={150} />
          </div>
          <div style={{
            padding: '8px 14px', fontSize: 11, color: theme.muted,
            borderTop: `1px solid ${theme.line}`, textAlign: 'center',
          }}>
            {preview ? <><span style={{ color: theme.star }}>미리보기</span> · {preview.title}</> : '아래 아이템을 탭하면 미리 입혀볼 수 있어요'}
          </div>
        </NCard>

        {/* Slot tabs */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 12, overflowX: 'auto', paddingBottom: 4 }}>
          {slots.map(s => (
            <button key={s.id} onClick={() => { setSlot(s.id); setPreview(null); }} style={{
              appearance: 'none', font: 'inherit', cursor: 'pointer', flexShrink: 0,
              padding: '6px 12px',
              background: slot === s.id ? theme.star : theme.card,
              color: slot === s.id ? theme.bgDeep : theme.ink,
              border: `1px solid ${slot === s.id ? theme.star : theme.line}`,
              borderRadius: 999, fontSize: 12, fontWeight: 600,
            }}>{s.label}</button>
          ))}
        </div>

        {/* Items */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
          {items.map(it => {
            const owned = state.owned.includes(it.id);
            const equipped = it.slot && state.equipped[it.slot] === it.id;
            const canBuy = state.shards >= it.price && !owned;
            return (
              <div key={it.id} style={{
                background: theme.card, border: `1px solid ${theme.line}`,
                borderRadius: 12, padding: 12, position: 'relative',
              }}>
                {it.limited && (
                  <div style={{
                    position: 'absolute', top: 8, right: 8,
                    fontSize: 8, fontWeight: 700, padding: '2px 5px',
                    background: theme.accent, color: '#fff', borderRadius: 4, letterSpacing: 1,
                  }}>한정</div>
                )}
                <div style={{
                  width: '100%', height: 60, borderRadius: 8,
                  background: it.swatch,
                  border: `1px solid ${theme.line}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 8,
                  position: 'relative', overflow: 'hidden',
                }}>
                  {/* mini glyph hint */}
                  <span style={{ fontSize: 24, color: 'rgba(0,0,0,0.25)', fontFamily: 'Times, serif' }}>
                    {it.slot === 'HEAD' ? '♔' : it.slot === 'FACE' ? '✦' : it.slot === 'BODY' ? '◆' : it.slot === 'BACKGROUND' ? '✺' : it.slot === 'EFFECT' ? '✧' : '◉'}
                  </span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: theme.ink, fontFamily: "'Gowun Batang', serif" }}>{it.title}</div>
                <div style={{ fontSize: 10, color: theme.muted, marginTop: 1 }}>{it.en}</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, gap: 4 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 3, color: theme.star, fontWeight: 700, fontSize: 13 }}>
                    <window.NOVA_VISUAL.ShardIcon size={12} color={theme.star} line={theme.bgDeep} />{it.price}
                  </div>
                  {owned ? (
                    it.consumable ? (
                      <span style={{ fontSize: 10, color: theme.success, fontWeight: 700 }}>보유</span>
                    ) : (
                      <button onClick={() => dispatch({ type: 'EQUIP', slot: it.slot, id: equipped ? null : it.id })} style={{
                        appearance: 'none', font: 'inherit', cursor: 'pointer',
                        padding: '4px 10px', fontSize: 10, fontWeight: 700,
                        background: equipped ? theme.success : 'transparent',
                        color: equipped ? '#fff' : theme.success,
                        border: `1px solid ${theme.success}`, borderRadius: 6,
                      }}>{equipped ? '착용중' : '장착'}</button>
                    )
                  ) : (
                    <div style={{ display: 'flex', gap: 4 }}>
                      {it.slot && !it.consumable && (
                        <button onClick={() => setPreview(preview?.id === it.id ? null : it)} style={{
                          appearance: 'none', font: 'inherit', cursor: 'pointer',
                          padding: '4px 8px', fontSize: 10, fontWeight: 600,
                          background: 'transparent', color: theme.inkSoft,
                          border: `1px solid ${theme.line}`, borderRadius: 6,
                        }}>👁</button>
                      )}
                      <button onClick={() => canBuy && dispatch({ type: 'BUY', item: it })} disabled={!canBuy} style={{
                        appearance: 'none', font: 'inherit', cursor: canBuy ? 'pointer' : 'not-allowed',
                        padding: '4px 10px', fontSize: 10, fontWeight: 700,
                        background: canBuy ? theme.star : theme.cardSoft,
                        color: canBuy ? theme.bgDeep : theme.muted,
                        border: 'none', borderRadius: 6,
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
  );
}

// ─── CONSTELLATION / ACHIEVEMENTS ──────────────────
// Each achievement is a "star" in a constellation; completed ones are bright + connected.
function NovaSky({ state, dispatch, theme }) {
  const ach = window.NOVA.ACH;
  // Static-but-deterministic positions for nodes — laid out across 4 rows
  const positions = [
    // [x%, y%]
    [18, 18], [50, 12], [82, 22],   // top — attendance trio
    [12, 38], [38, 32], [62, 36], [88, 42],   // middle — quest trio
    [22, 58], [55, 56],               // lower — character
    [38, 80], [70, 76],               // bottom — items
  ];
  const lines = [
    [0, 1], [1, 2], [3, 4], [4, 5], [5, 6], [4, 7], [5, 8], [7, 9], [8, 10],
  ];

  return (
    <div style={{ paddingBottom: 96, color: theme.ink }}>
      <NovaTopBar theme={theme} state={state} />
      <div style={{ padding: '4px 18px 0' }}>
        <h2 style={{ fontFamily: "'Gowun Batang', serif", fontSize: 22, fontWeight: 700, margin: '0 0 4px' }}>나의 별자리</h2>
        <div style={{ fontSize: 11, color: theme.muted, marginBottom: 14 }}>
          작은 행동이 모여 별자리가 됩니다 · 완성된 별만 빛나요
        </div>

        {/* Constellation map */}
        <div style={{
          position: 'relative', aspectRatio: '1 / 1.05',
          background: `radial-gradient(ellipse at 50% 50%, ${theme.skySoft}55 0%, ${theme.bgDeep} 80%)`,
          border: `1px solid ${theme.line}`, borderRadius: 16,
          overflow: 'hidden', marginBottom: 16,
        }}>
          <window.NOVA_SCREENS_A.StarField theme={theme} density={40} />
          {/* Lines */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            pointerEvents: 'none',
          }}>
            {lines.map(([a, b], i) => {
              const A = positions[a], B = positions[b];
              const aDone = ach[a]?.state === 'COMPLETED' || ach[a]?.state === 'CLAIMABLE';
              const bDone = ach[b]?.state === 'COMPLETED' || ach[b]?.state === 'CLAIMABLE';
              const lit = aDone && bDone;
              return (
                <line key={i} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]}
                  stroke={lit ? theme.star : theme.line}
                  strokeWidth={lit ? 0.4 : 0.2}
                  strokeDasharray={lit ? 'none' : '0.6 0.8'}
                  opacity={lit ? 0.7 : 0.45}
                  vectorEffect="non-scaling-stroke" />
              );
            })}
          </svg>
          {/* Nodes */}
          {ach.map((a, i) => {
            const pos = positions[i];
            if (!pos) return null;
            const done = a.state === 'COMPLETED';
            const claim = a.state === 'CLAIMABLE';
            const prog = a.state === 'IN_PROGRESS';
            return (
              <button key={a.id} onClick={() => claim && dispatch({ type: 'CLAIM_ACH', id: a.id })}
                style={{
                  position: 'absolute',
                  left: `${pos[0]}%`, top: `${pos[1]}%`,
                  transform: 'translate(-50%, -50%)',
                  appearance: 'none', font: 'inherit',
                  background: 'transparent', border: 'none',
                  cursor: claim ? 'pointer' : 'default',
                  padding: 0,
                }}>
                <div style={{
                  width: claim ? 30 : done ? 26 : 18, height: claim ? 30 : done ? 26 : 18,
                  borderRadius: '50%',
                  background: done ? theme.star : claim ? theme.success : theme.cardSoft,
                  border: `1.5px solid ${done ? theme.star : claim ? theme.success : theme.muted}`,
                  boxShadow: done || claim ? `0 0 14px ${(done ? theme.star : theme.success)}aa` : 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: claim ? 16 : done ? 13 : 10,
                  color: done || claim ? theme.bgDeep : theme.muted,
                  fontFamily: 'Times, serif',
                  animation: claim ? 'nova-pulse 1.8s infinite ease-in-out' : undefined,
                }}>{a.icon}</div>
                {(done || claim) && (
                  <div style={{
                    position: 'absolute', left: '50%', top: '100%',
                    transform: 'translate(-50%, 6px)',
                    fontSize: 9, color: theme.ink, whiteSpace: 'nowrap',
                    fontFamily: "'Gowun Batang', serif",
                  }}>{a.title}</div>
                )}
              </button>
            );
          })}
        </div>

        {/* List */}
        <div style={{ fontSize: 10, color: theme.muted, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>업적 목록</div>
        {ach.map(a => (
          <div key={a.id} style={{
            background: theme.card, border: `1px solid ${theme.line}`,
            borderRadius: 10, padding: 12, marginBottom: 6,
            display: 'flex', alignItems: 'center', gap: 12,
            opacity: a.state === 'LOCKED' ? 0.5 : 1,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: a.state === 'COMPLETED' ? theme.star
                : a.state === 'CLAIMABLE' ? theme.success
                : theme.cardSoft,
              color: ['COMPLETED', 'CLAIMABLE'].includes(a.state) ? theme.bgDeep : theme.muted,
              border: `1px solid ${theme.line}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, fontFamily: 'Times, serif',
            }}>{a.icon}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: theme.ink, fontFamily: "'Gowun Batang', serif" }}>{a.title}</div>
              <div style={{ fontSize: 11, color: theme.muted }}>{a.desc}</div>
              {a.progress != null && a.state === 'IN_PROGRESS' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                  <div style={{ flex: 1, height: 4, background: theme.cardSoft, borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ width: `${(a.progress / a.target) * 100}%`, height: '100%', background: theme.sky }} />
                  </div>
                  <div style={{ fontSize: 10, color: theme.muted }}>{a.progress}/{a.target}</div>
                </div>
              )}
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 3, color: theme.star, fontWeight: 700, fontSize: 13, justifyContent: 'flex-end' }}>
                <window.NOVA_VISUAL.ShardIcon size={11} color={theme.star} line={theme.bgDeep} />+{a.reward}
              </div>
              {a.state === 'CLAIMABLE' && (
                <button onClick={() => dispatch({ type: 'CLAIM_ACH', id: a.id })} style={{
                  appearance: 'none', font: 'inherit', cursor: 'pointer',
                  padding: '4px 10px', fontSize: 10, fontWeight: 700,
                  background: theme.success, color: '#fff', border: 'none', borderRadius: 6,
                  marginTop: 4,
                }}>받기</button>
              )}
              {a.state === 'COMPLETED' && (
                <div style={{ fontSize: 10, color: theme.success, marginTop: 4 }}>완료</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ME / profile + attendance calendar ─────────────
function NovaMe({ state, dispatch, theme }) {
  const stage = window.NOVA.STAGES.find(s => state.level >= s.min && state.level <= s.max);
  const totalDone = state.cumDone || 12;

  // 5월 출석 데이터 (mock)
  const today = 12;
  const month = 5;
  const checked = [1, 2, 3, 5, 6, 7, 8, 10, 11, 12];
  const daysInMonth = 31;
  const firstWeekday = 5; // 5월 1일 = 금요일

  return (
    <div style={{ paddingBottom: 96, color: theme.ink }}>
      <NovaTopBar theme={theme} state={state} />
      <div style={{ padding: '4px 18px 0' }}>
        <h2 style={{ fontFamily: "'Gowun Batang', serif", fontSize: 22, fontWeight: 700, margin: '0 0 14px' }}>내 정보</h2>

        {/* Identity card */}
        <NCard theme={theme} padding={16} style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 70, height: 80,
            background: theme.cardSoft, borderRadius: 10,
            border: `1px solid ${theme.line}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
          }}>
            <window.NOVA_VISUAL.NovaCreature stage={stage.id} accessories={state.equipped} theme={theme} size={86} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: theme.ink, fontFamily: "'Gowun Batang', serif" }}>{state.name}</div>
            <div style={{ fontSize: 11, color: theme.muted, marginTop: 2 }}>{state.email}</div>
            <div style={{ marginTop: 6, display: 'inline-flex', alignItems: 'center', gap: 4,
              padding: '3px 8px', background: theme.cardSoft, border: `1px solid ${theme.line}`,
              color: theme.star, borderRadius: 999, fontSize: 10, fontWeight: 700 }}>
              ✦ LV.{state.level} · {stage.title}
            </div>
          </div>
          <button onClick={() => dispatch({ type: 'RENAME_PROMPT' })} style={{
            appearance: 'none', background: 'transparent', cursor: 'pointer',
            color: theme.muted, border: `1px solid ${theme.line}`, borderRadius: 6,
            padding: '4px 8px', fontSize: 10,
          }}>이름 변경</button>
        </NCard>

        {/* Stat tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 16 }}>
          {[
            { label: '연속 출석', value: state.streak || 4, suffix: '일' },
            { label: '누적 미션', value: totalDone, suffix: '회' },
            { label: '누적 별조각', value: state.totalShards, suffix: '✦' },
          ].map((s, i) => (
            <NCard key={i} theme={theme} padding={'12px 6px'} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: theme.ink, lineHeight: 1, fontFamily: "'Gowun Batang', serif" }}>
                {s.value}<span style={{ fontSize: 11, color: theme.muted, fontWeight: 500, marginLeft: 2 }}>{s.suffix}</span>
              </div>
              <div style={{ fontSize: 9, color: theme.muted, marginTop: 4, letterSpacing: 1 }}>{s.label}</div>
            </NCard>
          ))}
        </div>

        {/* Attendance calendar */}
        <div style={{ fontSize: 10, color: theme.muted, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>출석 캘린더 · 5월</div>
        <NCard theme={theme} padding={14} style={{ marginBottom: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 4 }}>
            {['일','월','화','수','목','금','토'].map((d, i) => (
              <div key={d} style={{ fontSize: 9, color: theme.muted, textAlign: 'center', letterSpacing: 1 }}>{d}</div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
            {Array.from({ length: firstWeekday }).map((_, i) => <div key={`b${i}`} />)}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const isChecked = checked.includes(day);
              const isToday = day === today;
              return (
                <div key={day} style={{
                  aspectRatio: '1', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, fontWeight: isChecked ? 700 : 500,
                  background: isChecked ? theme.star + '33' : 'transparent',
                  color: isChecked ? theme.star : isToday ? theme.ink : theme.muted,
                  border: isToday ? `1.5px solid ${theme.star}` : isChecked ? `1px solid ${theme.star}66` : 'none',
                  position: 'relative',
                }}>
                  {isChecked ? <window.NOVA_VISUAL.ShardIcon size={11} color={theme.star} line={theme.bgDeep} /> : day}
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 12, fontSize: 11, color: theme.muted, textAlign: 'center' }}>
            누적 <strong style={{ color: theme.ink }}>{state.streak || 4}일</strong> 연속 · 7일 채우면 <span style={{ color: theme.star }}>별조각 120</span>
          </div>
        </NCard>

        {/* Care log shortcut */}
        <NCard theme={theme} padding={14} style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8 }}>노바 상태</div>
          {[
            { l: '배고픔', v: state.care.hunger, hint: state.care.hunger > 70 ? '든든해 보여' : state.care.hunger > 30 ? '괜찮아 보여' : '배가 고픈 것 같아' },
            { l: '졸림',   v: state.care.sleepiness, hint: state.care.sleepiness > 70 ? '푹 쉬고 싶어 해' : state.care.sleepiness > 30 ? '조금 졸려 보여' : '눈이 말똥말똥해' },
            { l: '기분',   v: state.care.mood, hint: state.care.mood > 70 ? '반짝이고 있어' : state.care.mood > 30 ? '편안해 보여' : '조금 심심한가 봐' },
          ].map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <div style={{ fontSize: 11, color: theme.muted, width: 50 }}>{r.l}</div>
              <div style={{ flex: 1, height: 6, background: theme.cardSoft, borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ width: `${r.v}%`, height: '100%', background: r.v > 70 ? theme.success : r.v > 30 ? theme.star : theme.danger }} />
              </div>
              <div style={{ fontSize: 11, color: theme.inkSoft, minWidth: 110, textAlign: 'right' }}>{r.hint}</div>
            </div>
          ))}
        </NCard>

        <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
          <NButton theme={theme} ghost onClick={() => dispatch({ type: 'LOGOUT' })} style={{ flex: 1 }} size="sm">로그아웃</NButton>
          <NButton theme={theme} ghost onClick={() => dispatch({ type: 'RESET' })} style={{ flex: 1 }} size="sm">초기화</NButton>
        </div>
      </div>
    </div>
  );
}

// ─── MISSION FLOW MODAL ────────────────────────────
// Quest detail → photo upload → AI review → result + reward
function NovaMissionModal({ quest, state, theme, onClose, onComplete, forcedResult }) {
  const [step, setStep] = useNB('intro');  // intro → capture → reviewing → result
  const [photo, setPhoto] = useNB(null);
  const [result, setResult] = useNB(null);
  const fileRef = useNBR(null);

  function pickPhoto() {
    if (fileRef.current) fileRef.current.click();
  }

  function fakePhoto() {
    setPhoto({ kind: 'mock' });
    setStep('capture');
  }

  function startReview() {
    setStep('reviewing');
    setTimeout(() => {
      // Determine result
      let kind = 'pass';
      if (forcedResult) kind = forcedResult;
      else if (quest.force === 'review') kind = 'review';
      else if (quest.force === 'fail') kind = 'fail';
      const pool = window.NOVA.AI[kind];
      const pick = pool[Math.floor(Math.random() * pool.length)];
      setResult({ kind, ...pick });
      setStep('result');
    }, 1400);
  }

  function finish() {
    if (result.kind === 'pass') {
      onComplete({ quest, result: 'success' });
    } else if (result.kind === 'review') {
      onComplete({ quest, result: 'review' });
    } else {
      onComplete({ quest, result: 'fail' });
    }
  }

  function onFileChange(e) {
    const file = e.target.files && e.target.files[0];
    if (file) {
      setPhoto({ kind: 'real', url: URL.createObjectURL(file) });
      setStep('capture');
    }
  }

  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 50,
      background: 'rgba(0,0,0,0.6)',
      backdropFilter: 'blur(2px)',
      display: 'flex', alignItems: 'flex-end',
      animation: 'nova-fade 0.2s',
    }}>
      <div style={{
        width: '100%', maxHeight: '92%',
        background: theme.bg,
        borderTop: `1px solid ${theme.line}`,
        borderRadius: '20px 20px 0 0',
        padding: '14px 18px 22px',
        color: theme.ink,
        overflow: 'auto',
        animation: 'nova-slide-up 0.25s ease',
      }}>
        {/* drag handle */}
        <div style={{ width: 40, height: 4, background: theme.line, borderRadius: 2, margin: '0 auto 12px' }} />

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <div style={{
            width: 42, height: 42, borderRadius: 10,
            background: theme.card, border: `1px solid ${theme.line}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22,
          }}>{quest.emoji}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, color: theme.muted, letterSpacing: 1 }}>
              {quest.type === 'DAILY' ? '일일 퀘스트' : quest.type === 'GENERAL' ? '일반 퀘스트' : '시즌 퀘스트'}
            </div>
            <div style={{ fontFamily: "'Gowun Batang', serif", fontSize: 18, fontWeight: 700 }}>{quest.title}</div>
          </div>
          <button onClick={onClose} style={{
            appearance: 'none', background: 'transparent', border: 'none',
            color: theme.muted, fontSize: 22, cursor: 'pointer', padding: 0, lineHeight: 1,
          }}>×</button>
        </div>

        {/* Body by step */}
        {step === 'intro' && (
          <>
            <NCard theme={theme} padding={14} style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: theme.muted, letterSpacing: 1, marginBottom: 4 }}>판독 기준</div>
              <div style={{ fontSize: 13, lineHeight: 1.55 }}>{quest.hint}</div>
              {quest.detect && (
                <div style={{ marginTop: 8, display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                  {quest.detect.map(d => (
                    <span key={d} style={{
                      fontSize: 10, padding: '2px 7px',
                      background: theme.cardSoft, color: theme.inkSoft,
                      borderRadius: 999, border: `1px solid ${theme.line}`,
                    }}>{d}</span>
                  ))}
                </div>
              )}
            </NCard>
            <NCard theme={theme} padding={14} style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: theme.muted }}>성공 시 보상</div>
                <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: theme.star, display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'Gowun Batang', serif" }}>
                    <window.NOVA_VISUAL.ShardIcon size={16} color={theme.star} line={theme.bgDeep} /> +{quest.star}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: theme.success, fontFamily: "'Gowun Batang', serif" }}>EXP +{quest.exp}</div>
                </div>
              </div>
            </NCard>
            <NButton theme={theme} primary size="lg" onClick={pickPhoto} style={{ width: '100%', marginBottom: 8 }}>
              📷  사진 찍기 / 업로드
            </NButton>
            <NButton theme={theme} ghost onClick={fakePhoto} style={{ width: '100%' }} size="sm">
              샘플 사진으로 시뮬레이션
            </NButton>
            <input type="file" accept="image/*" ref={fileRef} onChange={onFileChange} style={{ display: 'none' }} />
          </>
        )}

        {step === 'capture' && (
          <>
            <div style={{
              width: '100%', aspectRatio: '4 / 3',
              background: photo?.url ? `center/cover no-repeat url(${photo.url})` : `repeating-linear-gradient(135deg, ${theme.cardSoft} 0 12px, ${theme.card} 12px 24px)`,
              borderRadius: 14, border: `1px solid ${theme.line}`,
              marginBottom: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: theme.muted, fontSize: 12,
              position: 'relative', overflow: 'hidden',
            }}>
              {!photo?.url && (
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 32 }}>{quest.emoji}</div>
                  <div style={{ marginTop: 8 }}>샘플 사진 · {quest.hint}</div>
                </div>
              )}
              <div style={{
                position: 'absolute', bottom: 8, left: 8,
                padding: '4px 8px', fontSize: 10,
                background: 'rgba(0,0,0,0.55)', color: '#fff',
                borderRadius: 6, letterSpacing: 1,
              }}>SAMPLE · 5月12日</div>
            </div>
            <div style={{ fontSize: 11, color: theme.muted, marginBottom: 12, textAlign: 'center' }}>
              사진을 AI가 판독해요 · 얼굴은 인식하지 않아요
            </div>
            <NButton theme={theme} primary size="lg" onClick={startReview} style={{ width: '100%', marginBottom: 8 }}>
              ✦  AI 판독 시작
            </NButton>
            <NButton theme={theme} ghost onClick={() => setStep('intro')} style={{ width: '100%' }} size="sm">
              다시 찍기
            </NButton>
          </>
        )}

        {step === 'reviewing' && (
          <div style={{ padding: '20px 0 30px', textAlign: 'center' }}>
            <div style={{ marginBottom: 18 }}>
              <window.NOVA_VISUAL.NovaCreature stage="HATCHLING" accessories={state.equipped} theme={theme} size={140} reaction="blink" />
            </div>
            <div style={{ fontFamily: "'Gowun Batang', serif", fontSize: 16, fontWeight: 700, marginBottom: 6 }}>
              노바가 사진을 살펴보고 있어요
            </div>
            <div style={{ fontSize: 11, color: theme.muted, marginBottom: 18 }}>
              AI가 환경 요소를 감지하는 중…
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
              {[0,1,2].map(i => (
                <div key={i} style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: theme.star,
                  animation: `nova-bounce 1.2s ${i * 0.15}s infinite ease-in-out`,
                }} />
              ))}
            </div>
          </div>
        )}

        {step === 'result' && result && (
          <NovaResult quest={quest} result={result} theme={theme} onFinish={finish} state={state} onRetry={() => { setStep('intro'); setResult(null); }} />
        )}
      </div>
    </div>
  );
}

function NovaResult({ quest, result, theme, onFinish, state, onRetry }) {
  const kind = result.kind;
  const titles = { pass: '인증 성공!', fail: '아직 부족해요', review: '관리자 검토 대기' };
  const colors = { pass: theme.star, fail: theme.danger, review: theme.sky };
  const messages = {
    pass: '별조각이 떨어졌어요',
    fail: '사진이 퀘스트와 맞지 않아요',
    review: '사진이 조금 애매해서 확인이 필요해요',
  };
  return (
    <div>
      <div style={{ textAlign: 'center', padding: '8px 0 12px' }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%', margin: '0 auto 12px',
          background: `radial-gradient(circle, ${colors[kind]}55, transparent 70%)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 40, color: colors[kind],
          animation: 'nova-pop 0.5s ease',
        }}>
          {kind === 'pass' ? '✦' : kind === 'fail' ? '✕' : '?'}
        </div>
        <div style={{ fontFamily: "'Gowun Batang', serif", fontSize: 22, fontWeight: 700, marginBottom: 4, color: colors[kind] }}>
          {titles[kind]}
        </div>
        <div style={{ fontSize: 12, color: theme.inkSoft }}>{messages[kind]}</div>
      </div>

      {/* AI structured response */}
      <NCard theme={theme} padding={14} style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <div style={{ fontSize: 10, color: theme.muted, letterSpacing: 2 }}>AI REVIEW</div>
          <div style={{ fontSize: 10, color: theme.muted }}>conf. {result.conf.toFixed(2)}</div>
        </div>
        <div style={{
          fontFamily: 'IBM Plex Mono, monospace', fontSize: 11,
          background: theme.bgDeep, color: theme.inkSoft,
          padding: 10, borderRadius: 8, lineHeight: 1.55,
          border: `1px solid ${theme.line}`,
        }}>
          {`{
  "result": "${kind === 'pass' ? 'PASS' : kind === 'fail' ? 'FAIL' : 'REVIEW_REQUIRED'}",
  "confidence": ${result.conf.toFixed(2)},
  "reason": "${result.reason}",
  "detectedElements": [${(quest.detect || []).map(d => `"${d}"`).join(', ')}],
  "riskLevel": "LOW"
}`}
        </div>
      </NCard>

      {/* Reward summary */}
      {kind === 'pass' && (
        <NCard theme={theme} padding={14} style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 10, color: theme.muted, letterSpacing: 2, marginBottom: 6 }}>지급된 보상</div>
          <div style={{ display: 'flex', justifyContent: 'space-around' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: theme.star, fontFamily: "'Gowun Batang', serif" }}>+{quest.star}</div>
              <div style={{ fontSize: 10, color: theme.muted }}>별조각</div>
            </div>
            <div style={{ width: 1, background: theme.line }} />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: theme.success, fontFamily: "'Gowun Batang', serif" }}>+{quest.exp}</div>
              <div style={{ fontSize: 10, color: theme.muted }}>EXP</div>
            </div>
          </div>
        </NCard>
      )}

      {kind === 'review' && (
        <div style={{
          padding: 12, marginBottom: 14,
          background: theme.skySoft + '44', color: theme.inkSoft,
          border: `1px solid ${theme.sky}55`, borderRadius: 10,
          fontSize: 12, lineHeight: 1.55,
        }}>
          관리자가 사진을 확인하고 별조각을 지급해드릴 거예요. 보통 24시간 안에 처리됩니다.
        </div>
      )}

      {kind === 'pass' ? (
        <NButton theme={theme} primary size="lg" onClick={onFinish} style={{ width: '100%' }}>
          노바에게 보여주기  →
        </NButton>
      ) : kind === 'review' ? (
        <NButton theme={theme} primary size="lg" onClick={onFinish} style={{ width: '100%' }}>
          알겠어요
        </NButton>
      ) : (
        <>
          <NButton theme={theme} primary size="lg" onClick={onRetry} style={{ width: '100%', marginBottom: 8 }}>
            다시 시도하기
          </NButton>
          <NButton theme={theme} ghost onClick={onFinish} style={{ width: '100%' }} size="sm">
            나중에 다시
          </NButton>
        </>
      )}
    </div>
  );
}

window.NOVA_SCREENS_B = {
  NovaShop, NovaSky, NovaMe, NovaMissionModal,
};

})();