export type Service = {
  name: string;
  detail: string;
  image: string;
  tip: string;
  price: number | null;
  confirmed: boolean;
  visible: boolean;
};
// Set price in pounds. Only list the combined service once confirmed.
export const services: Service[] = [
  {
    name: 'Standard haircut',
    image: 'craft',
    tip: 'Show where you want the fringe to sit and how much ear you want showing. Bring a photo if you have one.',
    detail: 'Scissors, clippers or both. Keep your usual shape or change it up.',
    price: null,
    confirmed: true,
    visible: true,
  },
  {
    name: 'Skin fade',
    image: 'hero',
    tip: 'Tell us where you want the blend to start. Low sits close to the ear, mid sits further up and high takes more weight off the sides.',
    detail: 'Blended down to the skin. Choose a low, mid or high finish.',
    price: null,
    confirmed: true,
    visible: true,
  },
  {
    name: 'Beard trim',
    image: 'trim',
    tip: 'Let us know where you want to keep the length, especially around the chin and moustache.',
    detail: 'Take out the bulk and tidy the lines around your cheeks and neck.',
    price: null,
    confirmed: true,
    visible: true,
  },
  {
    name: 'Haircut and beard',
    image: 'beard',
    tip: 'Show us how you’d like the sides to meet the beard.',
    detail: 'A fresh cut and a beard shape in the same visit.',
    price: null,
    confirmed: false,
    visible: true,
  },
  {
    name: 'Head shave',
    image: 'tools',
    tip: 'Tell us how close you want to go and mention any sensitive areas before we start.',
    detail: 'A close shave across the whole head.',
    price: null,
    confirmed: true,
    visible: true,
  },
  {
    name: 'Children’s haircut',
    image: 'chair',
    tip: 'Bring a photo of a favourite cut. Let us know if your child would prefer scissors around the ears.',
    detail: 'A tidy trim or a new style for younger customers.',
    price: null,
    confirmed: true,
    visible: true,
  },
];
