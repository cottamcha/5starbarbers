export const demonstration = false;
export const imagePath = (id: string) => '/photos/' + id + '.webp';
export const categories = [
  'Low fades',
  'Mid fades',
  'High fades',
  'Taper fades',
  'Textured cuts',
  'Classic cuts',
  'Beard styles',
];
export const photos = [
  {
    id: 'low',
    title: 'Low fade crop',
    category: 0,
    alt: 'Wavy fringe with a low fade curving around the ear',
  },
  {
    id: 'mid',
    title: 'Mid fade curls',
    category: 1,
    alt: 'Short tight curls blended down from the middle of the sides',
  },
  {
    id: 'classic',
    title: 'Classic side part',
    category: 5,
    alt: 'Dark hair combed back with a precise side parting',
  },
  {
    id: 'taper',
    title: 'Curly taper',
    category: 3,
    alt: 'Loose curls with a soft taper at the temple',
  },
  {
    id: 'high',
    title: 'High fade buzz',
    category: 2,
    alt: 'Very short buzz cut with a high skin fade',
  },
  { id: 'beard', title: 'Full beard', category: 6, alt: 'Full dark beard with a defined cheek line' },
  {
    id: 'crop',
    title: 'Textured crop',
    category: 4,
    alt: 'Choppy textured fringe with shorter scissor-cut sides',
  },
  {
    id: 'flow',
    title: 'Layered flow',
    category: 5,
    alt: 'Medium length wavy hair swept away from the face',
  },
];
export const scenes: Record<string, string> = {
  campaign: 'A barber working on a close fade below dark waves with chrome clippers',
  chair: 'An empty leather barber chair in front of a mirror',
  tools: 'Scissors, a comb and clippers on a worktop',
  tea: 'Two glasses of tea on a rain-streaked windowsill',
  trim: 'A barber shaping the underside of a full beard',
  beard: 'A shaped full beard and fresh haircut',
  hero: 'Barber blending a skin fade with clippers behind the ear',
  craft: 'Barber shaping the top of a cut with scissors and a comb',
};
export type Look = (typeof photos)[number];
export const lookNotes: Record<
  string,
  { length: string; texture: string[]; effort: string; ask: string }
> = {
  low: {
    length: 'Short',
    texture: ['Straight', 'Wavy'],
    effort: 'Low',
    ask: 'Keep the fade low around the ears and leave enough on top for a short, soft fringe.',
  },
  mid: {
    length: 'Short',
    texture: ['Curly', 'Coily'],
    effort: 'Low',
    ask: 'Start the fade halfway up the sides. Keep the curls on top short and even, with a clear outline.',
  },
  high: {
    length: 'Very short',
    texture: ['Straight', 'Wavy', 'Curly', 'Coily'],
    effort: 'Low',
    ask: 'Take the fade high and keep the top close and even. Check the clipper length with me first.',
  },
  classic: {
    length: 'Medium',
    texture: ['Straight', 'Wavy'],
    effort: 'High',
    ask: 'Work with my natural part. Keep the front long enough to sweep back and tidy the sides with scissors.',
  },
  taper: {
    length: 'Medium',
    texture: ['Curly', 'Coily', 'Wavy'],
    effort: 'Medium',
    ask: 'Tidy just the temples and neckline. Leave the sides fuller and let the curls sit naturally on top.',
  },
  beard: {
    length: 'Full beard',
    texture: [],
    effort: 'Medium',
    ask: 'Keep the length at the chin, shape the cheeks and blend the sideburns into the beard.',
  },
  crop: {
    length: 'Short',
    texture: ['Straight', 'Wavy'],
    effort: 'Medium',
    ask: 'Cut in some movement at the crown. Leave a broken-up fringe I can push forward with my fingers.',
  },
  flow: {
    length: 'Longer',
    texture: ['Wavy', 'Straight'],
    effort: 'Medium',
    ask: 'Keep the length around the ears. Add light layers so the hair sweeps away from my face.',
  },
};
