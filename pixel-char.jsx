// Pixel prototype — pixel-art renderer + character
(function() {
  // Tiny pixel grid renderer. Pattern is array of strings; chars map to colors.
  // '.' = transparent. uses CSS box-shadow trick on a 1x1 element.
  function PixelGrid({ pattern, scale = 4, palette }) {
    const w = pattern[0].length;
    const h = pattern.length;
    const shadows = [];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const ch = pattern[y][x];
        if (ch === '.') continue;
        const col = palette[ch] || '#000';
        shadows.push(`${x * scale}px ${y * scale}px 0 0 ${col}`);
      }
    }
    return (
      <div style={{ position: 'relative', width: w * scale, height: h * scale, imageRendering: 'pixelated' }}>
        <div style={{
          position: 'absolute', top: 0, left: 0,
          width: scale, height: scale,
          boxShadow: shadows.join(','),
          background: 'transparent',
        }} />
      </div>
    );
  }

  // Character "별이" — pixel critter. 16x16.
  // Layers can be composed: base, head accessory, face, body, bg.
  const CHAR_BASE = [
    '....BBBBBBBB....',
    '...BWWWWWWWWB...',
    '..BWWWWWWWWWWB..',
    '..BWWWWWWWWWWB..',
    '.BWWWKWWWWKWWWB.',  // eyes
    '.BWWWKWWWWKWWWB.',
    '.BWWWWWWWWWWWWB.',
    '.BWWWWWPPWWWWWB.',  // blush
    '..BWWWWWWWWWWB..',
    '..BWWWWWWWWWWB..',
    '...BWWWWWWWWB...',
    '....BBBBBBBB....',
    '.....B....B.....',
    '....BB....BB....',
    '....BB....BB....',
    '................',
  ];

  const PALETTES = {
    base: { B: '#2a2a1a', W: '#ffffff', K: '#1d2310', P: '#f0a890' },
    baseDark: { B: '#1d2310', W: '#dde58e', K: '#1d2310', P: '#7d8e3a' },
  };

  const HAT_OVERLAYS = {
    cap: {
      pattern: [
        '.......CCC......',
        '......CCCCC.....',
        '.....CCCCCCC....',
        '....CCCCCCCCC...',
        '....CCCCCCCCC...',
        '.....CCCCCCC....',
      ],
      offsetY: -2,
      palette: (t) => ({ C: t.accentBtn }),
    },
    crown: {
      pattern: [
        '....Y...Y...Y...',
        '....YY.YYY.YY...',
        '....YYYYYYYYY...',
        '....YYYYYYYYY...',
      ],
      offsetY: 0,
      palette: (t) => ({ Y: t.accentBtnC }),
    },
    band: {
      pattern: [
        '...BBBBBBBBBB...',
        '...BBBBBBBBBB...',
      ],
      offsetY: 4,
      palette: (t) => ({ B: t.accentBtnB }),
    },
  };

  const FACE_OVERLAYS = {
    glasses: {
      pattern: [
        '.BBB..BB..BBB...',
        '.BWB..BB..BWB...',
        '.BBB..BB..BBB...',
      ],
      offsetY: 4,
      palette: (t) => ({ B: t.ink, W: t.highlight }),
    },
    mask: {
      pattern: [
        '..MMMMMMMMMM....',
        '..MMMMMMMMMM....',
        '..MMMMMMMMMM....',
      ],
      offsetY: 7,
      palette: (t) => ({ M: '#e8e8e8' }),
    },
  };

  const BODY_OVERLAYS = {
    cape: {
      pattern: [
        '..CC........CC..',
        '..CCC......CCC..',
        '..CCCC....CCCC..',
        '..CCCCCCCCCCCC..',
        '..CCCCCCCCCCCC..',
      ],
      offsetY: 10,
      palette: (t) => ({ C: t.accentBtnB }),
    },
    vest: {
      pattern: [
        '..VV......VV....',
        '..VV......VV....',
        '..VVVVVVVVVV....',
        '..VVVVVVVVVV....',
      ],
      offsetY: 11,
      palette: (t) => ({ V: '#7a4d2a' }),
    },
  };

  function Character({ scale = 4, equipped = {}, theme, mood = 'idle', bg }) {
    const dark = theme.label === '아이리스' ? true : false;
    const basePalette = {
      B: theme.ink,
      W: theme.highlight,
      K: theme.ink,
      P: theme.accentBtn,
    };
    const w = 16 * scale;
    const h = 16 * scale;

    const animClass =
      mood === 'happy' ? 'pix-bounce' :
      mood === 'sad'   ? 'pix-shake'  :
      mood === 'scan'  ? 'pix-pulse'  :
      'pix-idle';

    const layers = [];
    layers.push({ key: 'base', pattern: CHAR_BASE, offsetY: 0, palette: basePalette });

    const headId = equipped.head;
    if (headId && HAT_OVERLAYS[headId]) {
      layers.push({ key: 'head', ...HAT_OVERLAYS[headId], palette: HAT_OVERLAYS[headId].palette(theme) });
    }
    const faceId = equipped.face;
    if (faceId && FACE_OVERLAYS[faceId]) {
      layers.push({ key: 'face', ...FACE_OVERLAYS[faceId], palette: FACE_OVERLAYS[faceId].palette(theme) });
    }
    const bodyId = equipped.body;
    if (bodyId && BODY_OVERLAYS[bodyId]) {
      layers.push({ key: 'body', ...BODY_OVERLAYS[bodyId], palette: BODY_OVERLAYS[bodyId].palette(theme) });
    }

    return (
      <div style={{ position: 'relative', width: w, height: h, display: 'inline-block' }}>
        {bg === 'night' && (
          <div style={{ position:'absolute', inset:0, background: theme.ink, opacity: 0.4 }}>
            {[...Array(8)].map((_, i) => (
              <div key={i} style={{
                position:'absolute', width: 2, height: 2, background: theme.highlight,
                left: (i*13)%w, top: (i*7+5)%h, opacity: 0.6,
              }} />
            ))}
          </div>
        )}
        {bg === 'meadow' && (
          <div style={{ position:'absolute', inset:0, background: theme.shade, opacity: 0.3 }} />
        )}
        <div className={animClass} style={{ position: 'absolute', inset: 0 }}>
          {layers.map(L => {
            // Render each layer absolutely positioned, possibly offset.
            return (
              <div key={L.key} style={{
                position: 'absolute', top: (L.offsetY || 0) * scale, left: 0,
              }}>
                <PixelGrid pattern={L.pattern} scale={scale} palette={L.palette} />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Pixel item thumbnail (for shop cards) — uses its overlay pattern, rendered on a pad.
  function ItemThumb({ art, theme, size = 56 }) {
    const O = HAT_OVERLAYS[art] || FACE_OVERLAYS[art] || BODY_OVERLAYS[art];
    if (!O) {
      // backgrounds: just show a colored swatch
      const bgFill = art === 'night' ? theme.ink : art === 'meadow' ? theme.shade : theme.lcdDark;
      return (
        <div style={{
          width: size, height: size, background: bgFill, borderRadius: 2,
          boxShadow: `inset 0 0 0 2px ${theme.ink}`, position:'relative',
        }}>
          {art === 'night' && [...Array(4)].map((_, i) => (
            <div key={i} style={{
              position:'absolute', width:3, height:3, background: theme.highlight,
              left: 8 + (i*13)%40, top: 10 + (i*9)%36,
            }}/>
          ))}
        </div>
      );
    }
    return (
      <div style={{
        width: size, height: size, background: theme.lcd, borderRadius: 2,
        boxShadow: `inset 0 0 0 2px ${theme.ink}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <PixelGrid pattern={O.pattern} scale={3} palette={O.palette(theme)} />
      </div>
    );
  }

  // Tiny pixel icons (16x16, scale 2)
  const ICONS = {
    cup:  ['................','...CCCCCCCC.....','...C........C...','...C........C...','...C........C...','...C........C...','...C........C...','...CC......CC...','....CCCCCCCC....','................','................','................','................','................','................','................'],
    shoe: ['................','................','........CCCC....','.......CCCCCC...','......CCCCCCC...','.....CCCCCCCC...','.CCCCCCCCCCCC...','.C..C..C..C..C..','................','................','................','................','................','................','................','................'],
    desk: ['................','...CCCCCCCCCC...','...CCCCCCCCCC...','...C........C...','...C........C...','...C........C...','................','................','................','................','................','................','................','................','................','................'],
    book: ['................','..CCCCCC........','..C....C........','..C....C........','..C....C........','..CCCCCC........','................','................','................','................','................','................','................','................','................','................'],
    arm:  ['................','......CC........','......CC........','...CCCCCC.......','...CCCCCC.......','......CC........','......CC........','......CC........','................','................','................','................','................','................','................','................'],
    pen:  ['................','............C...','...........CCC..','..........CCC...','.........CCC....','........CCC.....','.......CCC......','......CCC.......','.....CCC........','....CCC.........','...CCC..........','..CCC...........','.CC.............','C...............','................','................'],
    sun:  ['................','.......CC.......','...C...CC...C...','....C.CCCC.C....','.....CCCCCC.....','..CCCCCCCCCCCC..','.....CCCCCC.....','....C.CCCC.C....','...C...CC...C...','.......CC.......','................','................','................','................','................','................'],
    star: ['................','.......C........','......CCC.......','.....CCCCC......','...CCCCCCCCC....','....CCCCCCC.....','...CCCCCCCCC....','...CC.....CC....','...C.......C....','................','................','................','................','................','................','................'],
  };

  function PixelIcon({ name, color = '#000', scale = 2 }) {
    const p = ICONS[name];
    if (!p) return null;
    return <PixelGrid pattern={p} scale={scale} palette={{ C: color }} />;
  }

  window.PixelChar = { Character, PixelGrid, PixelIcon, ItemThumb, HAT_OVERLAYS, FACE_OVERLAYS, BODY_OVERLAYS };
})();
