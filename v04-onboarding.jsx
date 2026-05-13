// v04-onboarding.jsx — login, character select, name, 9-question survey.

const { useState: useStateOB, useMemo: useMemoOB, useEffect: useEffectOB } = React;

function LoginScreen({ theme, onLogin }) {
  const { PencilButton, PaperDivider } = window.V04UI;
  return (
    <div style={{
      width: '100%', height: '100%', background: theme.paper, color: theme.ink,
      display: 'flex', flexDirection: 'column', padding: '40px 24px 36px',
      fontFamily: "'Gowun Dodum', sans-serif",
    }}>
      {/* big logo area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
        {/* hand-drawn polaris star */}
        <svg width="120" height="120" viewBox="0 0 120 120">
          <g fill="none" stroke={theme.ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
            <path d="M60 14 L70 50 L106 60 L70 70 L60 106 L50 70 L14 60 L50 50 Z" fill={theme.starSoft} />
          </g>
          <circle cx="60" cy="60" r="6" fill={theme.star} stroke={theme.ink} strokeWidth="1.4" />
          <g fill={theme.star} opacity="0.6">
            <circle cx="22" cy="22" r="2" />
            <circle cx="100" cy="30" r="1.6" />
            <circle cx="100" cy="92" r="1.6" />
            <circle cx="24" cy="96" r="1.4" />
          </g>
        </svg>
        <div style={{ fontFamily: "'Gaegu', sans-serif", fontSize: 40, lineHeight: 1, color: theme.ink, fontWeight: 700 }}>
          Polaris
        </div>
        <div style={{ fontSize: 14, color: theme.inkSoft, letterSpacing: 0.3 }}>
          당신의 일상이 별이 되는 곳
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
        <PencilButton theme={theme} primary onClick={onLogin} style={{ width: '100%' }}>
          ✦ 시작하기 (카카오)
        </PencilButton>
        <PencilButton theme={theme} onClick={onLogin} style={{ width: '100%' }}>
          이메일로 계속하기
        </PencilButton>
        <PaperDivider theme={theme} label="또는" />
        <PencilButton theme={theme} ghost onClick={onLogin} style={{ width: '100%' }}>
          비회원으로 둘러보기
        </PencilButton>
        <div style={{ fontSize: 10.5, color: theme.muted, textAlign: 'center', marginTop: 4, lineHeight: 1.5 }}>
          가입 시 이용약관 및 개인정보 처리방침에 동의한 것으로 간주합니다.
        </div>
      </div>
    </div>
  );
}

function SelectScreen({ theme, onSelect }) {
  const { CharacterStage } = window.P2_UI;
  const { PaperCard, PencilButton, TopBar } = window.V04UI;
  const [picked, setPicked] = useStateOB('nova');
  const chars = window.V04.CHARS;
  return (
    <div style={{ width: '100%', height: '100%', background: theme.paper, color: theme.ink, display: 'flex', flexDirection: 'column' }}>
      <TopBar theme={theme} title="별친구 고르기" sub="누구와 오늘을 함께 보낼까?" />

      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 16px 12px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {chars.map(c => {
          const active = picked === c.id;
          return (
            <PaperCard key={c.id} theme={theme} soft={!active}
              onClick={() => setPicked(c.id)}
              style={{
                cursor: 'pointer', display: 'flex', gap: 12,
                border: `1.5px solid ${active ? theme.accent : theme.line}`,
                outline: active ? `3px solid ${theme.accentSoft}` : 'none',
                outlineOffset: -1,
              }}>
              <div style={{
                width: 90, height: 90, flex: '0 0 90px',
                background: theme.paper, border: `1.5px solid ${theme.line}`, borderRadius: 12,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <CharacterStage charId={c.id} theme={theme} size={84} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                  <div style={{ fontFamily: "'Gaegu', sans-serif", fontSize: 22, color: theme.ink, fontWeight: 700 }}>{c.name}</div>
                  <div style={{ fontSize: 10, color: theme.muted }}>{c.en}</div>
                </div>
                <div style={{ fontSize: 11.5, color: theme.muted, marginBottom: 4 }}>{c.tagline}</div>
                <div style={{ fontSize: 12, color: theme.inkSoft, lineHeight: 1.45 }}>{c.intro}</div>
                <div style={{ marginTop: 6, display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                  {c.keywords.map(k => (
                    <span key={k} style={{
                      fontSize: 10, padding: '2px 7px', border: `1px solid ${theme.line}`,
                      borderRadius: 999, color: theme.inkSoft, background: theme.paper,
                    }}>{k}</span>
                  ))}
                </div>
              </div>
            </PaperCard>
          );
        })}
      </div>

      <div style={{ padding: 16, borderTop: `1.5px solid ${theme.line}` }}>
        <PencilButton theme={theme} primary onClick={() => onSelect(picked)} style={{ width: '100%' }}>
          이 친구와 시작할래요 ✦
        </PencilButton>
      </div>
    </div>
  );
}

function NameScreen({ theme, charId, onDone, onBack }) {
  const { CharacterStage } = window.P2_UI;
  const { PencilButton, TopBar, SpeechBubble } = window.V04UI;
  const ch = window.V04.CHARS.find(c => c.id === charId);
  const [name, setName] = useStateOB(ch.name);
  const ok = name.trim().length >= 1 && name.trim().length <= 10;
  const bubble = {
    nova:  '이름... 정해주면 더 기뻐할 것 같아.',
    mumu:  '무... 이름?',
    jjori: '코드네임 부탁함. 짧을수록 좋음.',
  }[charId];
  return (
    <div style={{ width: '100%', height: '100%', background: theme.paper, color: theme.ink, display: 'flex', flexDirection: 'column' }}>
      <TopBar theme={theme} title="이름 지어주기" sub="1~10자, 언제든 바꿀 수 있어요" />

      <div style={{ flex: 1, padding: '8px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
        <CharacterStage charId={charId} theme={theme} size={160} />
        <SpeechBubble theme={theme}>{bubble}</SpeechBubble>

        <div style={{ width: '100%', marginTop: 6 }}>
          <input
            value={name}
            maxLength={10}
            onChange={e => setName(e.target.value)}
            placeholder="이름을 적어주세요"
            style={{
              width: '100%', padding: '14px 16px',
              background: theme.paper, color: theme.ink,
              border: `1.5px solid ${theme.line}`, borderRadius: 12,
              fontSize: 18, fontFamily: "'Gowun Dodum', sans-serif",
              textAlign: 'center', outline: 'none',
              boxShadow: `0 1px 0 ${theme.paperEdge}`,
            }}
          />
          <div style={{ textAlign: 'right', fontSize: 11, color: theme.muted, marginTop: 4 }}>
            {name.trim().length}/10
          </div>
        </div>
      </div>

      <div style={{ padding: 16, borderTop: `1.5px solid ${theme.line}`, display: 'flex', gap: 8 }}>
        {onBack && <PencilButton theme={theme} ghost onClick={onBack}>← 뒤로</PencilButton>}
        <PencilButton theme={theme} primary disabled={!ok} onClick={() => onDone(name.trim())} style={{ flex: 1 }}>
          {ok ? `${name.trim()}와 함께 시작할래요` : '이름을 적어주세요'}
        </PencilButton>
      </div>
    </div>
  );
}

// ── 9-question conversational survey ─────────────────────
function SurveyScreen({ theme, charId, charName, onComplete, onBack }) {
  const { CharacterStage } = window.P2_UI;
  const { PencilButton, TopBar, SpeechBubble, PaperCard } = window.V04UI;
  const survey = window.V04.SURVEY;
  const [idx, setIdx] = useStateOB(0);
  const [answers, setAnswers] = useStateOB({});

  const q = survey[idx];
  const bubble = q.bubble[charId] || q.bubble.nova;
  const intro = idx === 0;
  const progress = ((idx) / survey.length) * 100;

  function pick(v) {
    const next = { ...answers, [q.code]: v };
    setAnswers(next);
    setTimeout(() => {
      if (idx + 1 >= survey.length) {
        onComplete(next);
      } else {
        setIdx(idx + 1);
      }
    }, 250);
  }

  return (
    <div style={{ width: '100%', height: '100%', background: theme.paper, color: theme.ink, display: 'flex', flexDirection: 'column' }}>
      <TopBar theme={theme}
        left={<button onClick={() => idx > 0 ? setIdx(idx - 1) : onBack && onBack()} style={{
          background: 'transparent', border: 'none', color: theme.inkSoft, cursor: 'pointer',
          fontSize: 14, padding: 2, fontFamily: "'Gowun Dodum', sans-serif",
        }}>← 뒤로</button>}
        right={<span style={{ fontSize: 11, color: theme.muted }}>{idx + 1} / {survey.length}</span>}
      />

      {/* progress strip */}
      <div style={{ height: 4, background: theme.paperDeep, margin: '0 16px 12px', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${progress + (100 / survey.length)}%`, background: theme.accent, transition: 'width 280ms ease' }} />
      </div>

      <div style={{ padding: '4px 18px 12px', display: 'flex', alignItems: 'flex-end', gap: 10 }}>
        <div style={{ flexShrink: 0 }}>
          <CharacterStage charId={charId} theme={theme} size={88} />
        </div>
        <div style={{ flex: 1, paddingBottom: 8 }}>
          <SpeechBubble theme={theme}>{intro && charName ? `${charName}, ${bubble}` : bubble}</SpeechBubble>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 16px 12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {q.options.map(opt => {
          const picked = answers[q.code] === opt.value;
          return (
            <button key={opt.value} onClick={() => pick(opt.value)} style={{
              background: picked ? theme.accentSoft : theme.paper,
              color: theme.ink,
              border: `1.5px solid ${picked ? theme.accent : theme.line}`,
              borderRadius: 12, padding: '14px 16px', textAlign: 'left',
              fontSize: 14, fontFamily: "'Gowun Dodum', sans-serif",
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
              boxShadow: `0 1px 0 ${theme.paperEdge}`,
            }}>
              <span style={{
                width: 18, height: 18, borderRadius: 9,
                border: `1.5px solid ${picked ? theme.accent : theme.line}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: picked ? theme.accent : 'transparent',
                color: '#fff', fontSize: 11,
              }}>{picked ? '✓' : ''}</span>
              <span style={{ flex: 1 }}>{opt.label}</span>
            </button>
          );
        })}
      </div>

      <div style={{ padding: '10px 16px 14px', borderTop: `1.5px solid ${theme.line}` }}>
        <div style={{ fontSize: 11, color: theme.muted, textAlign: 'center', lineHeight: 1.5 }}>
          답변은 평가에 쓰지 않아요. 미션을 더 잘 골라주는 데만 사용해요.
        </div>
      </div>
    </div>
  );
}

window.V04Onboarding = { LoginScreen, SelectScreen, NameScreen, SurveyScreen };
