export interface AslSignItem {
  char: string;
  title: string;
  desc: string;
  palmOrientation: string;
  proTip: string;
  isDynamic: boolean;
  svgInner: string;
}

const S = `fill="#ffffff" stroke="#111111" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"`;
const D = `fill="none" stroke="#111111" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"`;

export const ASL_ALPHABET_LIBRARY: Record<string, AslSignItem> = {
  A: {
    char: 'A',
    title: 'Letter A',
    desc: 'Closed fist with thumb resting upright against the side of the index finger.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Keep the thumb alongside the index finger (not wrapped across the front like S).',
    isDynamic: false,
    svgInner: `
      <path d="M55 110 C50 140 60 158 70 165 L125 165 C135 155 142 135 140 110 Z" ${S}/>
      <rect x="52" y="78" width="21" height="44" rx="10" ${S}/>
      <rect x="71" y="72" width="21" height="48" rx="10" ${S}/>
      <rect x="90" y="68" width="21" height="50" rx="10" ${S}/>
      <rect x="109" y="65" width="22" height="50" rx="10" ${S}/>
      <path d="M126 130 C144 125 150 98 146 72 C144 58 130 58 128 74 C126 92 122 108 114 122" ${S}/>
      <path d="M85 130 Q95 142 95 154" ${D}/>
    `
  },
  B: {
    char: 'B',
    title: 'Letter B',
    desc: 'Four fingers extended straight up together, thumb folded across the palm.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Keep all four fingers pressed snugly together with the thumb tucked flat across the palm.',
    isDynamic: false,
    svgInner: `
      <rect x="56" y="48" width="19" height="75" rx="9" ${S}/>
      <rect x="75" y="28" width="20" height="90" rx="9" ${S}/>
      <rect x="95" y="24" width="20" height="94" rx="9" ${S}/>
      <rect x="115" y="34" width="20" height="85" rx="9" ${S}/>
      <path d="M55 102 C50 132 60 158 72 168 L124 168 C138 156 142 130 136 102 Z" ${S}/>
      <path d="M136 125 C124 108 100 106 78 118 C68 124 72 138 86 136 C104 134 118 138 128 148" ${S}/>
    `
  },
  C: {
    char: 'C',
    title: 'Letter C',
    desc: 'Hand curved in the shape of the letter C.',
    palmOrientation: 'Palm facing sideways (left for right hand)',
    proTip: 'Maintain a smooth C arc between the four curved fingers and opposing thumb.',
    isDynamic: false,
    svgInner: `
      <path d="M72 168 L118 168 C122 152 138 144 152 126 C160 116 152 102 140 110 C126 120 116 128 98 124 C78 118 76 92 92 78 C108 66 130 70 144 78 C156 84 164 68 150 56 C130 40 90 40 68 65 C46 90 50 135 72 168 Z" ${S}/>
      <path d="M82 54 C105 44 132 48 148 60" ${D}/>
      <path d="M76 66 C100 56 126 60 142 70" ${D}/>
    `
  },
  D: {
    char: 'D',
    title: 'Letter D',
    desc: 'Index finger pointing straight up, thumb and other fingers touching in an O.',
    palmOrientation: 'Palm facing forward/slightly side',
    proTip: 'Make sure only the index finger points up while the middle, ring, and pinky touch the thumb.',
    isDynamic: false,
    svgInner: `
      <rect x="114" y="24" width="22" height="96" rx="10" ${S}/>
      <path d="M56 112 C52 140 62 158 72 168 L124 168 C136 155 140 132 136 110 Z" ${S}/>
      <rect x="52" y="84" width="20" height="42" rx="9" ${S}/>
      <rect x="70" y="78" width="20" height="44" rx="9" ${S}/>
      <path d="M88 82 C88 68 112 68 116 86 C120 104 106 122 92 118 Z" ${S}/>
      <path d="M126 132 C142 120 142 96 122 86 C110 80 102 92 112 102 C120 110 118 124 108 132" ${S}/>
    `
  },
  E: {
    char: 'E',
    title: 'Letter E',
    desc: 'Fingers curled in with fingertips resting on the horizontal thumb.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Rest the curled fingertips gently along the top edge of the horizontal thumb.',
    isDynamic: false,
    svgInner: `
      <path d="M55 108 C50 138 60 158 72 168 L126 168 C138 156 142 135 138 108 Z" ${S}/>
      <rect x="54" y="68" width="20" height="40" rx="9" ${S}/>
      <rect x="74" y="62" width="20" height="44" rx="9" ${S}/>
      <rect x="94" y="62" width="20" height="44" rx="9" ${S}/>
      <rect x="114" y="66" width="20" height="42" rx="9" ${S}/>
      <path d="M136 126 C132 106 105 104 70 108 C58 110 60 126 75 126 C98 126 116 128 126 140" ${S}/>
    `
  },
  F: {
    char: 'F',
    title: 'Letter F',
    desc: 'Thumb and index finger form a circle, other three fingers extended straight up.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Opposite of D: touch index and thumb tips while spreading the middle, ring, and pinky fingers.',
    isDynamic: false,
    svgInner: `
      <rect x="52" y="44" width="19" height="78" rx="9" ${S}/>
      <rect x="72" y="28" width="20" height="90" rx="9" ${S}/>
      <rect x="92" y="24" width="20" height="92" rx="9" ${S}/>
      <path d="M55 108 C50 138 60 158 72 168 L124 168 C138 156 142 132 136 108 Z" ${S}/>
      <path d="M112 92 C112 65 148 68 146 98 C144 124 114 128 112 102 Z" ${S}/>
      <circle cx="128" cy="96" r="10" fill="#090d16" stroke="#111111" stroke-width="3.5"/>
    `
  },
  G: {
    char: 'G',
    title: 'Letter G',
    desc: 'Index finger and thumb pointing horizontally to the side in parallel.',
    palmOrientation: 'Palm facing inward toward signer',
    proTip: 'Hold index and thumb parallel horizontally like pinching something small.',
    isDynamic: false,
    svgInner: `
      <path d="M85 168 L135 168 C148 152 152 118 142 88 L92 88 C78 108 78 145 85 168 Z" ${S}/>
      <rect x="34" y="72" width="92" height="22" rx="10" ${S}/>
      <rect x="52" y="102" width="72" height="20" rx="9" ${S}/>
      <path d="M98 122 C84 125 84 148 102 148" ${D}/>
    `
  },
  H: {
    char: 'H',
    title: 'Letter H',
    desc: 'Index and middle fingers extended horizontally together to the side.',
    palmOrientation: 'Palm facing inward toward signer',
    proTip: 'Same horizontal angle as G, but with both the index and middle fingers stacked together.',
    isDynamic: false,
    svgInner: `
      <path d="M88 168 L136 168 C148 152 152 118 142 85 L95 85 C80 105 80 145 88 168 Z" ${S}/>
      <rect x="30" y="68" width="96" height="21" rx="10" ${S}/>
      <rect x="34" y="90" width="92" height="21" rx="10" ${S}/>
      <path d="M78 114 C98 112 116 118 122 132" ${S}/>
    `
  },
  I: {
    char: 'I',
    title: 'Letter I',
    desc: 'Pinky finger extended straight up, other fingers curled with thumb across.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Keep the ring, middle, and index fingers folded down firmly while raising only the pinky.',
    isDynamic: false,
    svgInner: `
      <rect x="50" y="28" width="21" height="90" rx="10" ${S}/>
      <path d="M52 108 C48 138 60 158 72 168 L126 168 C138 156 142 132 138 108 Z" ${S}/>
      <rect x="71" y="72" width="21" height="48" rx="10" ${S}/>
      <rect x="92" y="70" width="21" height="50" rx="10" ${S}/>
      <rect x="113" y="74" width="21" height="46" rx="10" ${S}/>
      <path d="M138 122 C132 98 108 92 84 100 C74 104 78 120 92 118 C110 116 122 124 128 138" ${S}/>
    `
  },
  J: {
    char: 'J',
    title: 'Letter J',
    desc: 'Pinky extended, swooping down and curving in a J motion.',
    palmOrientation: 'Palm rotates from forward to side during J swoop',
    proTip: 'Dynamic sign: start in the I handshape and trace a hook-shaped J in the air with your pinky.',
    isDynamic: true,
    svgInner: `
      <g transform="rotate(-18 100 115)">
        <rect x="50" y="34" width="21" height="86" rx="10" ${S}/>
        <path d="M52 108 C48 138 60 158 72 168 L126 168 C138 156 142 132 138 108 Z" ${S}/>
        <rect x="71" y="72" width="21" height="48" rx="10" ${S}/>
        <rect x="92" y="70" width="21" height="50" rx="10" ${S}/>
        <rect x="113" y="74" width="21" height="46" rx="10" ${S}/>
        <path d="M138 122 C132 98 108 92 84 100 C74 104 78 120 92 118 C110 116 122 124 128 138" ${S}/>
      </g>
      <path d="M40 35 C32 82 55 105 78 82" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" stroke-dasharray="6,6"/>
    `
  },
  K: {
    char: 'K',
    title: 'Letter K',
    desc: 'Index and middle fingers up in a V with thumb tucked between them.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Place the tip of the thumb against the middle knuckle between the raised index and middle fingers.',
    isDynamic: false,
    svgInner: `
      <rect x="86" y="26" width="20" height="90" rx="9" transform="rotate(-8 96 110)" ${S}/>
      <rect x="112" y="26" width="20" height="90" rx="9" transform="rotate(10 122 110)" ${S}/>
      <path d="M55 110 C50 138 60 158 72 168 L126 168 C138 156 142 132 138 110 Z" ${S}/>
      <rect x="52" y="82" width="20" height="44" rx="9" ${S}/>
      <rect x="70" y="78" width="20" height="46" rx="9" ${S}/>
      <path d="M116 135 C122 108 118 82 106 72 C96 66 88 78 94 94 C100 108 96 124 90 136" ${S}/>
    `
  },
  L: {
    char: 'L',
    title: 'Letter L',
    desc: 'Index finger pointing straight up and thumb extended out forming an L.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Form a crisp 90-degree angle between the vertical index finger and horizontal thumb.',
    isDynamic: false,
    svgInner: `
      <rect x="108" y="22" width="22" height="96" rx="10" ${S}/>
      <path d="M118 112 C145 106 168 95 174 108 C180 120 155 138 126 146 Z" ${S}/>
      <path d="M55 110 C50 138 60 158 72 168 L126 168 C136 156 138 135 134 110 Z" ${S}/>
      <rect x="52" y="80" width="20" height="44" rx="9" ${S}/>
      <rect x="71" y="76" width="20" height="46" rx="9" ${S}/>
      <rect x="90" y="74" width="20" height="48" rx="9" ${S}/>
    `
  },
  M: {
    char: 'M',
    title: 'Letter M',
    desc: 'Thumb tucked under the index, middle, and ring fingers.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Drape three fingers (index, middle, ring) over the thumb to represent the three legs of M.',
    isDynamic: false,
    svgInner: `
      <path d="M55 110 C50 138 60 158 72 168 L126 168 C138 156 142 135 138 110 Z" ${S}/>
      <rect x="50" y="84" width="20" height="42" rx="9" ${S}/>
      <path d="M62 110 C56 96 68 86 80 96" ${S}/>
      <rect x="70" y="66" width="22" height="58" rx="10" ${S}/>
      <rect x="92" y="64" width="22" height="60" rx="10" ${S}/>
      <rect x="114" y="68" width="22" height="56" rx="10" ${S}/>
    `
  },
  N: {
    char: 'N',
    title: 'Letter N',
    desc: 'Thumb tucked between the middle and ring fingers, under index and middle.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Drape two fingers (index and middle) over the thumb to represent the two legs of N.',
    isDynamic: false,
    svgInner: `
      <path d="M55 110 C50 138 60 158 72 168 L126 168 C138 156 142 135 138 110 Z" ${S}/>
      <rect x="52" y="82" width="20" height="44" rx="9" ${S}/>
      <rect x="72" y="78" width="20" height="46" rx="9" ${S}/>
      <path d="M84 108 C80 92 94 84 104 96" ${S}/>
      <rect x="94" y="64" width="22" height="60" rx="10" ${S}/>
      <rect x="116" y="68" width="22" height="56" rx="10" ${S}/>
    `
  },
  O: {
    char: 'O',
    title: 'Letter O',
    desc: 'Fingers curved over to touch the thumb tip, forming an O shape.',
    palmOrientation: 'Palm facing sideways/slightly forward',
    proTip: 'Bring all four fingertips together to meet the tip of the thumb in a closed oval.',
    isDynamic: false,
    svgInner: `
      <path d="M68 168 L118 168 C130 150 148 128 146 98 C144 64 116 48 86 56 C58 64 48 96 58 130 C62 146 66 156 68 168 Z" ${S}/>
      <ellipse cx="104" cy="98" rx="18" ry="22" fill="#090d16" stroke="#111111" stroke-width="4"/>
      <path d="M72 68 C88 60 108 62 122 72" ${D}/>
      <path d="M66 80 C84 72 104 74 118 82" ${D}/>
    `
  },
  P: {
    char: 'P',
    title: 'Letter P',
    desc: 'K handshape tilted downward with index pointing forward and middle down.',
    palmOrientation: 'Palm facing downward',
    proTip: 'Form the letter K first, then tip your wrist downward so the middle finger points to the floor.',
    isDynamic: false,
    svgInner: `
      <path d="M95 45 L145 45 C155 65 155 100 140 120 L88 115 Z" ${S}/>
      <rect x="34" y="68" width="86" height="20" rx="9" transform="rotate(-10 75 78)" ${S}/>
      <rect x="65" y="88" width="20" height="75" rx="9" transform="rotate(20 75 120)" ${S}/>
      <circle cx="96" cy="98" r="11" ${S}/>
    `
  },
  Q: {
    char: 'Q',
    title: 'Letter Q',
    desc: 'G handshape tilted downward with thumb and index pointing down.',
    palmOrientation: 'Palm facing downward',
    proTip: 'Form the letter G first, then drop your wrist so thumb and index point straight down.',
    isDynamic: false,
    svgInner: `
      <path d="M70 42 L130 42 C144 62 144 98 128 115 L72 115 C58 98 58 62 70 42 Z" ${S}/>
      <rect x="68" y="92" width="20" height="72" rx="9" ${S}/>
      <rect x="104" y="92" width="20" height="64" rx="9" ${S}/>
    `
  },
  R: {
    char: 'R',
    title: 'Letter R',
    desc: 'Index and middle fingers extended straight up and crossed.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Cross the middle finger over the back of the index finger while holding ring and pinky down with thumb.',
    isDynamic: false,
    svgInner: `
      <rect x="102" y="24" width="20" height="92" rx="9" transform="rotate(-12 112 75)" ${S}/>
      <rect x="88" y="24" width="20" height="92" rx="9" transform="rotate(12 98 75)" ${S}/>
      <path d="M55 110 C50 138 60 158 72 168 L126 168 C138 156 142 132 138 110 Z" ${S}/>
      <rect x="52" y="80" width="20" height="44" rx="9" ${S}/>
      <rect x="71" y="76" width="20" height="46" rx="9" ${S}/>
      <path d="M132 122 C122 100 98 96 76 108 C68 114 74 128 88 124 C106 120 118 128 124 140" ${S}/>
    `
  },
  S: {
    char: 'S',
    title: 'Letter S',
    desc: 'Closed fist with the thumb wrapped tightly across the front of the fingers.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Wrap the thumb horizontally across the middle knuckles of your curled fingers.',
    isDynamic: false,
    svgInner: `
      <path d="M55 110 C50 138 60 158 72 168 L126 168 C138 156 142 132 138 110 Z" ${S}/>
      <rect x="52" y="74" width="21" height="46" rx="10" ${S}/>
      <rect x="72" y="68" width="21" height="50" rx="10" ${S}/>
      <rect x="92" y="66" width="21" height="52" rx="10" ${S}/>
      <rect x="112" y="70" width="21" height="48" rx="10" ${S}/>
      <path d="M138 122 C132 95 100 88 68 100 C56 105 62 122 78 120 C102 116 118 124 126 138" ${S}/>
    `
  },
  T: {
    char: 'T',
    title: 'Letter T',
    desc: 'Closed fist with the thumb tucked between the index and middle fingers.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Tuck the thumb up between the index and middle fingers (one finger draped over thumb).',
    isDynamic: false,
    svgInner: `
      <path d="M55 110 C50 138 60 158 72 168 L126 168 C138 156 142 132 138 110 Z" ${S}/>
      <rect x="50" y="76" width="20" height="44" rx="9" ${S}/>
      <rect x="70" y="70" width="20" height="48" rx="9" ${S}/>
      <rect x="90" y="68" width="20" height="50" rx="9" ${S}/>
      <path d="M104 128 C100 95 102 58 114 58 C126 58 126 95 122 128" ${S}/>
      <rect x="116" y="68" width="22" height="52" rx="10" ${S}/>
    `
  },
  U: {
    char: 'U',
    title: 'Letter U',
    desc: 'Index and middle fingers extended straight up together.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Keep index and middle fingers pressed tightly together (unlike V where they separate).',
    isDynamic: false,
    svgInner: `
      <rect x="92" y="24" width="20" height="92" rx="9" ${S}/>
      <rect x="112" y="26" width="20" height="90" rx="9" ${S}/>
      <path d="M55 110 C50 138 60 158 72 168 L126 168 C138 156 142 132 138 110 Z" ${S}/>
      <rect x="52" y="80" width="20" height="44" rx="9" ${S}/>
      <rect x="72" y="76" width="20" height="46" rx="9" ${S}/>
      <path d="M132 122 C122 100 98 96 76 108 C68 114 74 128 88 124 C106 120 118 128 124 140" ${S}/>
    `
  },
  V: {
    char: 'V',
    title: 'Letter V',
    desc: 'Index and middle fingers extended up and separated in a V shape.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Spread the index and middle fingers apart into a clear V while folding ring and pinky.',
    isDynamic: false,
    svgInner: `
      <rect x="84" y="24" width="20" height="92" rx="9" transform="rotate(-14 94 110)" ${S}/>
      <rect x="114" y="24" width="20" height="92" rx="9" transform="rotate(14 124 110)" ${S}/>
      <path d="M55 110 C50 138 60 158 72 168 L126 168 C138 156 142 132 138 110 Z" ${S}/>
      <rect x="52" y="80" width="20" height="44" rx="9" ${S}/>
      <rect x="72" y="76" width="20" height="46" rx="9" ${S}/>
      <path d="M132 122 C122 100 98 96 76 108 C68 114 74 128 88 124 C106 120 118 128 124 140" ${S}/>
    `
  },
  W: {
    char: 'W',
    title: 'Letter W',
    desc: 'Index, middle, and ring fingers extended up and spread like a W.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Touch the thumb tip to the folded pinky while spreading index, middle, and ring fingers.',
    isDynamic: false,
    svgInner: `
      <rect x="68" y="30" width="19" height="86" rx="9" transform="rotate(-16 78 110)" ${S}/>
      <rect x="94" y="22" width="19" height="92" rx="9" ${S}/>
      <rect x="118" y="30" width="19" height="86" rx="9" transform="rotate(16 128 110)" ${S}/>
      <path d="M55 110 C50 138 60 158 72 168 L126 168 C138 156 142 132 138 110 Z" ${S}/>
      <rect x="50" y="82" width="20" height="44" rx="9" ${S}/>
      <path d="M132 126 C118 104 88 100 62 112 C54 118 60 132 76 128 C98 124 114 130 122 142" ${S}/>
    `
  },
  X: {
    char: 'X',
    title: 'Letter X',
    desc: 'Index finger crooked like a hook, other fingers curled into a fist.',
    palmOrientation: 'Palm facing forward/slightly inward',
    proTip: 'Bend the top two joints of the index finger into a hook while keeping the rest of the fist closed.',
    isDynamic: false,
    svgInner: `
      <path d="M114 105 L114 55 C114 35 82 35 82 58 C82 70 98 70 98 58" fill="#ffffff" stroke="#111111" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M114 105 L114 55 C114 35 82 35 82 58 C82 70 98 70 98 58" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M55 110 C50 138 60 158 72 168 L126 168 C138 156 142 132 138 110 Z" ${S}/>
      <rect x="52" y="80" width="20" height="44" rx="9" ${S}/>
      <rect x="72" y="76" width="20" height="46" rx="9" ${S}/>
      <rect x="92" y="74" width="20" height="48" rx="9" ${S}/>
      <path d="M134 122 C126 98 102 92 78 102 C68 108 74 122 88 120 C108 116 120 124 126 138" ${S}/>
    `
  },
  Y: {
    char: 'Y',
    title: 'Letter Y',
    desc: 'Thumb and pinky extended wide out (shaka sign), middle three fingers curled.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Extend both the thumb and pinky outward while folding the index, middle, and ring fingers.',
    isDynamic: false,
    svgInner: `
      <path d="M62 110 C42 88 26 62 36 52 C46 42 66 72 76 96 Z" ${S}/>
      <path d="M128 115 C150 92 170 68 160 56 C150 46 128 74 116 98 Z" ${S}/>
      <path d="M58 108 C54 138 62 158 74 168 L124 168 C136 156 140 135 134 108 Z" ${S}/>
      <rect x="66" y="74" width="21" height="48" rx="10" ${S}/>
      <rect x="87" y="70" width="21" height="50" rx="10" ${S}/>
      <rect x="108" y="74" width="21" height="48" rx="10" ${S}/>
      <path d="M96 125 L96 148" ${D}/>
    `
  },
  Z: {
    char: 'Z',
    title: 'Letter Z',
    desc: 'Index finger extended up and traces the letter Z in the air.',
    palmOrientation: 'Palm facing forward',
    proTip: 'Dynamic sign: extend the index finger and draw a sharp zig-zag Z trajectory in the air.',
    isDynamic: true,
    svgInner: `
      <rect x="108" y="34" width="21" height="86" rx="10" transform="rotate(-10 118 85)" ${S}/>
      <path d="M55 112 C50 140 60 158 72 168 L126 168 C138 156 142 135 138 112 Z" ${S}/>
      <rect x="52" y="82" width="20" height="44" rx="9" ${S}/>
      <rect x="71" y="78" width="20" height="46" rx="9" ${S}/>
      <rect x="90" y="76" width="20" height="48" rx="9" ${S}/>
      <path d="M134 124 C126 100 102 94 78 104 C68 110 74 124 88 122 C108 118 120 126 126 140" ${S}/>
      <path d="M72 24 L132 24 L76 58 L136 58" fill="none" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5,5"/>
    `
  },
  ' ': {
    char: ' ',
    title: 'Space / Pause',
    desc: 'Natural rhythmic pause or slight lateral hand shift between signed words.',
    palmOrientation: 'Neutral signing space',
    proTip: 'Hold the final letter of a word briefly or shift slightly right before fingerspelling the next word.',
    isDynamic: false,
    svgInner: `
      <rect x="35" y="78" width="130" height="44" rx="22" fill="#0f172a" stroke="#475569" stroke-dasharray="6,6" stroke-width="3"/>
      <text x="100" y="105" font-size="15" font-weight="bold" fill="#94a3b8" text-anchor="middle" letter-spacing="2">SPACE</text>
    `
  }
};

