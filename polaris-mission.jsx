// polaris-mission.jsx — AI photo verification flow modal.
// 4 phases: intro → camera → scanning → result.

const { useState: useMState, useEffect: useMEffect, useRef: useMRef } = React;

function PolarisMissionFlow({ quest, state, theme, onClose, onComplete, forcedResult }) {
  const [phase, setPhase] = useMState('intro'); // intro | camera | scanning | success | fail
  const [scanProgress, setScanProgress] = useMState(0);
  const [keywords, setKeywords] = useMState([]);

  // simulate AI scan
  useMEffect(() => {
    if (phase !== 'scanning') return;
    const kws = makeKeywords(quest);
    let p = 0;
    const tick = setInterval(() => {
      p += 4 + Math.random() * 5;
      if (p >= 100) {
        p = 100;
        clearInterval(tick);
        setTimeout(() => {
          const outcome = forcedResult || quest.verify || 'success';
          setPhase(outcome);
        }, 380);
      }
      setScanProgress(p);
      // reveal keywords gradually
      const idx = Math.min(kws.length, Math.floor((p / 100) * (kws.length + 0.5)));
      setKeywords(kws.slice(0, idx));
    }, 90);
    return () => clearInterval(tick);
  }, [phase, quest, forcedResult]);

  const success = phase === 'success';
  const fail = phase === 'fail';
  const msgs = window.POLARIS.AI[success ? 'success' : 'fail'];

  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 100,
      background: 'rgba(20,18,12,0.55)',
      display: 'flex', alignItems: 'flex-end',
      animation: 'fade-in 0.2s ease',
    }}>
      <div style={{
        width: '100%', maxHeight: '92%',
        background: theme.paper, color: theme.ink,
        borderTop: `2px solid ${theme.ink}`,
        borderRadius: '14px 14px 0 0',
        boxShadow: '0 -10px 30px rgba(0,0,0,0.18)',
        padding: '14px 18px 22px',
        position: 'relative', overflow: 'hidden',
        animation: 'slide-up 0.25s ease',
      }}>
        {/* Drag handle */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 4 }}>
          <div style={{ width: 38, height: 4, borderRadius: 2, background: theme.line }} />
        </div>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 10, color: theme.muted, letterSpacing: 2 }}>
              {phase === 'intro' && 'MISSION'}
              {phase === 'camera' && 'CAMERA'}
              {phase === 'scanning' && 'AI VISION'}
              {(success || fail) && 'RESULT'}
            </div>
            <div style={{ fontSize: 17, fontWeight: 700 }}>{quest.title}</div>
          </div>
          <button onClick={onClose} style={{
            appearance: 'none', background: 'transparent', border: 'none', font: 'inherit',
            fontSize: 22, color: theme.muted, cursor: 'pointer', padding: 4,
          }}>×</button>
        </div>

        {/* INTRO */}
        {phase === 'intro' && (
          <IntroPhase quest={quest} theme={theme} onStart={() => setPhase('camera')} />
        )}

        {/* CAMERA */}
        {phase === 'camera' && (
          <CameraPhase quest={quest} theme={theme} onCapture={() => setPhase('scanning')} />
        )}

        {/* SCANNING */}
        {phase === 'scanning' && (
          <ScanPhase quest={quest} theme={theme} progress={scanProgress} keywords={keywords} />
        )}

        {/* SUCCESS / FAIL */}
        {(success || fail) && (
          <ResultPhase quest={quest} theme={theme} success={success} msgs={msgs} state={state}
            onRetry={() => { setPhase('camera'); setScanProgress(0); setKeywords([]); }}
            onDone={() => onComplete(quest)} />
        )}
      </div>
    </div>
  );
}

