// Pixel prototype — screens
(function() {
  const { useState, useEffect, useRef } = React;
  const { Character, PixelIcon, ItemThumb, HAT_OVERLAYS, FACE_OVERLAYS, BODY_OVERLAYS } = window.PixelChar;
  const D = window.PixelData;

  // ── small UI helpers ────────────────────────────────────────────
  function PixBtn({ children, onClick, primary, color, full, disabled, theme, style }) {
    const bg = disabled ? theme.shade : (color || (primary ? theme.ink : 'transparent'));
    const fg = disabled ? theme.lcd : (primary ? theme.lcd : theme.ink);
    return (
      <button onClick={onClick} disabled={disabled} style={{
        fontFamily: 'DotGothic16, monospace',
        fontSize: 13, letterSpacing: 1,
        padding: '8px 14px',
        background: bg, color: fg,
        border: `2px solid ${theme.ink}`,
        borderRadius: 0,
        cursor: disabled ? 'not-allowed' : 'pointer',
        boxShadow: disabled ? 'none' : `3px 3px 0 0 ${theme.ink}`,
        textTransform: 'uppercase',
        width: full ? '100%' : 'auto',
        ...style,
      }}>{children}</button>
    );
  }

  function PixCard({ children, theme, style, accent }) {
    return (
      <div style={{
        background: accent ? theme.highlight : 'rgba(255,255,255,0.18)',
        border: `2px solid ${theme.ink}`,
        boxShadow: `3px 3px 0 0 ${theme.ink}`,
        padding: 10,
        ...style,
      }}>{children}</div>
    );
  }

  function Bar({ value, max, theme, color }) {
    const pct = Math.max(0, Math.min(1, value / max));
    return (
      <div style={{
        position:'relative', height: 12, background: theme.lcdDark,
        border: `2px solid ${theme.ink}`,
      }}>
        <div style={{
          height: '100%', width: `${pct*100}%`,
          background: color || theme.ink,
          imageRendering: 'pixelated',
        }} />
        {/* tick marks */}
        {[...Array(10)].map((_, i) => (
          <div key={i} style={{
            position:'absolute', top: 0, bottom: 0, left: `${(i+1)*10}%`,
            width: 1, background: theme.ink, opacity: 0.25,
          }}/>
        ))}
      </div>
    );
  }

  function StarCount({ count, theme }) {
    return (
      <div style={{ display:'flex', alignItems:'center', gap: 6 }}>
        <PixelIcon name="star" color={theme.accentBtnC} scale={2} />
        <div style={{ fontFamily: 'Press Start 2P, monospace', fontSize: 11, color: theme.ink }}>
          {String(count).padStart(3, '0')}
        </div>
      </div>
    );
  }

  function StatusBar({ theme, count }) {
    const [time, setTime] = useState('07:42');
    return (
      <div style={{
        padding: '6px 12px',
        background: theme.lcdDark,
        borderBottom: `2px solid ${theme.ink}`,
        display:'flex', alignItems:'center', justifyContent:'space-between',
        fontFamily: 'Press Start 2P, monospace', fontSize: 9, color: theme.lcd,
      }}>
        <div>{time}</div>
        <div style={{ display:'flex', alignItems:'center', gap: 8 }}>
          <span>♥3</span>
          <span>▮▮▮▯</span>
        </div>
      </div>
    );
  }

  function TabBar({ tab, setTab, theme }) {
    const tabs = [
      { id: 'home',  label: 'HOME',   icon: '★' },
      { id: 'miss',  label: 'MISS',   icon: '◆' },
      { id: 'shop',  label: 'SHOP',   icon: '$' },
      { id: 'ach',   label: 'ACHV',   icon: '☑' },
      { id: 'me',    label: 'ME',     icon: '☻' },
    ];
    return (
      <div style={{
        display:'grid', gridTemplateColumns:'repeat(5, 1fr)',
        background: theme.lcdDark,
        borderTop: `2px solid ${theme.ink}`,
      }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            background: tab === t.id ? theme.ink : 'transparent',
            color: tab === t.id ? theme.lcd : theme.ink,
            border: 'none', padding: '8px 0',
            fontFamily: 'Press Start 2P, monospace', fontSize: 8,
            cursor: 'pointer',
            display:'flex', flexDirection:'column', alignItems:'center', gap: 3,
          }}>
            <div style={{ fontSize: 12 }}>{t.icon}</div>
            <div>{t.label}</div>
          </button>
        ))}
      </div>
    );
  }

  // ── LOGIN ───────────────────────────────────────────────────────
  function LoginScreen({ theme, onContinue }) {
    const [pin, setPin] = useState('');
    return (
      <div style={{ padding: 18, display:'flex', flexDirection:'column', gap: 14, height: '100%' }}>
        <div style={{ textAlign:'center', marginTop: 18 }}>
          <div style={{ fontFamily:'Press Start 2P, monospace', fontSize: 16, color: theme.ink, letterSpacing: 2 }}>
            POCKET★PIXEL
          </div>
          <div style={{ marginTop: 6, fontSize: 12, color: theme.ink, opacity: 0.7 }}>
            나만의 친구를 깨워주세요
          </div>
        </div>

        <div style={{ display:'flex', justifyContent:'center', margin: '12px 0 4px' }}>
          <Character theme={theme} scale={5} mood="idle" />
        </div>

        <PixCard theme={theme} style={{ marginTop: 4 }}>
          <div style={{ fontSize: 11, color: theme.ink, marginBottom: 6 }}>ID</div>
          <div style={{ display:'flex', gap: 6, marginBottom: 10 }}>
            {['_','_','_','_'].map((c, i) => (
              <div key={i} style={{
                flex: 1, height: 28, border: `2px solid ${theme.ink}`,
                display:'flex', alignItems:'center', justifyContent:'center',
                fontFamily: 'Press Start 2P, monospace', fontSize: 13, color: theme.ink,
                background: pin.length === i ? theme.highlight : 'transparent',
              }}>{pin[i] || ''}</div>
            ))}
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 4 }}>
            {[1,2,3,4,5,6,7,8,9,'←',0,'OK'].map(k => (
              <button key={k} onClick={() => {
                if (k === '←') setPin(p => p.slice(0, -1));
                else if (k === 'OK') { if (pin.length === 4) onContinue(); }
                else if (pin.length < 4) setPin(p => p + k);
              }} style={{
                padding: '8px 0', background: k === 'OK' ? theme.accentBtnC : 'transparent',
                border: `2px solid ${theme.ink}`,
                fontFamily: 'Press Start 2P, monospace', fontSize: 11, color: theme.ink,
                cursor: 'pointer',
              }}>{k}</button>
            ))}
          </div>
        </PixCard>

        <div style={{ display:'flex', gap: 6, justifyContent:'space-between', fontSize: 11, color: theme.ink, opacity: 0.7 }}>
          <span>NEW &gt; 가입하기</span>
          <span>♪ KAKAO  GOOGLE  APPLE</span>
        </div>
      </div>
    );
  }

  // ── NAMING ──────────────────────────────────────────────────────
  function NameScreen({ theme, onConfirm }) {
    const [name, setName] = useState('별이');
    return (
      <div style={{ padding: 18, display:'flex', flexDirection:'column', gap: 12, height: '100%' }}>
        <div style={{ textAlign:'center' }}>
          <div style={{ fontFamily:'Press Start 2P, monospace', fontSize: 11, color: theme.ink }}>NEW FRIEND</div>
          <div style={{ marginTop: 8, fontSize: 13, color: theme.ink }}>
            처음 함께할 친구예요.<br/>이름을 지어주세요.
          </div>
        </div>
        <div style={{
          margin: '8px 0', display:'flex', alignItems:'center', justifyContent:'center',
          padding: 14, border: `2px dashed ${theme.ink}`,
        }}>
          <Character theme={theme} scale={6} mood="idle" />
        </div>
        <PixCard theme={theme}>
          <div style={{ fontSize: 11, color: theme.ink, marginBottom: 6 }}>NAME (최대 10자)</div>
          <input value={name} onChange={e => setName(e.target.value.slice(0, 10))} style={{
            width: '100%', padding: '8px 10px',
            background: theme.highlight, color: theme.ink,
            border: `2px solid ${theme.ink}`,
            fontFamily: 'DotGothic16, monospace', fontSize: 15,
          }}/>
        </PixCard>
        <PixBtn theme={theme} primary full onClick={() => onConfirm(name || '별이')}>▶ 시작하기</PixBtn>
        <div style={{ textAlign:'center', fontSize: 11, color: theme.ink, opacity: 0.6 }}>
          캐릭터는 나중에 마이페이지에서 다시 바꿀 수 있어요
        </div>
      </div>
    );
  }

  // ── HOME ────────────────────────────────────────────────────────
  function HomeScreen({ theme, state, onMission, onShop, onAch, onTap }) {
    const { name, level, exp, maxExp, stars, equipped, mood, statusMsg } = state;
    const dailies = D.MISSIONS.filter(m => m.type === 'DAILY').slice(0, 3);
    const weekly = D.WEEKLY[0];
    return (
      <div style={{ padding: 14, display:'flex', flexDirection:'column', gap: 12, overflowY:'auto', height: '100%' }}>
        {/* top bar — greeting + stars */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div>
            <div style={{ fontSize: 11, color: theme.ink, opacity: 0.7, fontFamily:'Press Start 2P, monospace' }}>HELLO</div>
            <div style={{ fontFamily:'DotGothic16, monospace', fontSize: 14, color: theme.ink, marginTop: 2 }}>{name}님</div>
          </div>
          <StarCount count={stars} theme={theme} />
        </div>

        {/* character display */}
        <div onClick={onTap} style={{
          position:'relative',
          padding: '14px 10px 10px',
          background: theme.lcdDark,
          border: `2px solid ${theme.ink}`,
          boxShadow: `3px 3px 0 0 ${theme.ink}`,
          cursor: 'pointer',
        }}>
          {/* corner brackets */}
          <CornerBrackets theme={theme} />
          <div style={{ display:'flex', justifyContent:'center', padding: '10px 0' }}>
            <Character theme={theme} scale={6} mood={mood} equipped={equipped} />
          </div>
          <div style={{ marginTop: 4, display:'flex', justifyContent:'space-between', fontSize: 11, color: theme.lcd }}>
            <span style={{ fontFamily:'DotGothic16, monospace', fontSize: 14 }}>{name}</span>
            <span style={{ fontFamily:'Press Start 2P, monospace', fontSize: 10 }}>LV.{String(level).padStart(2,'0')}</span>
          </div>
          <div style={{ marginTop: 4 }}>
            <Bar value={exp} max={maxExp} theme={theme} color={theme.accentBtnC} />
            <div style={{ fontSize: 10, color: theme.lcd, marginTop: 2, textAlign:'right', fontFamily:'Press Start 2P, monospace' }}>
              EXP {exp}/{maxExp}
            </div>
          </div>
          <div style={{ marginTop: 6, fontSize: 12, color: theme.lcd, textAlign:'center', fontFamily:'DotGothic16, monospace' }}>
            &quot;{statusMsg}&quot;
          </div>
        </div>

        {/* daily missions */}
        <div>
          <SectionLabel theme={theme}>오늘의 미션 · DAILY</SectionLabel>
          <div style={{ display:'flex', flexDirection:'column', gap: 6, marginTop: 6 }}>
            {dailies.map(m => (
              <MissionRow key={m.id} m={m} theme={theme} done={state.done.includes(m.id)} onClick={() => onMission(m.id)} />
            ))}
          </div>
        </div>

        {/* weekly */}
        <div>
          <SectionLabel theme={theme}>이번 주 · WEEKLY</SectionLabel>
          <PixCard theme={theme} style={{ marginTop: 6 }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 6 }}>
              <div style={{ fontSize: 12, color: theme.ink, fontFamily:'DotGothic16, monospace' }}>{weekly.title}</div>
              <div style={{ fontSize: 10, color: theme.ink, fontFamily:'Press Start 2P, monospace' }}>+{weekly.reward}★</div>
            </div>
            <Bar value={weekly.progress} max={weekly.goal} theme={theme} />
            <div style={{ marginTop: 4, fontSize: 10, color: theme.ink, opacity: 0.7, fontFamily:'Press Start 2P, monospace' }}>
              {weekly.progress}/{weekly.goal}
            </div>
          </PixCard>
        </div>

        {/* season teaser */}
        <div>
          <SectionLabel theme={theme}>곧 열릴 시즌 · COMING</SectionLabel>
          <div style={{ display:'flex', gap: 6, marginTop: 6, overflowX:'auto' }}>
            {D.SEASONS.map(s => (
              <div key={s.id} style={{
                minWidth: 160, padding: 10,
                background: 'rgba(255,255,255,0.18)',
                border: `2px dashed ${theme.ink}`,
              }}>
                <div style={{ fontSize: 10, color: theme.ink, opacity: 0.7, fontFamily:'Press Start 2P, monospace' }}>{s.when}</div>
                <div style={{ fontSize: 13, color: theme.ink, fontFamily:'DotGothic16, monospace', marginTop: 2 }}>{s.title}</div>
                <div style={{ fontSize: 11, color: theme.ink, opacity: 0.7, marginTop: 4 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* quick actions */}
        <div style={{ display:'flex', gap: 6 }}>
          <PixBtn theme={theme} onClick={onShop} full>$ 상점</PixBtn>
          <PixBtn theme={theme} onClick={onAch} full>☑ 업적</PixBtn>
        </div>
      </div>
    );
  }

  function SectionLabel({ children, theme }) {
    return (
      <div style={{
        fontFamily: 'Press Start 2P, monospace', fontSize: 9,
        color: theme.ink, opacity: 0.8, letterSpacing: 1,
        display:'flex', alignItems:'center', gap: 6,
      }}>
        <div style={{ width: 8, height: 8, background: theme.ink }}/>
        {children}
      </div>
    );
  }

  function CornerBrackets({ theme }) {
    const c = theme.accentBtnC;
    const sz = 12, t = 2;
    const corners = [
      { top: 4, left: 4, b: ['t','l'] },
      { top: 4, right: 4, b: ['t','r'] },
      { bottom: 4, left: 4, b: ['b','l'] },
      { bottom: 4, right: 4, b: ['b','r'] },
    ];
    return (
      <>{corners.map((cn, i) => (
        <div key={i} style={{
          position:'absolute', width: sz, height: sz,
          ...(cn.top !== undefined ? { top: cn.top } : {}),
          ...(cn.bottom !== undefined ? { bottom: cn.bottom } : {}),
          ...(cn.left !== undefined ? { left: cn.left } : {}),
          ...(cn.right !== undefined ? { right: cn.right } : {}),
          borderTop:    cn.b.includes('t') ? `${t}px solid ${c}` : 'none',
          borderBottom: cn.b.includes('b') ? `${t}px solid ${c}` : 'none',
          borderLeft:   cn.b.includes('l') ? `${t}px solid ${c}` : 'none',
          borderRight:  cn.b.includes('r') ? `${t}px solid ${c}` : 'none',
        }}/>
      ))}</>
    );
  }

  function MissionRow({ m, theme, done, onClick }) {
    return (
      <button onClick={onClick} disabled={done} style={{
        display:'flex', alignItems:'center', gap: 10,
        padding: '8px 10px',
        background: done ? theme.shade : 'rgba(255,255,255,0.18)',
        border: `2px solid ${theme.ink}`,
        boxShadow: done ? 'none' : `2px 2px 0 0 ${theme.ink}`,
        cursor: done ? 'default' : 'pointer',
        textAlign:'left', width:'100%',
      }}>
        <div style={{
          width: 36, height: 36, background: theme.lcdDark,
          border: `2px solid ${theme.ink}`,
          display:'flex', alignItems:'center', justifyContent:'center',
        }}>
          <PixelIcon name={m.icon} color={theme.lcd} scale={2}/>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: theme.ink, fontFamily:'DotGothic16, monospace' }}>
            {m.title} {done && '✓'}
          </div>
          <div style={{ fontSize: 10, color: theme.ink, opacity: 0.7, fontFamily:'Press Start 2P, monospace', marginTop: 2 }}>
            +{m.reward}★ · {m.type}
          </div>
        </div>
        <div style={{ fontSize: 14, color: theme.ink, fontFamily:'Press Start 2P, monospace' }}>{done ? '✓' : '▶'}</div>
      </button>
    );
  }

  // ── MISSION LIST ────────────────────────────────────────────────
  function MissionListScreen({ theme, state, onMission }) {
    const [tab, setTab] = useState('DAILY');
    const groups = ['DAILY','NORMAL','WEEKLY','SEASON'];
    const labels = { DAILY:'일일', NORMAL:'일반', WEEKLY:'주간', SEASON:'시즌' };
    return (
      <div style={{ padding: 14, display:'flex', flexDirection:'column', gap: 10, overflowY:'auto', height:'100%' }}>
        <div style={{ fontFamily:'Press Start 2P, monospace', fontSize: 11, color: theme.ink }}>MISSIONS</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 4 }}>
          {groups.map(g => (
            <button key={g} onClick={() => setTab(g)} style={{
              padding: '8px 0', background: tab === g ? theme.ink : 'transparent',
              color: tab === g ? theme.lcd : theme.ink,
              border: `2px solid ${theme.ink}`,
              fontFamily: 'Press Start 2P, monospace', fontSize: 9, cursor: 'pointer',
            }}>{labels[g]}</button>
          ))}
        </div>
        {tab === 'WEEKLY' && (
          <div style={{ display:'flex', flexDirection:'column', gap: 6 }}>
            {D.WEEKLY.map(w => (
              <PixCard key={w.id} theme={theme}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom: 6 }}>
                  <div style={{ fontSize: 13, color: theme.ink, fontFamily:'DotGothic16, monospace' }}>{w.title}</div>
                  <div style={{ fontSize: 10, color: theme.ink, fontFamily:'Press Start 2P, monospace' }}>+{w.reward}★</div>
                </div>
                <Bar value={w.progress} max={w.goal} theme={theme}/>
                <div style={{ fontSize: 10, color: theme.ink, opacity: 0.7, marginTop: 4, fontFamily:'Press Start 2P, monospace' }}>{w.progress}/{w.goal}</div>
              </PixCard>
            ))}
          </div>
        )}
        {tab === 'SEASON' && (
          <div style={{ display:'flex', flexDirection:'column', gap: 6 }}>
            {D.SEASONS.map(s => (
              <div key={s.id} style={{
                padding: 10, border: `2px dashed ${theme.ink}`,
                background: 'rgba(255,255,255,0.15)',
              }}>
                <div style={{ fontSize: 10, color: theme.ink, opacity: 0.7, fontFamily:'Press Start 2P, monospace' }}>{s.when}</div>
                <div style={{ fontSize: 13, color: theme.ink, fontFamily:'DotGothic16, monospace', marginTop: 2 }}>{s.title}</div>
                <div style={{ fontSize: 11, color: theme.ink, opacity: 0.7, marginTop: 4 }}>{s.desc}</div>
              </div>
            ))}
            <div style={{ fontSize: 11, color: theme.ink, opacity: 0.6, textAlign:'center', marginTop: 8 }}>
              시즌 퀘스트는 곧 열릴 예정이에요.
            </div>
          </div>
        )}
        {(tab === 'DAILY' || tab === 'NORMAL') && (
          <div style={{ display:'flex', flexDirection:'column', gap: 6 }}>
            {D.MISSIONS.filter(m => m.type === tab).map(m => (
              <MissionRow key={m.id} m={m} theme={theme} done={state.done.includes(m.id)} onClick={() => onMission(m.id)} />
            ))}
          </div>
        )}
      </div>
    );
  }

  window.PixelScreens1 = {
    LoginScreen, NameScreen, HomeScreen, MissionListScreen,
    PixBtn, PixCard, Bar, StarCount, StatusBar, TabBar,
    SectionLabel, CornerBrackets, MissionRow,
  };
})();
