// Pixel prototype — mission flow + shop + achievements + me
(function() {
  const { useState, useEffect, useRef } = React;
  const { Character, PixelIcon, ItemThumb, HAT_OVERLAYS, FACE_OVERLAYS, BODY_OVERLAYS } = window.PixelChar;
  const { PixBtn, PixCard, Bar, StarCount, SectionLabel, CornerBrackets } = window.PixelScreens1;
  const D = window.PixelData;

  // ── MISSION DETAIL ──────────────────────────────────────────────
  function MissionDetailScreen({ theme, mission, onBack, onSubmit }) {
    return (
      <div style={{ padding: 14, display:'flex', flexDirection:'column', gap: 12, overflowY:'auto', height:'100%' }}>
        <div style={{ display:'flex', alignItems:'center', gap: 8 }}>
          <button onClick={onBack} style={{
            background:'transparent', border:`2px solid ${theme.ink}`, color: theme.ink,
            padding:'4px 10px', fontFamily:'Press Start 2P, monospace', fontSize: 9, cursor:'pointer',
          }}>◀ BACK</button>
          <div style={{ fontFamily:'Press Start 2P, monospace', fontSize: 11, color: theme.ink }}>MISSION</div>
        </div>

        <div style={{
          padding: 16, background: theme.lcdDark, color: theme.lcd,
          border: `2px solid ${theme.ink}`, boxShadow: `3px 3px 0 0 ${theme.ink}`,
          position:'relative',
        }}>
          <CornerBrackets theme={theme}/>
          <div style={{ display:'flex', alignItems:'center', gap: 10 }}>
            <div style={{
              width: 48, height: 48, background: theme.ink,
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>
              <PixelIcon name={mission.icon} color={theme.lcd} scale={3}/>
            </div>
            <div>
              <div style={{ fontFamily:'DotGothic16, monospace', fontSize: 16 }}>{mission.title}</div>
              <div style={{ fontFamily:'Press Start 2P, monospace', fontSize: 10, marginTop: 4 }}>+{mission.reward}★ · {mission.type}</div>
            </div>
          </div>
        </div>

        <PixCard theme={theme}>
          <SectionLabel theme={theme}>설명</SectionLabel>
          <div style={{ marginTop: 6, fontSize: 13, color: theme.ink, fontFamily:'DotGothic16, monospace', lineHeight: 1.5 }}>
            {mission.desc}
          </div>
        </PixCard>

        <PixCard theme={theme}>
          <SectionLabel theme={theme}>인증 방법</SectionLabel>
          <div style={{ marginTop: 6, fontSize: 12, color: theme.ink, lineHeight: 1.5 }}>
            사진을 1장 업로드하면 AI가 미션 조건을 확인해요. 결과가 애매할 때만 다시 찍어주세요.
          </div>
        </PixCard>

        <PixBtn theme={theme} primary full onClick={onSubmit}>📷 사진 업로드</PixBtn>
        <div style={{ textAlign:'center', fontSize: 11, color: theme.ink, opacity: 0.6 }}>
          괜찮아요. 천천히 해도 돼요.
        </div>
      </div>
    );
  }

  // ── CAMERA + UPLOAD ─────────────────────────────────────────────
  function CameraScreen({ theme, mission, onBack, onShot }) {
    const [scanY, setScanY] = useState(0);
    useEffect(() => {
      const i = setInterval(() => setScanY(y => (y + 4) % 200), 40);
      return () => clearInterval(i);
    }, []);
    return (
      <div style={{ padding: 14, display:'flex', flexDirection:'column', gap: 10, height:'100%' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <button onClick={onBack} style={{
            background:'transparent', border:`2px solid ${theme.ink}`, color: theme.ink,
            padding:'4px 10px', fontFamily:'Press Start 2P, monospace', fontSize: 9, cursor:'pointer',
          }}>◀ BACK</button>
          <div style={{ fontFamily:'Press Start 2P, monospace', fontSize: 11, color: theme.ink }}>CAPTURE</div>
          <div style={{ width: 60 }}/>
        </div>
        <div style={{ fontSize: 12, color: theme.ink, fontFamily:'DotGothic16, monospace' }}>
          {mission.title}
        </div>

        {/* viewfinder */}
        <div style={{
          flex: 1, background: theme.lcdDark, border: `3px solid ${theme.ink}`,
          position:'relative', overflow:'hidden',
        }}>
          <CornerBrackets theme={theme}/>
          {/* fake scene */}
          <div style={{ position:'absolute', inset: 16, display:'flex', alignItems:'center', justifyContent:'center' }}>
            <div style={{
              width: '70%', height: '60%',
              background: `repeating-linear-gradient(45deg, ${theme.lcd}33 0 8px, ${theme.lcd}00 8px 16px)`,
              border: `2px dashed ${theme.lcd}88`,
              display:'flex', alignItems:'center', justifyContent:'center',
              color: theme.lcd, fontFamily:'Press Start 2P, monospace', fontSize: 9,
            }}>[ PREVIEW ]</div>
          </div>
          {/* scanline */}
          <div style={{
            position:'absolute', left: 0, right: 0, top: `${scanY}px`,
            height: 2, background: theme.accentBtnC, opacity: 0.6,
          }}/>
          {/* hud */}
          <div style={{
            position:'absolute', top: 8, left: 8, fontSize: 9,
            color: theme.lcd, fontFamily:'Press Start 2P, monospace',
          }}>REC ●</div>
          <div style={{
            position:'absolute', bottom: 8, right: 8, fontSize: 9,
            color: theme.lcd, fontFamily:'Press Start 2P, monospace',
          }}>1/250s f2.8</div>
        </div>

        <div style={{ display:'flex', gap: 6 }}>
          <PixBtn theme={theme} onClick={onBack} full>다시</PixBtn>
          <PixBtn theme={theme} primary onClick={onShot} full color={theme.accentBtn} style={{ color: theme.lcd }}>● SHOT</PixBtn>
        </div>
      </div>
    );
  }

  // ── AI SCAN ─────────────────────────────────────────────────────
  function ScanScreen({ theme, mission }) {
    const [dots, setDots] = useState('');
    const [pct, setPct] = useState(0);
    useEffect(() => {
      const i = setInterval(() => setDots(d => d.length >= 3 ? '' : d + '.'), 300);
      const j = setInterval(() => setPct(p => Math.min(100, p + 7)), 90);
      return () => { clearInterval(i); clearInterval(j); };
    }, []);
    return (
      <div style={{ padding: 14, display:'flex', flexDirection:'column', gap: 12, height:'100%' }}>
        <div style={{ fontFamily:'Press Start 2P, monospace', fontSize: 11, color: theme.ink, textAlign:'center', marginTop: 18 }}>
          AI · ANALYZING
        </div>

        <div style={{
          margin: '24px 0', display:'flex', justifyContent:'center', alignItems:'center',
          height: 160, position:'relative',
        }}>
          <div className="pix-pulse">
            <Character theme={theme} scale={6} mood="scan"/>
          </div>
          {[...Array(8)].map((_, i) => (
            <div key={i} className="pix-scan-dot" style={{
              position:'absolute', width: 6, height: 6, background: theme.accentBtnC,
              left: `${50 + Math.cos(i*Math.PI/4) * 35}%`,
              top: `${50 + Math.sin(i*Math.PI/4) * 35}%`,
              animationDelay: `${i*0.1}s`,
            }}/>
          ))}
        </div>

        <PixCard theme={theme}>
          <div style={{ fontSize: 12, color: theme.ink, fontFamily:'DotGothic16, monospace', marginBottom: 8 }}>
            사진을 확인하고 있어요{dots}
          </div>
          <Bar value={pct} max={100} theme={theme} color={theme.accentBtnB} />
          <div style={{ marginTop: 4, fontSize: 10, color: theme.ink, opacity: 0.7, fontFamily:'Press Start 2P, monospace' }}>{pct}%</div>
        </PixCard>

        <div style={{ fontSize: 11, color: theme.ink, opacity: 0.6, textAlign:'center', fontFamily:'DotGothic16, monospace' }}>
          잠시만 기다려주세요 · {mission.title}
        </div>
      </div>
    );
  }

  // ── RESULT — SUCCESS ─────────────────────────────────────────────
  function ResultSuccessScreen({ theme, mission, stars, onNext, onShop }) {
    return (
      <div style={{ padding: 14, display:'flex', flexDirection:'column', gap: 12, height:'100%', position:'relative', overflow:'hidden' }}>
        {/* star rain */}
        {[...Array(14)].map((_, i) => (
          <div key={i} className="pix-fall" style={{
            position:'absolute', left: `${(i*7+5)%92}%`, top: -20,
            animationDelay: `${(i*0.13)}s`,
            zIndex: 1,
          }}>
            <PixelIcon name="star" color={theme.accentBtnC} scale={2}/>
          </div>
        ))}

        <div style={{ fontFamily:'Press Start 2P, monospace', fontSize: 14, color: theme.ink, textAlign:'center', marginTop: 16, zIndex: 2 }}>
          MISSION CLEAR!
        </div>
        <div style={{ display:'flex', justifyContent:'center', margin: '8px 0', zIndex: 2 }}>
          <div className="pix-bounce">
            <Character theme={theme} scale={6} mood="happy"/>
          </div>
        </div>

        <PixCard theme={theme} accent style={{ zIndex: 2 }}>
          <div style={{ fontSize: 13, color: theme.ink, fontFamily:'DotGothic16, monospace' }}>{mission.title}</div>
          <div style={{ marginTop: 8, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div style={{ fontSize: 12, color: theme.ink }}>받은 보상</div>
            <div style={{ display:'flex', alignItems:'center', gap: 4 }}>
              <PixelIcon name="star" color={theme.accentBtnC} scale={2}/>
              <span style={{ fontFamily:'Press Start 2P, monospace', fontSize: 13, color: theme.ink }}>+{mission.reward}</span>
            </div>
          </div>
          <div style={{ marginTop: 8, fontSize: 11, color: theme.ink, opacity: 0.7, fontFamily:'Press Start 2P, monospace' }}>
            보유: {stars}★ · EXP +{Math.round(mission.reward/2)}
          </div>
        </PixCard>

        <div style={{ flex: 1 }}/>

        <div style={{ display:'flex', gap: 6, zIndex: 2 }}>
          <PixBtn theme={theme} onClick={onNext} full>다른 미션</PixBtn>
          <PixBtn theme={theme} primary onClick={onShop} full>$ 상점 가기</PixBtn>
        </div>
        <div style={{ textAlign:'center', fontSize: 11, color: theme.ink, opacity: 0.6, fontFamily:'DotGothic16, monospace', zIndex: 2 }}>
          오늘도 나만의 속도로 가볼까요?
        </div>
      </div>
    );
  }

  // ── RESULT — FAIL ────────────────────────────────────────────────
  function ResultFailScreen({ theme, mission, onRetry, onBack }) {
    return (
      <div style={{ padding: 14, display:'flex', flexDirection:'column', gap: 12, height:'100%' }}>
        <div style={{ fontFamily:'Press Start 2P, monospace', fontSize: 12, color: theme.ink, textAlign:'center', marginTop: 16 }}>
          TRY AGAIN
        </div>
        <div style={{ display:'flex', justifyContent:'center', margin: '8px 0' }}>
          <div className="pix-shake">
            <Character theme={theme} scale={6} mood="sad"/>
          </div>
        </div>
        <PixCard theme={theme}>
          <div style={{ fontSize: 13, color: theme.ink, fontFamily:'DotGothic16, monospace', marginBottom: 6 }}>
            확인이 조금 어려웠어요
          </div>
          <div style={{ fontSize: 12, color: theme.ink, lineHeight: 1.5 }}>
            사진이 미션 조건과 맞는지 판단하기 어려웠어요. 조금 더 잘 보이게 다시 찍어볼까요?
          </div>
        </PixCard>
        <PixCard theme={theme}>
          <SectionLabel theme={theme}>TIP</SectionLabel>
          <div style={{ marginTop: 6, fontSize: 11, color: theme.ink, opacity: 0.8 }}>
            · 밝은 곳에서 찍어주세요<br/>
            · 미션 대상이 화면 중앙에 오게<br/>
            · 손가락이 가리지 않게
          </div>
        </PixCard>
        <div style={{ flex: 1 }}/>
        <div style={{ display:'flex', gap: 6 }}>
          <PixBtn theme={theme} onClick={onBack} full>목록으로</PixBtn>
          <PixBtn theme={theme} primary onClick={onRetry} full>↺ 다시 업로드</PixBtn>
        </div>
        <div style={{ textAlign:'center', fontSize: 11, color: theme.ink, opacity: 0.6 }}>
          괜찮아요. 다시 도전할 수 있어요.
        </div>
      </div>
    );
  }

  // ── SHOP ────────────────────────────────────────────────────────
  function ShopScreen({ theme, state, onBuy, onEquip, onUnequip }) {
    const [slot, setSlot] = useState('head');
    const [picked, setPicked] = useState(null);
    const labels = { head:'머리', face:'얼굴', body:'몸', bg:'배경' };
    const slots = ['head','face','body','bg'];
    const items = D.ITEMS.filter(it => it.slot === slot);
    const item = picked ? D.ITEMS.find(it => it.id === picked) : null;
    const owned = item && state.owned.includes(item.id);
    const equipped = item && state.equipped[item.slot] === item.art;
    const canBuy = item && !owned && state.stars >= item.price;

    return (
      <div style={{ padding: 14, display:'flex', flexDirection:'column', gap: 10, overflowY:'auto', height:'100%' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div style={{ fontFamily:'Press Start 2P, monospace', fontSize: 11, color: theme.ink }}>SHOP</div>
          <StarCount count={state.stars} theme={theme}/>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 4 }}>
          {slots.map(s => (
            <button key={s} onClick={() => { setSlot(s); setPicked(null); }} style={{
              padding: '8px 0', background: slot === s ? theme.ink : 'transparent',
              color: slot === s ? theme.lcd : theme.ink,
              border: `2px solid ${theme.ink}`,
              fontFamily:'DotGothic16, monospace', fontSize: 12, cursor:'pointer',
            }}>{labels[s]}</button>
          ))}
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 6 }}>
          {items.map(it => {
            const isOwned = state.owned.includes(it.id);
            const isEq = state.equipped[it.slot] === it.art;
            const isPicked = picked === it.id;
            return (
              <button key={it.id} onClick={() => setPicked(it.id)} style={{
                padding: 6, background: isPicked ? theme.highlight : 'rgba(255,255,255,0.18)',
                border: `2px solid ${theme.ink}`,
                boxShadow: isPicked ? `3px 3px 0 0 ${theme.ink}` : 'none',
                cursor:'pointer', display:'flex', flexDirection:'column',
                alignItems:'center', gap: 4,
              }}>
                <ItemThumb art={it.art} theme={theme} size={48}/>
                <div style={{ fontSize: 10, color: theme.ink, fontFamily:'DotGothic16, monospace', textAlign:'center' }}>
                  {it.name}
                </div>
                <div style={{ fontSize: 9, color: theme.ink, fontFamily:'Press Start 2P, monospace' }}>
                  {isEq ? '장착중' : isOwned ? '보유' : `${it.price}★`}
                </div>
              </button>
            );
          })}
        </div>

        {item && (
          <PixCard theme={theme} accent>
            <div style={{ display:'flex', gap: 10, alignItems:'center', marginBottom: 8 }}>
              <ItemThumb art={item.art} theme={theme} size={56}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily:'DotGothic16, monospace', fontSize: 15, color: theme.ink }}>{item.name}</div>
                <div style={{ fontFamily:'Press Start 2P, monospace', fontSize: 10, color: theme.ink, opacity:0.7, marginTop: 4 }}>
                  SLOT · {labels[item.slot]}
                </div>
                <div style={{ display:'flex', alignItems:'center', gap: 4, marginTop: 4 }}>
                  <PixelIcon name="star" color={theme.accentBtnC} scale={2}/>
                  <span style={{ fontFamily:'Press Start 2P, monospace', fontSize: 11, color: theme.ink }}>{item.price}</span>
                </div>
              </div>
            </div>
            {!owned && (
              <PixBtn theme={theme} primary full disabled={!canBuy} onClick={() => onBuy(item)}>
                {canBuy ? '구매하기' : '별조각이 조금 부족해요'}
              </PixBtn>
            )}
            {owned && !equipped && (
              <PixBtn theme={theme} primary full onClick={() => onEquip(item)}>장착하기</PixBtn>
            )}
            {owned && equipped && (
              <PixBtn theme={theme} full onClick={() => onUnequip(item)}>장착 해제</PixBtn>
            )}
          </PixCard>
        )}

        {!item && (
          <div style={{ fontSize: 11, color: theme.ink, opacity: 0.6, textAlign:'center', marginTop: 8 }}>
            아이템을 골라 미리보고 구매해보세요.
          </div>
        )}
      </div>
    );
  }

  // ── ACHIEVEMENTS ────────────────────────────────────────────────
  function AchievementsScreen({ theme }) {
    return (
      <div style={{ padding: 14, display:'flex', flexDirection:'column', gap: 10, overflowY:'auto', height:'100%' }}>
        <div style={{ fontFamily:'Press Start 2P, monospace', fontSize: 11, color: theme.ink }}>ACHIEVEMENTS</div>
        <div style={{ fontSize: 11, color: theme.ink, opacity: 0.7, fontFamily:'DotGothic16, monospace' }}>
          작은 일을 모아 큰 기록이 돼요.
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap: 6 }}>
          {D.ACHIEVEMENTS.map(a => (
            <div key={a.id} style={{
              padding: 10,
              background: a.done ? theme.highlight : 'rgba(255,255,255,0.18)',
              border: `2px solid ${theme.ink}`,
              boxShadow: a.done ? `3px 3px 0 0 ${theme.ink}` : 'none',
              opacity: a.done ? 1 : 0.85,
              display:'flex', gap: 10, alignItems:'center',
            }}>
              <div style={{
                width: 40, height: 40, background: a.done ? theme.accentBtnC : theme.lcdDark,
                border: `2px solid ${theme.ink}`,
                display:'flex', alignItems:'center', justifyContent:'center',
                fontFamily:'Press Start 2P, monospace', fontSize: 14, color: theme.ink,
              }}>{a.done ? '☑' : '☐'}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, color: theme.ink, fontFamily:'DotGothic16, monospace' }}>{a.title}</div>
                <div style={{ fontSize: 11, color: theme.ink, opacity: 0.7, marginTop: 2 }}>{a.desc}</div>
                <div style={{ marginTop: 4, fontSize: 10, color: theme.ink, fontFamily:'Press Start 2P, monospace' }}>
                  {a.done ? `달성 · ${a.date}` : `진행 · ${a.progress}`} · +{a.reward}★
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ── ME / PROFILE ────────────────────────────────────────────────
  function MeScreen({ theme, state, onRename }) {
    const [editing, setEditing] = useState(false);
    const [tempName, setTempName] = useState(state.name);
    return (
      <div style={{ padding: 14, display:'flex', flexDirection:'column', gap: 10, overflowY:'auto', height:'100%' }}>
        <div style={{ fontFamily:'Press Start 2P, monospace', fontSize: 11, color: theme.ink }}>MY PAGE</div>

        <PixCard theme={theme} accent>
          <div style={{ display:'flex', gap: 10, alignItems:'center' }}>
            <Character theme={theme} scale={4} mood="idle" equipped={state.equipped}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily:'DotGothic16, monospace', fontSize: 16, color: theme.ink }}>{state.userName}</div>
              <div style={{ fontSize: 11, color: theme.ink, opacity: 0.7, marginTop: 2 }}>user@example.com</div>
              <div style={{ fontSize: 10, color: theme.ink, opacity: 0.6, fontFamily:'Press Start 2P, monospace', marginTop: 4 }}>
                JOINED 2026.05.12
              </div>
            </div>
          </div>
        </PixCard>

        <PixCard theme={theme}>
          <SectionLabel theme={theme}>캐릭터 이름</SectionLabel>
          {editing ? (
            <div style={{ marginTop: 6, display:'flex', gap: 6 }}>
              <input value={tempName} onChange={e => setTempName(e.target.value.slice(0,10))} style={{
                flex: 1, padding: '6px 8px', background: theme.highlight, color: theme.ink,
                border: `2px solid ${theme.ink}`, fontFamily:'DotGothic16, monospace', fontSize: 14,
              }}/>
              <PixBtn theme={theme} primary onClick={() => { onRename(tempName || state.name); setEditing(false); }}>OK</PixBtn>
            </div>
          ) : (
            <div style={{ marginTop: 6, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <div style={{ fontFamily:'DotGothic16, monospace', fontSize: 15, color: theme.ink }}>{state.name}</div>
              <PixBtn theme={theme} onClick={() => { setTempName(state.name); setEditing(true); }}>✎ 수정</PixBtn>
            </div>
          )}
        </PixCard>

        <PixCard theme={theme}>
          <SectionLabel theme={theme}>나의 기록</SectionLabel>
          <div style={{ marginTop: 6, display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap: 6 }}>
            <Stat label="별조각" value={state.stars} suffix="★" theme={theme}/>
            <Stat label="레벨" value={`LV.${state.level}`} theme={theme}/>
            <Stat label="성공" value={state.done.length} suffix="회" theme={theme}/>
            <Stat label="업적" value="2/6" theme={theme}/>
          </div>
        </PixCard>

        <PixCard theme={theme}>
          <SectionLabel theme={theme}>설정</SectionLabel>
          <div style={{ marginTop: 6, display:'flex', flexDirection:'column', gap: 4 }}>
            <RowLink theme={theme}>알림 설정</RowLink>
            <RowLink theme={theme}>이메일 변경</RowLink>
            <RowLink theme={theme} danger>회원 탈퇴</RowLink>
          </div>
        </PixCard>
      </div>
    );
  }
  function Stat({ label, value, suffix, theme }) {
    return (
      <div style={{ padding: 8, background: theme.lcdDark, color: theme.lcd, border: `2px solid ${theme.ink}` }}>
        <div style={{ fontFamily:'Press Start 2P, monospace', fontSize: 9, opacity: 0.8 }}>{label}</div>
        <div style={{ marginTop: 4, fontFamily:'Press Start 2P, monospace', fontSize: 13 }}>
          {value}{suffix || ''}
        </div>
      </div>
    );
  }
  function RowLink({ children, theme, danger }) {
    return (
      <button style={{
        textAlign:'left', padding: '6px 0', background:'transparent',
        border:'none', borderBottom: `1px dashed ${theme.ink}`,
        fontFamily:'DotGothic16, monospace', fontSize: 13,
        color: danger ? theme.accentBtn : theme.ink, cursor:'pointer',
      }}>{children} ▸</button>
    );
  }

  window.PixelScreens2 = {
    MissionDetailScreen, CameraScreen, ScanScreen,
    ResultSuccessScreen, ResultFailScreen,
    ShopScreen, AchievementsScreen, MeScreen,
  };
})();