function makeKeywords(q) {
  const map = {
    q_bed:   ['침구', '베개', '정돈됨', '침대'],
    q_win:   ['창틀', '외부 풍경', '하늘'],
    q_water: ['컵', '액체', '투명함'],
    q_brush: ['칫솔', '치약', '욕실'],
    q_walk:  ['길', '풍경', '실외', '나무'],
    q_read:  ['책 페이지', '글자', '제본선'],
    q_diary: ['손글씨', '노트', '문장'],
    q_cook:  ['식기', '음식', '식탁'],
    q_gym:   ['운동기구', '실내', '근력'],
    q_bloom: ['꽃잎', '나무', '봄'],
    q_clean: ['정돈된 방', '바닥', '깨끗함'],
  };
  return map[q.id] || ['키워드 1', '키워드 2', '키워드 3'];
}

function IntroPhase({ quest, theme, onStart }) {
  const reward = quest.reward;
  return (
    <div>
      <div style={{
        background: '#fff', border: `1.5px solid ${theme.line}`, borderRadius: 10,
        padding: 14, marginBottom: 14,
        display: 'flex', alignItems: 'center', gap: 14,
      }}>
        <div style={{
          width: 60, height: 60, borderRadius: 10,
          background: theme.accent + '22', border: `1.5px solid ${theme.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 30,
        }}>{quest.emoji}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: theme.muted }}>{quest.en}</div>
          <div style={{ fontSize: 14, color: theme.ink, marginTop: 2 }}>{quest.hint}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 3, fontWeight: 700, color: theme.star }}>
            <window.ShardStar size={16} color={theme.star} line={theme.ink} />
            +{reward}
          </div>
          <div style={{ fontSize: 10, color: theme.muted, marginTop: 1 }}>별조각 보상</div>
        </div>
      </div>

      <div style={{ fontSize: 12, color: theme.muted, marginBottom: 12, padding: '0 4px' }}>
        <div style={{ marginBottom: 4 }}>💡 인증 팁</div>
        <div>· 핵심이 잘 보이도록 가까이 찍어주세요</div>
        <div>· 흔들리지 않게, 충분한 빛에서 촬영</div>
        <div>· 사진은 AI 판독에만 쓰이고 저장되지 않아요</div>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <window.POLARIS_SCREENS.SketchButton theme={theme} onClick={onStart} style={{ flex: 1 }}>나중에</window.POLARIS_SCREENS.SketchButton>
        <window.POLARIS_SCREENS.SketchButton theme={theme} primary onClick={onStart} style={{ flex: 2 }}>📷 사진 찍기</window.POLARIS_SCREENS.SketchButton>
      </div>
    </div>
  );
}

function CameraPhase({ quest, theme, onCapture }) {
  return (
    <div>
      <div style={{
        position: 'relative',
        background: '#0c0c0c',
        borderRadius: 10, overflow: 'hidden',
        border: `2px solid ${theme.ink}`,
        height: 280,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* Simulated viewfinder content — placeholder scene */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `
            radial-gradient(circle at 30% 40%, ${theme.accentSoft}cc 0%, transparent 50%),
            radial-gradient(circle at 70% 70%, ${theme.secondarySoft}99 0%, transparent 55%),
            linear-gradient(180deg, #2c2820 0%, #1a1612 100%)`,
        }} />
        {/* hand-drawn placeholder shape */}
        <div style={{
          position: 'absolute', top: '20%', left: '15%', right: '15%', bottom: '20%',
          border: '1.5px dashed rgba(255,255,255,0.35)', borderRadius: 8,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'rgba(255,255,255,0.55)', fontSize: 11, fontFamily: 'monospace',
        }}>
          [ {quest.hint} ]
        </div>
        {/* viewfinder marks */}
        {['tl','tr','bl','br'].map(p => (
          <div key={p} style={{
            position: 'absolute', width: 24, height: 24,
            top: p[0] === 't' ? 12 : 'auto', bottom: p[0] === 'b' ? 12 : 'auto',
            left: p[1] === 'l' ? 12 : 'auto', right: p[1] === 'r' ? 12 : 'auto',
            borderTop: p[0] === 't' ? '2px solid #fff' : 'none',
            borderBottom: p[0] === 'b' ? '2px solid #fff' : 'none',
            borderLeft: p[1] === 'l' ? '2px solid #fff' : 'none',
            borderRight: p[1] === 'r' ? '2px solid #fff' : 'none',
          }} />
        ))}
        {/* Title overlay */}
        <div style={{
          position: 'absolute', top: 14, left: 14, right: 14,
          color: '#fff', fontSize: 12, textAlign: 'center', letterSpacing: 1, opacity: 0.85,
        }}>찍을 대상 · <strong>{quest.title}</strong></div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, marginTop: 16 }}>
        <button style={{
          appearance: 'none', background: 'transparent', border: 'none', font: 'inherit',
          color: theme.muted, fontSize: 12, cursor: 'pointer',
        }}>📁 앨범</button>
        <button onClick={onCapture} style={{
          appearance: 'none', cursor: 'pointer',
          width: 68, height: 68, borderRadius: '50%',
          background: '#fff', border: `4px solid ${theme.ink}`,
          boxShadow: `inset 0 0 0 3px ${theme.paper}, 0 0 0 0 transparent`,
        }} aria-label="촬영" />
        <button style={{
          appearance: 'none', background: 'transparent', border: 'none', font: 'inherit',
          color: theme.muted, fontSize: 12, cursor: 'pointer',
        }}>↺ 전환</button>
      </div>
    </div>
  );
}

