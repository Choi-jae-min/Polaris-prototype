// v04-screens-core.jsx — home, mission card, mission Q&A, history, reject modal.

const { useState: useStateSC, useEffect: useEffectSC, useRef: useRefSC, useMemo: useMemoSC } = React;

function HomeScreen({ theme, state, currentMission, go, onPetCharacter, onCare, onCompleteMission, onRejectMission }) {
  const { CharacterStage } = window.P2_UI;
  const { PaperCard, StatBar, StarPill, PencilButton, TopBar, SpeechBubble } = window.V04UI;
  const ch = window.V04.CHARS.find(c => c.id === state.charId);
  const greet = window.V04.GREET[state.charId];
  const [petting, setPetting] = useStateSC(false);

  function pet() {
    setPetting(true);
    onPetCharacter && onPetCharacter();
    setTimeout(() => setPetting(false), 600);
  }

  return (
    <div style={{ width: '100%', height: '100%', background: theme.paper, color: theme.ink, display: 'flex', flexDirection: 'column', paddingBottom: 64 }}>
      <TopBar theme={theme}
        left={
          <div>
            <div style={{ fontFamily: "'Gaegu', sans-serif", fontSize: 22, color: theme.ink, fontWeight: 700, lineHeight: 1 }}>
              {state.charName} <span style={{ fontSize: 11, color: theme.muted, fontWeight: 500 }}>Lv.{state.level}</span>
            </div>
            <div style={{ fontSize: 11, color: theme.muted, marginTop: 2 }}>{ch.tagline}</div>
          </div>
        }
        right={
          <>
            <button onClick={() => go('notif')} style={{
              background: 'transparent', border: `1.5px solid ${theme.line}`, borderRadius: 999,
              padding: '5px 10px', fontSize: 13, fontFamily: "'Gowun Dodum', sans-serif",
              cursor: 'pointer', color: theme.ink, position: 'relative',
            }}>♪
              {state.unread > 0 && <span style={{
                position: 'absolute', top: -3, right: -3, width: 8, height: 8, borderRadius: 4,
                background: theme.accent, border: `1.5px solid ${theme.paper}`,
              }} />}
            </button>
            <StarPill theme={theme} value={state.stars} onClick={() => go('shop')} />
          </>
        }
      />

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 12px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* hero — character stage with bg + acc */}
        <PaperCard theme={theme} soft style={{ padding: 14, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div onClick={pet} style={{
            position: 'relative', cursor: 'pointer',
            width: 220, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center',
            animation: petting ? 'p2-wiggle 0.6s ease-in-out' : 'p2-float 3.6s ease-in-out infinite',
          }}>
            <CharacterStage charId={state.charId} theme={theme} size={200}
              bg={state.equipped.bg} acc={state.equipped.acc}
              status={window.V04.statusLabel(Math.min(state.statuses.hunger, state.statuses.fatigue, state.statuses.cleanliness))} />
            {petting && <div style={{
              position: 'absolute', top: 10, right: 24, fontSize: 22, color: theme.accent,
              animation: 'p2-pop 0.6s ease-out',
            }}>♡</div>}
          </div>
          <SpeechBubble theme={theme} style={{ marginTop: -6 }}>{greet}</SpeechBubble>
          {/* exp */}
          <div style={{ width: '100%', marginTop: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: theme.muted, marginBottom: 4 }}>
              <span>EXP</span>
              <span>{state.exp} / {nextExpFor(state.level)}</span>
            </div>
            <div style={{
              height: 6, background: theme.paper, border: `1px solid ${theme.line}`,
              borderRadius: 3, overflow: 'hidden',
            }}>
              <div style={{
                height: '100%', width: `${(state.exp / nextExpFor(state.level)) * 100}%`,
                background: theme.star, transition: 'width 320ms ease',
              }} />
            </div>
          </div>
        </PaperCard>

        {/* statuses 3 */}
        <PaperCard theme={theme} style={{ padding: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: theme.ink }}>{state.charName}의 상태</span>
            <button onClick={() => go('me')} style={{
              background: 'transparent', border: 'none', color: theme.inkSoft, cursor: 'pointer',
              fontSize: 11, fontFamily: "'Gowun Dodum', sans-serif",
            }}>돌봄 →</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <StatBar theme={theme} kind="hunger"      label="허기" value={state.statuses.hunger} />
            <StatBar theme={theme} kind="fatigue"     label="피로" value={state.statuses.fatigue} />
            <StatBar theme={theme} kind="cleanliness" label="청결" value={state.statuses.cleanliness} />
          </div>
        </PaperCard>

        {/* current mission card */}
        <MissionCard theme={theme} mission={currentMission} charId={state.charId}
          onComplete={onCompleteMission || (() => go('mission'))}
          onReject={onRejectMission || (() => go('mission'))} compact={false} />

        {/* quick row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          <QuickTile theme={theme} label="출석" sub={`${state.streak}일`} icon="✦" onClick={() => go('attend')} />
          <QuickTile theme={theme} label="업적" sub={state.unclaimed > 0 ? `+${state.unclaimed}` : '확인'} icon="✿" onClick={() => go('ach')} badge={state.unclaimed > 0} />
          <QuickTile theme={theme} label="상점" sub="아이템" icon="◇" onClick={() => go('shop')} />
          <QuickTile theme={theme} label="공유" sub="카드" icon="✎" onClick={() => go('share')} />
        </div>

        {/* today's mission summary */}
        <PaperCard theme={theme} soft>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 700 }}>오늘의 별조각</span>
            <button onClick={() => go('mission')} style={{
              background: 'transparent', border: 'none', color: theme.inkSoft, cursor: 'pointer',
              fontSize: 11, fontFamily: "'Gowun Dodum', sans-serif",
            }}>전체보기 →</button>
          </div>
          <div style={{ display: 'flex', gap: 14, alignItems: 'baseline' }}>
            <div>
              <div style={{ fontSize: 22, fontFamily: "'Gaegu', sans-serif", fontWeight: 700, color: theme.ink, lineHeight: 1 }}>
                {countByStatus(state, 'COMPLETED')}<span style={{ fontSize: 11, color: theme.muted, fontWeight: 500, marginLeft: 4 }}>완료</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 16, fontFamily: "'Gaegu', sans-serif", color: theme.inkSoft, lineHeight: 1 }}>
                {countByStatus(state, 'REJECTED')}<span style={{ fontSize: 11, color: theme.muted, marginLeft: 4 }}>거절</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 16, fontFamily: "'Gaegu', sans-serif", color: theme.inkSoft, lineHeight: 1 }}>
                {state.todaysOffers.length}<span style={{ fontSize: 11, color: theme.muted, marginLeft: 4 }}>제안 / 15</span>
              </div>
            </div>
          </div>
          <div style={{
            marginTop: 10, height: 5, background: theme.paper, border: `1px solid ${theme.line}`,
            borderRadius: 3, overflow: 'hidden',
          }}>
            <div style={{
              height: '100%', width: `${(state.todaysOffers.length / 15) * 100}%`,
              background: theme.success,
            }} />
          </div>
          <div style={{ fontSize: 10.5, color: theme.muted, marginTop: 4 }}>하루 최대 15개 제안 · 권장 3~5개 완료</div>
        </PaperCard>
      </div>
    </div>
  );
}

