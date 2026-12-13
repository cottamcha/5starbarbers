export type Service = {
  name: string;
  detail: string;
  price: number | null;
  confirmed: boolean;
  visible: boolean;
};
// Set price in pounds. Only list the combined service once confirmed.
export const services: Service[] = [
  {
    name: 'Standard haircut',
    detail: 'Scissors, clippers or both. Keep your usual shape or change it up.',
    price: null,
    confirmed: true,
    visible: true,
  },
  {
    name: 'Skin fade',
    detail: 'Blended down to the skin. Choose a low, mid or high finish.',
    price: null,
    confirmed: true,
    visible: true,
  },
  {
    name: 'Beard trim',
    detail: 'Take out the bulk and tidy the lines around your cheeks and neck.',
    price: null,
    confirmed: true,
    visible: true,
  },
  {
    name: 'Haircut and beard',
    detail: 'A fresh cut and a beard shape in the same visit.',
    price: null,
    confirmed: false,
    visible: true,
  },
  {
    name: 'Head shave',
    detail: 'A close shave across the whole head.',
    price: null,
    confirmed: true,
    visible: true,
  },
  {
    name: 'Children’s haircut',
    detail: 'A tidy trim or a new style for younger customers.',
    price: null,
    confirmed: true,
    visible: true,
  },
];
