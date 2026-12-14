export const shop = {
  name: 'Five Stars Hair Masters',
  short: 'Five Stars',
  street: '430 Blackpool Road',
  district: 'Ashton-on-Ribble',
  city: 'Preston',
  county: 'Lancashire',
  postcode: 'PR2 2DX',
  phone: '07908 452225', // Provisional. Confirm before launch.
  timezone: 'Europe/London',
  social: [] as { label: string; url: string }[],
};
// Leave these empty until confirmed by the owner.
export const visitDetails = { parking: '', access: '', shopfront: '' };
export const address = [shop.street, shop.district, shop.city, shop.postcode].join(', ');
export const directions =
  'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(address + ', UK');
export const call = 'tel:' + shop.phone.replace(/\s/g, '').replace(/^0/, '+44');

export type Hours = readonly [string, string] | null;
export const weekdays = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];
// Provisional local time, Monday first. null closes a day.
export const weekly: Hours[] = [
  ['09:00', '19:00'],
  ['09:00', '19:00'],
  ['09:00', '19:00'],
  ['09:00', '19:00'],
  ['09:00', '19:00'],
  ['07:30', '19:00'],
  ['09:30', '17:30'],
];
export const holidays: Record<string, Hours> = {
  // 'YYYY-MM-DD': null,
  // 'YYYY-MM-DD': ['10:00','15:00'],
};
export const pages = [
  ['Home', '/'],
  ['Services', '/services/'],
  ['Lookbook', '/lookbook/'],
  ['Our Story', '/our-story/'],
  ['Visit Us', '/visit-us/'],
  ['Cut Finder', '/cut-finder/'],
] as const;
export const team: { name: string; approved: boolean; bio: string; portrait: string }[] = [
  { name: 'Aras', approved: false, bio: '', portrait: '' },
  { name: 'Salah', approved: false, bio: '', portrait: '' },
];
export const reviews: { quote: string; author: string; source: string; verified: boolean }[] = [];
export const faqs = [
  [
    'Do I need to book?',
    'Just walk in during opening hours. If you’re coming close to closing time, give us a ring first.',
  ],
  [
    'Where can I find you?',
    'We’re at ' + address + ', in the Lane Ends area. Use Get directions for a route to the shop.',
  ],
  [
    'Can I bring a photo?',
    'Please do. A side view helps us see the blend you’re after. Bring a photo of the front too if you have one.',
  ],
  [
    'What if I’m unsure about a cut?',
    'Tell us how you wear your hair and how much time you spend styling it. We’ll talk through the options before we start.',
  ],
  ['How much will my cut cost?', 'Ask in the shop or call for a price before you visit.'],
];
