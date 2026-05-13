// polaris-animals.jsx — Hand-drawn animal characters (bear / rabbit / fox).
// Pencil-style strokes, slight wobble. Optional accessory layers.

function PaperFilter({ id = 'paper-grain' }) {
  return (
    <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3" />
      <feColorMatrix values="0 0 0 0 0.18  0 0 0 0 0.13  0 0 0 0 0.07  0 0 0 0.12 0" />
      <feComposite in2="SourceGraphic" operator="in" />
    </filter>
  );
}

function PencilStroke({ id = 'pencil' }) {
  return (
    <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7" />
      <feDisplacementMap in="SourceGraphic" scale="1.2" />
    </filter>
  );
}

// Accessory pieces — drawn relative to a 300x300 viewBox, head centered ~(150,150)
function Accessory({ id, fur }) {
  if (!id) return null;
  switch (id) {
    // Hats
    case 's_beret':
      return (
        <g>
          <ellipse cx="150" cy="50" rx="68" ry="22" fill="#c45c52" stroke="#3d2a1c" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="150" cy="44" rx="60" ry="16" fill="#d96c5c" />
          <circle cx="184" cy="36" r="6" fill="#3d2a1c" />
        </g>
      );
    case 's_straw':
      return (
        <g>
          <ellipse cx="150" cy="58" rx="92" ry="14" fill="#dcb46a" stroke="#3d2a1c" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="150" cy="44" rx="48" ry="22" fill="#e6c179" stroke="#3d2a1c" strokeWidth="2.5" />
          <path d="M118 50 L182 50" stroke="#a44f6c" strokeWidth="6" strokeLinecap="round" />
          <path d="M114 44 Q118 36 124 38" stroke="#3d2a1c" strokeWidth="1.5" fill="none" />
        </g>
      );
    case 's_party':
      return (
        <g>
          <path d="M120 60 L150 0 L180 60 Z" fill="#7d9bcc" stroke="#3d2a1c" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="150" cy="0" r="6" fill="#e8c060" stroke="#3d2a1c" strokeWidth="1.5" />
          <circle cx="135" cy="32" r="3" fill="#fff" />
          <circle cx="165" cy="38" r="3" fill="#e8c060" />
        </g>
      );
    case 's_crown':
      return (
        <g>
          <path d="M105 55 L120 22 L138 44 L150 14 L162 44 L180 22 L195 55 Z"
            fill="#e8c060" stroke="#3d2a1c" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="120" cy="22" r="3.5" fill="#c45c52" />
          <circle cx="150" cy="14" r="3.5" fill="#577da3" />
          <circle cx="180" cy="22" r="3.5" fill="#6a8a4a" />
          <path d="M150 22 L150 30" stroke="#3d2a1c" strokeWidth="1" />
        </g>
      );
    // Accessories
    case 's_scarf':
      return (
        <g>
          <path d="M88 218 Q150 244 212 218 L218 248 Q150 268 82 248 Z"
            fill="#a7634c" stroke="#3d2a1c" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M88 228 L92 244 M120 232 L122 250 M180 232 L178 250 M212 228 L208 244"
            stroke="#3d2a1c" strokeWidth="1.2" fill="none" />
          <path d="M196 246 L208 280 L218 274 L208 246" fill="#a7634c" stroke="#3d2a1c" strokeWidth="2.5" />
        </g>
      );
    case 's_glass':
      return (
        <g fill="none" stroke="#2f2a23" strokeWidth="3" strokeLinecap="round">
          <circle cx="124" cy="158" r="18" fill="rgba(255,255,255,0.18)" />
          <circle cx="176" cy="158" r="18" fill="rgba(255,255,255,0.18)" />
          <path d="M142 158 L158 158" />
        </g>
      );
    case 's_ribbon':
      return (
        <g>
          <path d="M138 78 Q120 70 116 86 Q122 96 142 92 Z" fill="#d77ea2" stroke="#3d2a1c" strokeWidth="2" />
          <path d="M162 78 Q180 70 184 86 Q178 96 158 92 Z" fill="#d77ea2" stroke="#3d2a1c" strokeWidth="2" />
          <circle cx="150" cy="86" r="6" fill="#b85a85" stroke="#3d2a1c" strokeWidth="1.5" />
        </g>
      );
    default: return null;
  }
}