function QuickTile({ theme, label, sub, icon, onClick, badge }) {
  return (
    <button onClick={onClick} style={{
      background: theme.paperDeep, border: `1.5px solid ${theme.line}`, borderRadius: 12,
      padding: '10px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
      cursor: 'pointer', fontFamily: "'Gowun Dodum', sans-serif", color: theme.ink,
      position: 'relative',
    }}>
      <div style={{ fontSize: 20 }}>{icon}</div>
      <div style={{ fontSize: 11, fontWeight: 700 }}>{label}</div>
      <div style={{ fontSize: 10, color: theme.muted }}>{sub}</div>
      {badge && <span style={{
        position: 'absolute', top: 6, right: 8, width: 8, height: 8, borderRadius: 4,
        background: theme.accent,
      }} />}
    </button>
  );
}

function MissionCard({ theme, mission, charId, onComplete, onReject, compact }) {
  const { PaperCard, PencilButton, SpeechBubble } = window.V04UI;
  const { MissionIcon } = window.P2_UI;
  if (!mission) {
    return (
      <PaperCard theme={theme}>
        <div style={{ textAlign: 'center', padding: '12px 6px', color: theme.muted, fontSize: 13 }}>
          오늘의 미션을 모두 살펴봤어요. 내일 또 만나요.
        </div>
      </PaperCard>
    );
  }
  const phrase = mission.voice[charId] || mission.voice.nova;
  return (
    <PaperCard theme={theme} style={{ padding: 16 }}>
      <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
        <div style={{
          flex: '0 0 44px', width: 44, height: 44,
          background: theme.starSoft, border: `1.5px solid ${theme.line}`, borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <MissionIcon kind={mission.icon} theme={theme} size={24} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: theme.ink, fontFamily: "'Gaegu', sans-serif" }}>
            {mission.title}
          </div>
          <div style={{ fontSize: 11, color: theme.muted, marginTop: 2 }}>
            {mission.mins}분 · 난이도 {'★'.repeat(mission.diff)}{'☆'.repeat(3 - mission.diff)} · ✦ {mission.reward}
          </div>
        </div>
      </div>
      <SpeechBubble theme={theme} style={{ marginBottom: 14 }}>{phrase}</SpeechBubble>
      {!compact && (
        <div style={{ display: 'flex', gap: 8 }}>
          <PencilButton theme={theme} ghost onClick={onReject} style={{ flex: 1 }}>
            다른 미션 보기
          </PencilButton>
          <PencilButton theme={theme} primary onClick={onComplete} style={{ flex: 1.4 }}>
            해냈어요 ✦
          </PencilButton>
        </div>
      )}
    </PaperCard>
  );
}