function ScanPhase({ quest, theme, progress, keywords }) {
  return (
    <div>
      <div style={{
        position: 'relative',
        background: '#0c0c0c',
        borderRadius: 10, overflow: 'hidden',
        border: `2px solid ${theme.ink}`,
        height: 220,
      }}>
        {/* simulated photo */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `
            radial-gradient(circle at 30% 40%, ${theme.accentSoft}cc 0%, transparent 50%),
            radial-gradient(circle at 70% 70%, ${theme.secondarySoft}99 0%, transparent 55%),
            linear-gradient(180deg, #2c2820 0%, #1a1612 100%)`,
        }} />
        {/* scan line */}
        <div style={{
          position: 'absolute', left: 0, right: 0, top: `${progress}%`,
          height: 2, background: theme.star,
          boxShadow: `0 0 16px ${theme.star}, 0 0 6px ${theme.star}`,
        }} />
        {/* grid overlay */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.18,
          backgroundImage: `linear-gradient(${theme.star} 1px, transparent 1px),
                            linear-gradient(90deg, ${theme.star} 1px, transparent 1px)`,
          backgroundSize: '24px 24px' }} />
        {/* corner brackets that pulse */}
        {['tl','tr','bl','br'].map(p => (
          <div key={p} style={{
            position: 'absolute', width: 24, height: 24,
            top: p[0] === 't' ? 12 : 'auto', bottom: p[0] === 'b' ? 12 : 'auto',
            left: p[1] === 'l' ? 12 : 'auto', right: p[1] === 'r' ? 12 : 'auto',
            borderTop: p[0] === 't' ? `2px solid ${theme.star}` : 'none',
            borderBottom: p[0] === 'b' ? `2px solid ${theme.star}` : 'none',
            borderLeft: p[1] === 'l' ? `2px solid ${theme.star}` : 'none',
            borderRight: p[1] === 'r' ? `2px solid ${theme.star}` : 'none',
            animation: 'bracket-pulse 0.8s ease-in-out infinite',
          }} />
        ))}
      </div>

      <div style={{ marginTop: 14, padding: '0 2px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: theme.muted, marginBottom: 6, letterSpacing: 1 }}>
          <span>AI 판독중...</span>
          <span style={{ fontWeight: 700, color: theme.ink }}>{Math.round(progress)}%</span>
        </div>
        <div style={{ height: 6, background: theme.paperDeep, borderRadius: 3, border: `1px solid ${theme.ink}`, overflow: 'hidden' }}>
          <div style={{ width: `${progress}%`, height: '100%', background: theme.accent, transition: 'width 0.1s linear' }} />
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12, minHeight: 30 }}>
          {keywords.map((k, i) => (
            <span key={i} style={{
              fontSize: 11, padding: '4px 10px',
              background: theme.successSoft, color: theme.success, fontWeight: 600,
              border: `1px solid ${theme.success}66`, borderRadius: 999,
              animation: 'pop 0.25s ease',
            }}>✓ {k}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ResultPhase({ quest, theme, success, msgs, state, onRetry, onDone }) {
  return (
    <div style={{ position: 'relative' }}>
      {success && <ShardConfetti theme={theme} />}

      <div style={{
        background: success ? theme.successSoft : theme.accentSoft,
        border: `1.5px solid ${success ? theme.success : theme.accent}`,
        borderRadius: 10, padding: 16, marginBottom: 14,
        textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          width: 64, height: 64, borderRadius: '50%',
          background: success ? theme.success : theme.accent, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 32, fontWeight: 700, margin: '0 auto 10px',
          border: `2px solid ${theme.ink}`,
          animation: 'pop 0.45s ease',
        }}>
          {success ? '✦' : '⌒'}
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, color: theme.ink, marginBottom: 4 }}>{msgs[0]}</div>
        <div style={{ fontSize: 12, color: theme.inkSoft }}>{msgs[1]}</div>

        {success && (
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            marginTop: 14, padding: '6px 14px',
            background: '#fff', border: `1.5px solid ${theme.ink}`,
            borderRadius: 999, fontWeight: 700,
            boxShadow: `2px 2px 0 ${theme.ink}`,
          }}>
            <window.ShardStar size={18} color={theme.star} line={theme.ink} spin />
            +{quest.reward} 별조각 획득
          </div>
        )}
      </div>

      {success && (
        <div style={{
          background: '#fff', border: `1.5px solid ${theme.line}`, borderRadius: 8,
          padding: 12, marginBottom: 14, fontSize: 12, color: theme.inkSoft,
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, color: theme.ink, marginBottom: 2 }}>업적이 갱신되었어요</div>
            <div>{msgs[2]}</div>
          </div>
          <div style={{ fontSize: 10, color: theme.accent, fontWeight: 700, letterSpacing: 1 }}>+1</div>
        </div>
      )}

      <div style={{ display: 'flex', gap: 8 }}>
        {!success && (
          <window.POLARIS_SCREENS.SketchButton theme={theme} onClick={onRetry} style={{ flex: 1 }}>다시 찍기</window.POLARIS_SCREENS.SketchButton>
        )}
        <window.POLARIS_SCREENS.SketchButton theme={theme} primary onClick={onDone} style={{ flex: success ? 1 : 1 }}>
          {success ? '좋아! 닫기' : '나중에'}
        </window.POLARIS_SCREENS.SketchButton>
      </div>
    </div>
  );
}

// Falling star shards on success
function ShardConfetti({ theme }) {
  const parts = React.useMemo(() => Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: 5 + Math.random() * 90,
    delay: Math.random() * 0.4,
    dur: 1.1 + Math.random() * 0.9,
    size: 10 + Math.random() * 10,
    rot: Math.random() * 360,
    color: i % 3 === 0 ? theme.accent : i % 3 === 1 ? theme.star : theme.success,
  })), []);
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {parts.map(p => (
        <div key={p.id} style={{
          position: 'absolute', top: -20, left: `${p.left}%`,
          width: p.size, height: p.size,
          animation: `shard-fall ${p.dur}s ${p.delay}s ease-in forwards`,
          transform: `rotate(${p.rot}deg)`,
        }}>
          <window.ShardStar size={p.size} color={p.color} line={theme.ink} />
        </div>
      ))}
    </div>
  );
}

window.PolarisMissionFlow = PolarisMissionFlow;
