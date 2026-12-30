import { SERVICES } from './home.js';
import { BARBERS_LINK, GUIDE_LINKS, SERVICE_LINKS } from './navigation.js';

// The page of each service: see app/pages/info/Page.jsx for what every part does. Its photo and first sentence come
// from the home page. Only write what the shop really does. Prices and how long a service takes are still unknown.
const [fadeGuide, beardGuide] = GUIDE_LINKS;
const [haircuts, beardTrims, shaves] = SERVICE_LINKS;
const [haircut, beardTrim, shave] = SERVICES.items;

const toPage = ({ name, to, description, photo, photoAlt }, page) => ({ path: to, service: name, intro: description, photo, photoAlt, ...page });

export const SERVICE_PAGES = [
  toPage(haircut, {
    title: 'Haircuts and fades in Rialto',
    sections: [
      {
        title: 'What a haircut includes',
        text: [
          'Your barber works with scissors, clippers or both, depending on your hair and the style you want. The cut ends with a sharp line-up, which is the clean edge along your forehead, temples and neck, and with styling.',
          'Not sure what would suit you? Say so when you sit down, and talk it through before the first cut.',
        ],
      },
      {
        title: 'Fades, from subtle to bold',
        text: ['A fade takes the sides and back from longer to very short hair without a visible line. Where it starts, and how short it gets, changes the whole look.'],
        points: [
          { term: 'Taper fade', text: 'Only the sideburns and the neckline get shorter. The rest of the sides stay fuller.' },
          { term: 'Low fade', text: 'Starts just above the ear, for a clean look that is easy to wear anywhere.' },
          { term: 'Mid fade', text: 'Starts around the temple, so more of the sides are short.' },
          { term: 'High fade', text: 'Starts close to the top of the head, for the strongest contrast.' },
          { term: 'Skin fade', text: 'Goes all the way down to bare skin. It can be low, mid or high.' },
        ],
      },
      {
        title: 'What to tell your barber',
        points: [
          { term: 'The sides', text: 'How short you want them, or the clipper number you had last time.' },
          { term: 'The top', text: 'How much to take off, in inches or finger widths.' },
          { term: 'How you wear it', text: 'Parted, slicked back, textured or left natural.' },
          { term: 'A photo', text: 'A picture from the front and one from the side say more than the name of a cut.' },
        ],
      },
      {
        title: 'How often to come back',
        text: ['New growth shows quickly in a skin fade, so many people come back every two to three weeks. A taper or a longer cut usually keeps its shape for four to six weeks.'],
      },
    ],
    links: [{ to: fadeGuide.to, label: 'Taper fade vs skin fade: how to choose' }, beardTrims, BARBERS_LINK],
    bannerTitle: 'Ready for a fresh cut?',
  }),
  toPage(beardTrim, {
    title: 'Beard trims and shaping in Rialto',
    sections: [
      {
        title: 'What a beard trim includes',
        text: ['Your barber takes your beard down to an even length, balances the shape so both sides match, and cleans up the edges on your cheeks and neck. It ends with a conditioning finish.'],
      },
      {
        title: 'Pick a shape',
        points: [
          { term: 'Short', text: 'Close to the jaw all over, with crisp edges. It takes the least time in the morning.' },
          { term: 'Medium', text: 'Fuller at the chin and shorter on the sides, which makes a round face look longer.' },
          { term: 'Full', text: 'Keeps the length, and only takes away stray hairs and bulk.' },
          { term: 'Faded', text: 'Blends into your sideburns and haircut without a hard line.' },
        ],
      },
      {
        title: 'Before your trim',
        text: [
          'Leave your beard alone for a week or two, neckline included. The more hair there is, the more your barber has to shape.',
          'Come with a clean, dry beard. Wet hair looks longer than it is.',
        ],
      },
      {
        title: 'Between visits',
        points: [
          { term: 'Wash', text: 'Two or three times a week, and rinse it well.' },
          { term: 'Oil', text: 'Work in a few drops while your beard is still a little damp.' },
          { term: 'Brush', text: 'Follow the direction your beard grows, so it keeps its shape.' },
          { term: 'Edges', text: 'Remove stray hairs below the neckline, and leave the line itself to your barber.' },
        ],
      },
    ],
    links: [shaves, haircuts, BARBERS_LINK],
    bannerTitle: 'Ready for a sharper beard?',
  }),
  toPage(shave, {
    title: 'Hot towel shave in Rialto',
    sections: [
      {
        title: 'How a hot towel shave goes',
        text: ['The details can differ from one barber to the next, but these are the usual steps.'],
        steps: [
          'A warm, damp towel rests on your face. The heat softens the hair and relaxes the skin.',
          'Lather goes on, so the razor glides.',
          'Your barber shaves you with a straight razor, in short strokes, while holding the skin tight.',
          'The rest of the lather comes off, and your skin gets a moment to calm down.',
        ],
      },
      {
        title: 'Before you come',
        points: [
          { term: 'Let it grow', text: 'Two or three days of growth gives the razor something to catch.' },
          { term: 'Speak up', text: 'Tell your barber about moles, allergies, and any medicine that makes you bleed or your skin sensitive.' },
          { term: 'Wait if you need to', text: 'With sunburn, a rash or open cuts, let your skin heal first.' },
        ],
      },
      {
        title: 'After your shave',
        text: ['Your skin can feel a little sensitive for the rest of the day. Rinse with cool water, skip aftershave with alcohol, and use a plain moisturizer.'],
      },
    ],
    links: [{ to: beardGuide.to, label: 'Beard care after a hot towel shave' }, beardTrims, BARBERS_LINK],
    bannerTitle: 'Ready for a clean shave?',
  }),
];