// Mission screen: current card + today's stack
function MissionScreen({ theme, state, currentMission, go, onComplete, onReject }) {
  const { TopBar, StarPill, PaperCard, PencilButton, PaperDivider } = window.V04UI;
  const { MissionIcon } = window.P2_UI;

  const completed = state.todaysOffers.filter(o => o.status === 'COMPLETED');
  const rejected  = state.todaysOffers.filter(o => o.status === 'REJECTED');

  return (
    <div style={{ width: '100%', height: '100%', background: theme.paper, color: theme.ink, display: 'flex', flexDirection: 'column', paddingBottom: 64 }}>
      <TopBar theme={theme}
        left={<div style={{ fontFamily: "'Gaegu', sans-serif", fontSize: 22, color: theme.ink, fontWeight: 700 }}>오늘의 미션</div>}
        right={<StarPill theme={theme} value={state.stars} />}
      />

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 12px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <MissionCard theme={theme} mission={currentMission} charId={state.charId}
          onComplete={onComplete} onReject={onReject} />

        <PaperCard theme={theme} soft>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: 12, fontWeight: 700 }}>오늘 받은 미션</span>
            <span style={{ fontSize: 11, color: theme.muted }}>{state.todaysOffers.length} / 15</span>
          </div>
          <div style={{ fontSize: 10.5, color: theme.muted, marginTop: 4 }}>
            완료 {completed.length} · 거절 {rejected.length}
          </div>
        </PaperCard>

        {completed.length > 0 && (
          <>
            <PaperDivider theme={theme} label="✦ 완료" />
            {completed.map(o => (
              <StackRow key={o.key} theme={theme} offer={o} kind="done" />
            ))}
          </>
        )}

        {rejected.length > 0 && (
          <>
            <PaperDivider theme={theme} label="↶ 거절" />
            {rejected.map(o => (
              <StackRow key={o.key} theme={theme} offer={o} kind="rej" />
            ))}
          </>
        )}

        {completed.length === 0 && rejected.length === 0 && (
          <div style={{ textAlign: 'center', color: theme.muted, fontSize: 12, padding: '16px 0' }}>
            아직 완료한 미션이 없어요. 위의 미션부터 시작해봐요.
          </div>
        )}
      </div>
    </div>
  );
}