export const ASL_ALPHABET_LIST: AslSignItem[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  .split('')
  .map((letter) => ASL_ALPHABET_LIBRARY[letter]);

export interface AslFingerspellQuizItem {
  id: string;
  word: string;
  hint: string;
  options: string[];
  rewardCoins: number;
}

export const ASL_FINGERSPELL_QUIZZES: AslFingerspellQuizItem[] = [
  {
    id: 'quiz-hello',
    word: 'HELLO',
    hint: 'A universal 5-letter greeting.',
    options: ['HELLO', 'WORLD', 'PEACE', 'WATER'],
    rewardCoins: 0.25
  },
  {
    id: 'quiz-peace',
    word: 'PEACE',
    hint: 'Core United Nations mission (starts with P-E-A...).',
    options: ['PEACE', 'PLAZA', 'LEARN', 'VOICE'],
    rewardCoins: 0.25
  },
  {
    id: 'quiz-thank',
    word: 'THANK',
    hint: 'Expressing gratitude (5 letters).',
    options: ['THANK', 'THINK', 'TRUST', 'TABLE'],
    rewardCoins: 0.5
  },
  {
    id: 'quiz-unity',
    word: 'UNITY',
    hint: 'Bringing communities together across languages.',
    options: ['UNITY', 'UNION', 'URBAN', 'SOUND'],
    rewardCoins: 0.5
  }
];
