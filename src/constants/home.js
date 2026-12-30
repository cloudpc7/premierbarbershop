import { SERVICE_LINKS } from './navigation.js';
import { site } from './seo.js';

// The words, photos and reviews of the home page, from the Figma design. To add a photo, see README.md.
const [haircut, beardTrim, shave] = site.services;
const [haircutPage, beardTrimPage, shavePage] = SERVICE_LINKS;

export const HERO = {
  title: 'Fresh fades. Sharp lines. Your Rialto barbershop.',
  subtitle: 'Fades, shaves and beard work from barbers who take pride in the craft. Walk out sharp.',
  art: 'logo',
  artAlt: 'Premier Barbers, est. 2015',
};

export const SERVICES = {
  title: 'Haircuts, beard trims and shaves',
  intro: 'Everything you need to look and feel your best.',
  items: [
    {
      name: haircut,
      to: haircutPage.to,
      description: 'Scissor or clipper cut finished with a sharp line-up and styling.',
      photo: 'classic-haircut',
      photoAlt: 'A customer with a fade and slicked-back hair, seen from the side',
    },
    {
      name: beardTrim,
      to: beardTrimPage.to,
      description: 'Clean edges, balanced shape and a conditioning finish.',
      photo: 'beard-trim',
      photoAlt: 'A customer with a full, evenly shaped beard and a short fade',
    },
    {
      name: shave,
      to: shavePage.to,
      description: 'A straight-razor shave with a hot towel for a smooth, comfortable result.',
      photo: 'hot-towel-shave',
      photoAlt: 'A customer with wavy hair and a beard with clean edges',
    },
  ],
};

export const REASONS = {
  title: 'Built on craft',
  items: [
    { title: 'Skilled barbers', text: 'Experienced hands and attention to detail on every cut.' },
    { title: 'Clean and sharp', text: 'Fresh tools and a tidy shop, every appointment.' },
    { title: 'Easy booking', text: 'Pick a service and a time in a few taps.' },
  ],
};

// Give a barber a name, specialty and bio to show them on their card: see components/BarberCard.jsx.
export const BARBERS = {
  title: 'Our Rialto barbers',
  intro: 'Book a cut with our team.',
  items: [
    { photo: 'barber-1', photoAlt: 'A barber styling a customer in the chair' },
    { photo: 'barber-2', photoAlt: 'A barber lining up the front of a customer’s hair with clippers' },
    { photo: 'barber-3', photoAlt: 'Barbers joking around while one of them cuts a customer’s hair' },
  ],
};

// Real reviews from Facebook, word for word.
export const REVIEWS = {
  title: 'What clients say',
  items: [
    { source: 'Recommends on Facebook', author: 'Ruben R.', date: 'February 2019', text: 'Barbers tend to new customers as if they were regulars!!!' },
    { source: 'Recommends on Facebook', author: 'Otis B.', date: 'July 2018', text: 'Really great place good people and great customer services and work' },
    { source: 'Recommends on Facebook', author: 'Shawnette J.', date: 'August 2017', text: 'Exceptional customer service....I respect their craft....they came through in a clutch!' },
  ],
};

export const BANNER = { title: 'Ready for a fresh cut?', action: 'Book your appointment' };