function StackRow({ theme, offer, kind }) {
  const { MissionIcon } = window.P2_UI;
  const dim = kind === 'rej';
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '10px 12px', background: theme.paper,
      border: `1.5px solid ${theme.line}`, borderRadius: 10,
      opacity: dim ? 0.68 : 1,
    }}>
      <div style={{
        width: 32, height: 32, flex: '0 0 32px',
        background: kind === 'done' ? theme.successSoft : theme.paperDeep,
        border: `1.5px solid ${theme.line}`, borderRadius: 8,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <MissionIcon kind={offer.icon} theme={theme} size={18} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: theme.ink,
          textDecoration: dim ? 'line-through' : 'none' }}>{offer.title}</div>
        <div style={{ fontSize: 10.5, color: theme.muted, marginTop: 1 }}>
          {kind === 'done' ? `+ ✦ ${offer.reward} · EXP ${offer.exp}` : `이유: ${offer.rejectReason || '—'}`}
        </div>
      </div>
    </div>
  );
}

// ── 2-question completion Q&A modal (PRD §7) ──────────
function CompleteQAModal({ theme, mission, charId, charName, onConfirm, onClose }) {
  const { CharacterStage } = window.P2_UI;
  const { PencilButton, PaperCard, SpeechBubble } = window.V04UI;
  // 0 = q1, 1 = q2, 2 = reaction
  const [step, setStep] = useStateSC(0);
  const [a1, setA1] = useStateSC('');
  const [a2, setA2] = useStateSC('');

  const reactPool = window.V04.COMPLETE_REACT[charId] || window.V04.COMPLETE_REACT.nova;
  const reaction = useMemoSC(() => reactPool[Math.floor(Math.random() * reactPool.length)], []);

  const q = step === 0 ? mission.q1 : step === 1 ? mission.q2 : null;
  const ans = step === 0 ? a1 : a2;
  const setAns = step === 0 ? setA1 : setA2;

  function next() {
    if (step === 0) setStep(1);
    else if (step === 1) setStep(2);
    else onConfirm({ q1: mission.q1, a1, q2: mission.q2, a2 });
  }

  return (
    <Overlay theme={theme}>
      <div style={{
        background: theme.paper, color: theme.ink,
        width: '88%', maxWidth: 340, maxHeight: '88%',
        border: `1.5px solid ${theme.line}`, borderRadius: 18,
        boxShadow: `0 2px 0 ${theme.paperEdge}, 0 16px 36px rgba(0,0,0,0.18)`,
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
        animation: 'p2-pop 220ms ease-out',
      }}>
        <div style={{ padding: '14px 16px 4px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: theme.muted, letterSpacing: 1 }}>
            {step < 2 ? `완료 질문 ${step + 1} / 2` : '캐릭터 반응'}
          </span>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: theme.muted, cursor: 'pointer', fontSize: 16 }}>×</button>
        </div>

        <div style={{ padding: '4px 16px 8px', display: 'flex', alignItems: 'flex-end', gap: 8 }}>
          <CharacterStage charId={charId} theme={theme} size={72} />
          <div style={{ flex: 1, paddingBottom: 6 }}>
            <SpeechBubble theme={theme}>
              {step < 2 ? q : reaction}
            </SpeechBubble>
          </div>
        </div>

        {step < 2 ? (
          <div style={{ padding: '4px 16px 12px' }}>
            <textarea
              value={ans}
              onChange={e => setAns(e.target.value.slice(0, 300))}
              placeholder="짧게 적어도 괜찮아요 (2자 이상)"
              rows={3}
              style={{
                width: '100%', resize: 'none', outline: 'none',
                background: theme.paperDeep, color: theme.ink,
                border: `1.5px solid ${theme.line}`, borderRadius: 10,
                padding: '10px 12px', fontSize: 14,
                fontFamily: "'Gowun Dodum', sans-serif",
              }}
            />
            <div style={{ textAlign: 'right', fontSize: 10.5, color: theme.muted, marginTop: 2 }}>
              {ans.length} / 300
            </div>
          </div>
        ) : (
          <div style={{ padding: '4px 16px 8px' }}>
            <PaperCard theme={theme} soft>
              <div style={{ fontSize: 11, color: theme.muted, fontWeight: 700 }}>오늘의 보상</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 6 }}>
                <span style={{ fontSize: 22, fontFamily: "'Gaegu', sans-serif", fontWeight: 700, color: theme.star }}>
                  +✦ {mission.reward}
                </span>
                <span style={{ fontSize: 13, color: theme.inkSoft }}>EXP +{mission.exp}</span>
              </div>
            </PaperCard>
          </div>
        )}

        <div style={{ padding: '8px 16px 16px', display: 'flex', gap: 8 }}>
          {step < 2 && step > 0 && (
            <PencilButton theme={theme} ghost onClick={() => setStep(step - 1)}>← 이전</PencilButton>
          )}
          <PencilButton theme={theme} primary onClick={next}
            disabled={step < 2 && ans.trim().length < 2}
            style={{ flex: 1 }}>
            {step === 0 ? '다음 질문으로 →' : step === 1 ? '완료하기 ✦' : '받기'}
          </PencilButton>
        </div>
      </div>
    </Overlay>
  );
}