function AnimalBear({ accessories, line = '#3d2a1c', fur, reaction = 'idle' }) {
  const blink = reaction === 'blink';
  return (
    <g>
      {/* Ears */}
      <circle cx="98"  cy="88" r="26" fill={fur.main} stroke={line} strokeWidth="2.5" />
      <circle cx="98"  cy="88" r="13" fill={fur.shade} />
      <circle cx="202" cy="88" r="26" fill={fur.main} stroke={line} strokeWidth="2.5" />
      <circle cx="202" cy="88" r="13" fill={fur.shade} />
      {/* Head */}
      <ellipse cx="150" cy="160" rx="78" ry="72" fill={fur.main} stroke={line} strokeWidth="3" />
      {/* Muzzle */}
      <ellipse cx="150" cy="182" rx="42" ry="32" fill="#fbeed5" stroke={line} strokeWidth="2" />
      {/* Cheeks */}
      <ellipse cx="100" cy="180" rx="12" ry="7" fill={fur.cheek} opacity="0.55" />
      <ellipse cx="200" cy="180" rx="12" ry="7" fill={fur.cheek} opacity="0.55" />
      {/* Eyes */}
      {blink ? (
        <>
          <path d="M124 158 Q130 154 136 158" fill="none" stroke={line} strokeWidth="3" strokeLinecap="round" />
          <path d="M164 158 Q170 154 176 158" fill="none" stroke={line} strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="130" cy="158" rx="5" ry="6.5" fill={line} />
          <ellipse cx="170" cy="158" rx="5" ry="6.5" fill={line} />
          <circle cx="128.5" cy="155.5" r="1.6" fill="#fff" />
          <circle cx="168.5" cy="155.5" r="1.6" fill="#fff" />
        </>
      )}
      {/* Nose */}
      <ellipse cx="150" cy="172" rx="6" ry="4.5" fill={line} />
      <path d="M150 176 L150 188 M150 188 Q142 196 137 192 M150 188 Q158 196 163 192"
        fill="none" stroke={line} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

function AnimalRabbit({ accessories, line = '#3d2a1c', fur, reaction = 'idle' }) {
  const blink = reaction === 'blink';
  return (
    <g>
      {/* Long ears */}
      <ellipse cx="118" cy="70" rx="14" ry="46" fill={fur.main} stroke={line} strokeWidth="2.5" />
      <ellipse cx="118" cy="74" rx="7" ry="36" fill="#f9c7d1" opacity="0.7" />
      <ellipse cx="182" cy="70" rx="14" ry="46" fill={fur.main} stroke={line} strokeWidth="2.5" />
      <ellipse cx="182" cy="74" rx="7" ry="36" fill="#f9c7d1" opacity="0.7" />
      {/* Head */}
      <ellipse cx="150" cy="168" rx="72" ry="68" fill={fur.main} stroke={line} strokeWidth="3" />
      {/* Cheeks */}
      <ellipse cx="104" cy="180" rx="11" ry="6" fill={fur.cheek} opacity="0.6" />
      <ellipse cx="196" cy="180" rx="11" ry="6" fill={fur.cheek} opacity="0.6" />
      {/* Eyes */}
      {blink ? (
        <>
          <path d="M126 162 Q132 158 138 162" fill="none" stroke={line} strokeWidth="3" strokeLinecap="round" />
          <path d="M162 162 Q168 158 174 162" fill="none" stroke={line} strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="132" cy="162" rx="4.5" ry="6.5" fill={line} />
          <ellipse cx="168" cy="162" rx="4.5" ry="6.5" fill={line} />
          <circle cx="130.7" cy="160" r="1.4" fill="#fff" />
          <circle cx="166.7" cy="160" r="1.4" fill="#fff" />
        </>
      )}
      {/* Nose & mouth */}
      <path d="M146 182 Q150 178 154 182 Q152 188 150 188 Q148 188 146 182 Z" fill="#e07a93" stroke={line} strokeWidth="1.5" />
      <path d="M150 188 L150 196 M150 196 Q144 202 140 198 M150 196 Q156 202 160 198"
        fill="none" stroke={line} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

function AnimalFox({ accessories, line = '#3d2a1c', fur, reaction = 'idle' }) {
  const blink = reaction === 'blink';
  return (
    <g>
      {/* Triangle ears */}
      <path d="M90 110 L98 56 L130 96 Z" fill={fur.main} stroke={line} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M100 96 L102 70 L120 92 Z" fill="#3d2a1c" opacity="0.85" />
      <path d="M210 110 L202 56 L170 96 Z" fill={fur.main} stroke={line} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M200 96 L198 70 L180 92 Z" fill="#3d2a1c" opacity="0.85" />
      {/* Head — slightly angular */}
      <path d="M76 158 Q86 220 150 232 Q214 220 224 158 Q220 110 150 102 Q80 110 76 158 Z"
        fill={fur.main} stroke={line} strokeWidth="3" strokeLinejoin="round" />
      {/* White face mask */}
      <path d="M112 168 Q150 240 188 168 Q160 200 150 200 Q140 200 112 168 Z"
        fill="#faf2dc" stroke={line} strokeWidth="2" strokeLinejoin="round" />
      {/* Cheeks */}
      <ellipse cx="102" cy="186" rx="10" ry="6" fill={fur.cheek} opacity="0.55" />
      <ellipse cx="198" cy="186" rx="10" ry="6" fill={fur.cheek} opacity="0.55" />
      {/* Eyes */}
      {blink ? (
        <>
          <path d="M124 160 Q132 156 140 160" fill="none" stroke={line} strokeWidth="3" strokeLinecap="round" />
          <path d="M160 160 Q168 156 176 160" fill="none" stroke={line} strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="132" cy="160" rx="5" ry="6.5" fill={line} />
          <ellipse cx="168" cy="160" rx="5" ry="6.5" fill={line} />
          <circle cx="130.5" cy="157.5" r="1.6" fill="#fff" />
          <circle cx="166.5" cy="157.5" r="1.6" fill="#fff" />
        </>
      )}
      {/* Nose & mouth */}
      <ellipse cx="150" cy="186" rx="6" ry="4.5" fill={line} />
      <path d="M150 190 L150 202 M150 202 Q144 208 140 204 M150 202 Q156 208 160 204"
        fill="none" stroke={line} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

const ANIMALS = {
  bear:   { Comp: AnimalBear,   ko: '곰',   en: 'Bear' },
  rabbit: { Comp: AnimalRabbit, ko: '토끼', en: 'Rabbit' },
  fox:    { Comp: AnimalFox,    ko: '여우', en: 'Fox' },
};

function PolarisAnimal({ species = 'bear', size = 220, accessories = {}, reaction = 'idle', furOverride, line = '#3d2a1c' }) {
  const fur = furOverride || window.POLARIS.FUR[species];
  const meta = ANIMALS[species] || ANIMALS.bear;
  const A = meta.Comp;
  return (
    <svg width={size} height={size} viewBox="0 0 300 300" style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        <filter id="anim-soft" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="0.4" />
        </filter>
      </defs>
      <g filter="url(#anim-soft)">
        <A line={line} fur={fur} reaction={reaction} />
        {/* Accessory layers — order matters: scarf back → glasses → hat */}
        <Accessory id={accessories.acc === 's_scarf' ? 's_scarf' : null} fur={fur} />
        <Accessory id={accessories.acc === 's_glass' ? 's_glass' : null} fur={fur} />
        <Accessory id={accessories.acc === 's_ribbon' ? 's_ribbon' : null} fur={fur} />
        <Accessory id={accessories.hat} fur={fur} />
      </g>
    </svg>
  );
}

// Small star-shard SVG with sketchy edges
function ShardStar({ size = 16, color = '#d99c2c', line = '#3d2a1c', spin = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0, animation: spin ? 'shard-spin 2.4s linear infinite' : 'none' }}>
      <path d="M12 2 L13.6 9.5 L21 11 L14.4 14 L13.4 22 L11 15.6 L3 14.5 L9.6 10.4 Z"
        fill={color} stroke={line} strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

window.PolarisAnimal = PolarisAnimal;
window.ShardStar = ShardStar;
window.POLARIS_ANIMALS_META = ANIMALS;
