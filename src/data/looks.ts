/**
 * Looks (a.k.a. "fits") are the unit of purchase in v2.
 * Each look has 3-6 items, an archetype, a stylist, a why-this-works note,
 * a 3-swatch palette (Fit DNA), and 1-2 swap alternatives per item.
 */

export type ItemSlot = 'outerwear' | 'top' | 'bottom' | 'shoes' | 'bag' | 'accessory';

export type Item = {
  slot: ItemSlot;
  name: string;
  brand: string;
  price: number; // EUR
  swatch: string; // hex
};

export type SwapAlt = {
  forSlot: ItemSlot;
  item: Item;
  delta: number; // price delta vs original (signed)
};

export type Look = {
  id: string;
  title: string;
  archetypeId: string;
  stylistId: string;
  why: string; // why this works — short stylist note
  palette: [string, string, string]; // FitDNA swatches
  silhouette: 'column' | 'A-line' | 'oversized' | 'fitted' | 'layered';
  texture: 'matte' | 'glossy' | 'soft' | 'crisp' | 'mixed';
  items: Item[];
  swaps: SwapAlt[];
  saves: number;
};

const i = (slot: ItemSlot, name: string, brand: string, price: number, swatch: string): Item =>
  ({ slot, name, brand, price, swatch });

export const LOOKS: Look[] = [
  {
    id: 'l-iris-01',
    title: 'Concrete Sunday',
    archetypeId: 'architect',
    stylistId: 'iris',
    why: 'A column from neck to ankle in three near-identical greys. The body becomes the silhouette; the clothes are scaffolding. Break the line only at the wrist.',
    palette: ['#3a3a38', '#7a7977', '#bdbab4'],
    silhouette: 'column',
    texture: 'matte',
    items: [
      i('outerwear', 'long wool overcoat', 'lemaire', 1490, '#3a3a38'),
      i('top', 'merino crew', 'studio nicholson', 240, '#7a7977'),
      i('bottom', 'wide pleated trouser', 'the row', 880, '#7a7977'),
      i('shoes', 'derby in graphite', 'guidi', 720, '#2c2c2a'),
      i('accessory', 'oxidised cuff', 'm.cohen', 310, '#5a5a58'),
    ],
    swaps: [
      { forSlot: 'outerwear', item: i('outerwear', 'wool car coat', 'auralee', 980, '#3a3a38'), delta: -510 },
      { forSlot: 'shoes', item: i('shoes', 'leather oxford', 'church\'s', 580, '#2c2c2a'), delta: -140 },
    ],
    saves: 1840,
  },
  {
    id: 'l-mira-01',
    title: 'After the Show',
    archetypeId: 'artist',
    stylistId: 'mira',
    why: 'Saturated rust against cream is the warmest contrast you can pull off without effort. The boot anchors the look — keep everything else loose.',
    palette: ['#c5302c', '#efe6d4', '#3b2620'],
    silhouette: 'oversized',
    texture: 'mixed',
    items: [
      i('outerwear', 'rust corduroy chore', 'bode', 720, '#c5302c'),
      i('top', 'cream silk camisole', 'lou dallas', 290, '#efe6d4'),
      i('bottom', 'wide jean in ecru', 'b sides', 410, '#dbd3bd'),
      i('shoes', 'square-toe boot', 'marsell', 680, '#3b2620'),
      i('bag', 'soft leather hobo', 'khaite', 1290, '#3b2620'),
    ],
    swaps: [
      { forSlot: 'top', item: i('top', 'cream cotton tank', 'cou cou', 95, '#efe6d4'), delta: -195 },
    ],
    saves: 2310,
  },
  {
    id: 'l-bram-01',
    title: 'Tuesday Off',
    archetypeId: 'drifter',
    stylistId: 'bram',
    why: 'Worn-in green moves. Pair it with anything beige and shoes that look like you walked here. The bag is what makes it not laundry day.',
    palette: ['#6a7d54', '#d6c9a6', '#2a2624'],
    silhouette: 'fitted',
    texture: 'soft',
    items: [
      i('top', 'olive sweat zip-up', 'auralee', 380, '#6a7d54'),
      i('bottom', 'beige carpenter pant', 'orslow', 320, '#d6c9a6'),
      i('shoes', 'suede runner', 'hoka x satisfy', 220, '#a89a78'),
      i('bag', 'canvas tote, painted', 'studio one-off', 140, '#2a2624'),
    ],
    swaps: [
      { forSlot: 'shoes', item: i('shoes', 'classic gum-sole sneaker', 'salomon', 180, '#a89a78'), delta: -40 },
    ],
    saves: 980,
  },
  {
    id: 'l-noor-01',
    title: 'A Quiet Edit',
    archetypeId: 'curator',
    stylistId: 'noor',
    why: 'Deep navy reads as black at night and as a colour in daylight — the whole point of curatorial dressing. One metal, no logos, leather of the same family.',
    palette: ['#1c2540', '#a0a0a0', '#2a221c'],
    silhouette: 'column',
    texture: 'crisp',
    items: [
      i('outerwear', 'navy single-breast', 'jil sander', 1850, '#1c2540'),
      i('top', 'white poplin shirt', 'totême', 290, '#f1ede4'),
      i('bottom', 'navy straight trouser', 'jil sander', 720, '#1c2540'),
      i('shoes', 'penny loafer', 'g.h. bass', 220, '#2a221c'),
      i('accessory', 'gold-plated chain', 'sophie buhai', 480, '#c4a55c'),
    ],
    swaps: [
      { forSlot: 'outerwear', item: i('outerwear', 'navy double-breast', 'todd snyder', 690, '#1c2540'), delta: -1160 },
    ],
    saves: 3240,
  },
  {
    id: 'l-jun-01',
    title: 'Drift Lines',
    archetypeId: 'drifter',
    stylistId: 'jun',
    why: 'Two soft volumes — coat over a hoodie — held together by one severe shoe. The point is the contradiction.',
    palette: ['#bcb6a4', '#535047', '#0e0e0d'],
    silhouette: 'layered',
    texture: 'soft',
    items: [
      i('outerwear', 'unstructured oat coat', 'auralee', 1100, '#bcb6a4'),
      i('top', 'olive heavyweight hoodie', 'lady white', 180, '#535047'),
      i('bottom', 'black wide drawstring', 'kapital', 420, '#0e0e0d'),
      i('shoes', 'leather kiltie', 'hender scheme', 720, '#0e0e0d'),
    ],
    swaps: [],
    saves: 760,
  },
  {
    id: 'l-tashi-01',
    title: 'Red Room',
    archetypeId: 'artist',
    stylistId: 'tashi',
    why: 'A red shirt is a sentence. Everything else is grammar — keep it dark and don\'t over-explain.',
    palette: ['#c5302c', '#0e0e0d', '#3b2620'],
    silhouette: 'fitted',
    texture: 'crisp',
    items: [
      i('top', 'red boxy western', 'wales bonner', 540, '#c5302c'),
      i('bottom', 'black 5-pocket', 'a.p.c.', 220, '#0e0e0d'),
      i('shoes', 'beat-up service boot', 'viberg (resole)', 380, '#3b2620'),
      i('accessory', 'tortoise sunglass', 'jacques marie mage', 590, '#3b2620'),
    ],
    swaps: [
      { forSlot: 'top', item: i('top', 'red oxford button-up', 'drake\'s', 210, '#c5302c'), delta: -330 },
    ],
    saves: 1410,
  },
  {
    id: 'l-ren-01',
    title: 'House Lights Up',
    archetypeId: 'salesman',
    stylistId: 'ren',
    why: 'Yellow at night is a flare. Make sure the texture is doing the loud part — leather, gloss, something the room can see.',
    palette: ['#e7c341', '#0e0e0d', '#a07020'],
    silhouette: 'fitted',
    texture: 'glossy',
    items: [
      i('outerwear', 'lacquered yellow blouson', 'jw anderson', 980, '#e7c341'),
      i('top', 'black ribbed turtleneck', 'lemaire', 320, '#0e0e0d'),
      i('bottom', 'patent leather trouser', 'gucci', 1490, '#0e0e0d'),
      i('shoes', 'cuban-heel boot', 'r.m. williams', 690, '#a07020'),
    ],
    swaps: [],
    saves: 1820,
  },
  {
    id: 'l-mira-02',
    title: 'Gallery Opening',
    archetypeId: 'owner',
    stylistId: 'mira',
    why: 'Pink in dressmaker pieces, not streetwear. The shoe should be the most expensive thing in the room and the least visible.',
    palette: ['#ec9db2', '#1c1916', '#bea58c'],
    silhouette: 'A-line',
    texture: 'mixed',
    items: [
      i('outerwear', 'rose wool cape', 'cecilie bahnsen', 1600, '#ec9db2'),
      i('top', 'pink silk blouse', 'lemaire', 690, '#ec9db2'),
      i('bottom', 'black tulip skirt', 'sacai', 720, '#1c1916'),
      i('shoes', 'kitten-heel slingback', 'manolo', 920, '#bea58c'),
      i('bag', 'beaded clutch', 'staud', 290, '#bea58c'),
    ],
    swaps: [
      { forSlot: 'outerwear', item: i('outerwear', 'rose wool blazer', 'rejina pyo', 720, '#ec9db2'), delta: -880 },
    ],
    saves: 2070,
  },
  {
    id: 'l-iris-02',
    title: 'Storm Glass',
    archetypeId: 'curator',
    stylistId: 'iris',
    why: 'Navy + steel + a gloss — the whole look should look like weather.',
    palette: ['#1c2540', '#9aa0a8', '#0e0e0d'],
    silhouette: 'column',
    texture: 'glossy',
    items: [
      i('outerwear', 'glossy navy mac', 'rains', 220, '#1c2540'),
      i('top', 'steel grey crew', 'sunspel', 130, '#9aa0a8'),
      i('bottom', 'black wide trouser', 'lemaire', 690, '#0e0e0d'),
      i('shoes', 'gloss black derby', 'martens', 220, '#0e0e0d'),
    ],
    swaps: [],
    saves: 1320,
  },
  {
    id: 'l-noor-02',
    title: 'Notes from a Hotel',
    archetypeId: 'writer',
    stylistId: 'noor',
    why: 'White-on-cream is the most underused colour story. Hold it together with one warm leather and a watch you never explain.',
    palette: ['#efe6d4', '#dbd3bd', '#3b2620'],
    silhouette: 'fitted',
    texture: 'soft',
    items: [
      i('top', 'cream merino polo', 'auralee', 380, '#efe6d4'),
      i('bottom', 'sand pleated chino', 'drake\'s', 320, '#dbd3bd'),
      i('shoes', 'cognac penny loafer', 'crockett & jones', 590, '#3b2620'),
      i('accessory', 'vintage steel watch', 'cartier (pre-owned)', 2400, '#9aa0a8'),
    ],
    swaps: [
      { forSlot: 'accessory', item: i('accessory', 'leather strap watch', 'timex marlin', 220, '#9aa0a8'), delta: -2180 },
    ],
    saves: 1980,
  },
  {
    id: 'l-bram-02',
    title: 'Soft Errands',
    archetypeId: 'writer',
    stylistId: 'bram',
    why: 'When in doubt, oat against oat. The shoe ends the sentence.',
    palette: ['#dbd3bd', '#bcb6a4', '#0e0e0d'],
    silhouette: 'oversized',
    texture: 'soft',
    items: [
      i('top', 'oat hooded sweat', 'lady white', 240, '#dbd3bd'),
      i('bottom', 'oat fleece sweat', 'auralee', 320, '#bcb6a4'),
      i('shoes', 'black runner', 'hoka', 180, '#0e0e0d'),
    ],
    swaps: [],
    saves: 540,
  },
  {
    id: 'l-jun-02',
    title: 'Civic Ceremony',
    archetypeId: 'architect',
    stylistId: 'jun',
    why: 'Black is rarely the answer; this is when it is. The volume of the coat does the speaking.',
    palette: ['#0e0e0d', '#1c1916', '#3a3a38'],
    silhouette: 'oversized',
    texture: 'matte',
    items: [
      i('outerwear', 'black oversized wool coat', 'the row', 4200, '#0e0e0d'),
      i('top', 'black silk crewneck', 'rick owens', 690, '#0e0e0d'),
      i('bottom', 'black tapered wool trouser', 'lemaire', 690, '#1c1916'),
      i('shoes', 'black side-zip boot', 'maison margiela', 1290, '#0e0e0d'),
    ],
    swaps: [
      { forSlot: 'outerwear', item: i('outerwear', 'black wool overcoat', 'cos atelier', 590, '#0e0e0d'), delta: -3610 },
    ],
    saves: 2900,
  },
];

export function looksByStylist(stylistId: string): Look[] {
  return LOOKS.filter((l) => l.stylistId === stylistId);
}
export function looksByArchetype(archetypeId: string): Look[] {
  return LOOKS.filter((l) => l.archetypeId === archetypeId);
}
export function lookById(id: string): Look | undefined {
  return LOOKS.find((l) => l.id === id);
}
export function lookTotal(l: Look): number {
  return l.items.reduce((s, it) => s + it.price, 0);
}

/** Score looks against a user's archetype blend. Higher = better match. */
export function scoreLook(l: Look, blend: Record<string, number>): number {
  return blend[l.archetypeId] ?? 0;
}