function RejectModal({ theme, mission, charId, onConfirm, onClose }) {
  const { CharacterStage } = window.P2_UI;
  const { PencilButton, SpeechBubble } = window.V04UI;
  const [picked, setPicked] = useStateSC(null);
  const reasons = window.V04.REJECT_REASONS;
  const react = window.V04.REJECT_REACT[charId] || window.V04.REJECT_REACT.nova;
  return (
    <Overlay theme={theme}>
      <div style={{
        background: theme.paper, color: theme.ink,
        width: '88%', maxWidth: 340,
        border: `1.5px solid ${theme.line}`, borderRadius: 18,
        boxShadow: `0 2px 0 ${theme.paperEdge}, 0 16px 36px rgba(0,0,0,0.18)`,
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
        animation: 'p2-pop 220ms ease-out',
      }}>
        <div style={{ padding: '14px 16px 4px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: theme.muted, letterSpacing: 1 }}>다른 미션 받기</span>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: theme.muted, cursor: 'pointer', fontSize: 16 }}>×</button>
        </div>
        <div style={{ padding: '4px 16px 8px', display: 'flex', alignItems: 'flex-end', gap: 8 }}>
          <CharacterStage charId={charId} theme={theme} size={64} />
          <div style={{ flex: 1, paddingBottom: 4 }}>
            <SpeechBubble theme={theme}>{react}</SpeechBubble>
          </div>
        </div>
        <div style={{ padding: '4px 12px 8px', display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 280, overflowY: 'auto' }}>
          {reasons.map(r => (
            <button key={r} onClick={() => setPicked(r)} style={{
              background: picked === r ? theme.accentSoft : theme.paper,
              border: `1.5px solid ${picked === r ? theme.accent : theme.line}`,
              borderRadius: 10, padding: '10px 12px', textAlign: 'left',
              fontSize: 13, fontFamily: "'Gowun Dodum', sans-serif",
              color: theme.ink, cursor: 'pointer',
            }}>{r}</button>
          ))}
        </div>
        <div style={{ padding: '6px 16px 14px', display: 'flex', gap: 8 }}>
          <PencilButton theme={theme} ghost onClick={onClose}>취소</PencilButton>
          <PencilButton theme={theme} primary disabled={!picked} onClick={() => onConfirm(picked)} style={{ flex: 1 }}>
            다음 미션 받기 →
          </PencilButton>
        </div>
        <div style={{ padding: '0 16px 12px', fontSize: 10.5, color: theme.muted, textAlign: 'center' }}>
          거절은 실패가 아니에요. 별조각은 차감되지 않아요.
        </div>
      </div>
    </Overlay>
  );
}

function Overlay({ theme, children }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, background: 'rgba(20, 16, 8, 0.45)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 100, animation: 'p2-fade 200ms ease-out',
    }}>
      {children}
    </div>
  );
}

// ── helpers ────────────────────────
function nextExpFor(level) {
  const L = window.V04.LEVELS;
  const nextLv = L.find(l => l.lv === level + 1);
  const curLv = L.find(l => l.lv === level);
  if (!nextLv || !curLv) return 100;
  return nextLv.exp - curLv.exp;
}
function countByStatus(state, status) {
  return state.todaysOffers.filter(o => o.status === status).length;
}

window.V04Core = { HomeScreen, MissionScreen, MissionCard, CompleteQAModal, RejectModal, Overlay, nextExpFor };
