export const demonstration = true;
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
export const slides = [
  { id: 'hero', alt: 'Barber blending a skin fade with clippers behind the ear' },
  { id: 'craft', alt: 'Barber shaping the top of a cut with scissors and a comb' },
  photos[3],
];
