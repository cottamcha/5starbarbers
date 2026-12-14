export const steps = [
  {
    label: 'Length',
    title: 'Current length',
    images: ['high', 'crop', 'classic', 'flow'],
    choices: [
      ['Very short', 'Buzzed or close to the scalp'],
      ['Short', 'A little length to work with on top'],
      ['Medium', 'Enough to sweep to one side'],
      ['Long', 'Past the ears or longer'],
    ],
  },
  {
    label: 'Texture',
    title: 'Natural texture',
    images: ['classic', 'flow', 'taper', 'mid'],
    choices: [
      ['Straight', 'Sits flat or falls straight'],
      ['Wavy', 'Loose bends and waves'],
      ['Curly', 'Defined loops or ringlets'],
      ['Coily', 'Tight curls or coils'],
    ],
  },
  {
    label: 'Sides',
    title: 'Fade height',
    images: ['low', 'mid', 'high', 'taper', 'classic'],
    choices: [
      ['Low fade', 'A close blend just above the ears'],
      ['Mid fade', 'A blend halfway up the sides'],
      ['High fade', 'Close sides up to the temples'],
      ['Taper', 'Just the temples and neckline'],
      ['No fade', 'Keep the sides natural'],
    ],
  },
  {
    label: 'Upkeep',
    title: 'Daily styling',
    images: ['high', 'crop', 'classic'],
    choices: [
      ['Low', 'Wash and go'],
      ['Medium', 'A few minutes and a little product'],
      ['High', 'Happy to style it every day'],
    ],
  },
  {
    label: 'Beard',
    title: 'Beard styling',
    images: ['beard', 'taper'],
    choices: [
      ['Include beard', 'Shape the beard to suit the cut'],
      ['Hair only', 'Leave the beard out'],
    ],
  },
];

// First match wins. The fade choice is applied separately so the selected height is always respected.
type Top = {
  name: string;
  image: string;
  ask: string;
  lengths: number[];
  textures?: number[];
  styling?: number[];
};
export const tops: Top[] = [
  {
    name: 'Buzz cut',
    image: 'high',
    ask: 'Keep the top close and even. Check the guard length with me first.',
    lengths: [0],
  },
  {
    name: 'Short curls',
    image: 'mid',
    ask: 'Keep the natural curl on top and shape a neat silhouette.',
    lengths: [1],
    textures: [2, 3],
  },
  {
    name: 'Short fringe',
    image: 'low',
    ask: 'Cut a soft fringe that falls forward without styling.',
    lengths: [1],
    textures: [0, 1],
    styling: [0],
  },
  {
    name: 'Textured crop',
    image: 'crop',
    ask: 'Keep the fringe short and add movement through the top.',
    lengths: [1],
  },
  {
    name: 'Rounded coils',
    image: 'mid',
    ask: 'Keep the coils full at the crown and round off the outline.',
    lengths: [2, 3],
    textures: [3],
  },
  {
    name: 'Shaped curls',
    image: 'taper',
    ask: 'Keep length through the crown and shape the curls without flattening them.',
    lengths: [2, 3],
    textures: [2, 3],
  },
  {
    name: 'Brush back',
    image: 'classic',
    ask: 'Leave the front long and shape the crown so the top brushes back.',
    lengths: [2, 3],
    textures: [0, 1],
    styling: [2],
  },
  {
    name: 'Side part',
    image: 'classic',
    ask: 'Leave enough on top to comb across along my natural part.',
    lengths: [2, 3],
    styling: [1, 2],
    textures: [0],
  },
  {
    name: 'Layered flow',
    image: 'flow',
    ask: 'Keep the length on top and cut soft layers that fall away from my face.',
    lengths: [2, 3],
  },
];
export const textureAdvice = [
  'Keep the edges soft where straight hair sticks out.',
  'Follow the natural wave as it dries.',
  'Allow for the curls springing back as they dry.',
  'Check the shape with the coils dry to allow for shrinkage.',
];
export const sideReferences = ['low', 'mid', 'high', 'taper', ''];
export const upkeep = [
  'Choose a shape that sits naturally without product.',
  'Show me a quick way to style it with one product.',
  'Leave enough definition for a deliberate daily finish.',
];
