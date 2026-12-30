import { CONTACT_LINK, GUIDE_LINKS, SERVICE_LINKS } from './navigation.js';
import { site } from './seo.js';

// Short articles that answer what people search for. Each one leads to the service it is about.
// See app/pages/info/Page.jsx for what every part does.
const [fadeGuide, beardGuide] = GUIDE_LINKS;
const [haircuts, beardTrims, shaves] = SERVICE_LINKS;
const [haircut, , shave] = site.services;
const HOURS_LINK = { to: CONTACT_LINK.to, label: 'Hours and directions' };

export const GUIDES = [
  {
    path: fadeGuide.to,
    service: haircut,
    title: 'Taper fade vs skin fade',
    intro: 'Both get shorter toward the bottom. A taper leaves some hair at the edges, and a skin fade goes down to bare skin.',
    sections: [
      {
        title: 'The short answer',
        text: [
          'Ask for a taper fade if you want a neat haircut that grows out quietly. Ask for a skin fade if you want strong contrast and don’t mind coming back often.',
        ],
      },
      {
        title: 'What a taper fade is',
        text: [
          'A taper shortens the hair gradually at two places: the sideburns and the neckline. The rest of the sides and back keep more length, so the haircut still looks full from the front.',
          'It works with almost any style on top, from a side part to curls, and it suits places with a dress code.',
        ],
      },
      {
        title: 'What a skin fade is',
        text: ['A skin fade, also called a bald fade, blends the sides and back down to bare skin. You also choose how high it goes.'],
        points: [
          { term: 'Low', text: 'The skin shows just around the ears and the neckline.' },
          { term: 'Mid', text: 'The blend starts around the temples.' },
          { term: 'High', text: 'Most of the sides are very short, and all the attention goes to the top.' },
        ],
      },
      {
        title: 'How they compare',
        points: [
          { term: 'Contrast', text: 'Soft with a taper, and strong with a skin fade.' },
          { term: 'Upkeep', text: 'A taper usually looks neat for four to six weeks. A skin fade is at its sharpest for a week or two.' },
          { term: 'Growing it out', text: 'A taper turns into a longer haircut by itself. A skin fade goes through a fuzzy stage first.' },
          { term: 'Your scalp', text: 'A skin fade shows what is under it, such as scars, bumps and birthmarks. A taper covers them.' },
        ],
      },
      {
        title: 'How to ask for it',
        text: [
          'Tell your barber three things: the type of fade, how high it should start, and how much to take off the top. For example: “A low skin fade, and an inch off the top.”',
          'Bring a photo if you have one. If it is your first skin fade, start low. You can always go higher next time.',
        ],
      },
    ],
    links: [{ to: haircuts.to, label: 'Fade haircuts in Rialto' }, beardTrims, HOURS_LINK],
    bannerTitle: 'Ready for a fresh fade?',
  },
  {
    path: beardGuide.to,
    service: shave,
    title: 'Beard care after a hot towel shave',
    intro: 'Keep it cool, clean and simple while your skin settles. Then give the new growth a good start.',
    sections: [
      {
        title: 'The first hour',
        text: [
          'Rinse your face with cool water and pat it dry with a clean towel. Don’t rub.',
          'Put on a plain moisturizer or balm. Alcohol and strong perfume sting on freshly shaved skin, and they dry it out.',
        ],
      },
      {
        title: 'The first day',
        points: [
          { term: 'Stay cool', text: 'Save hot showers, the sauna and a hard workout for tomorrow. Heat and sweat can irritate your skin.' },
          { term: 'Hands off', text: 'Touching your face brings dirt to skin that is still sensitive.' },
          { term: 'Cover up', text: 'Use sunscreen or a hat if you will be outside for long.' },
        ],
      },
      {
        title: 'When your beard grows back',
        text: ['New hairs have a blunt end, so the first week or two can itch. That passes.'],
        points: [
          { term: 'Wash gently', text: 'Use a mild face wash or beard wash, not bar soap.' },
          { term: 'Soften it', text: 'A few drops of beard oil or some moisturizer calm the itch.' },
          { term: 'Be patient', text: 'Give it two to four weeks before you decide on a shape. Patches often fill in.' },
        ],
      },
      {
        title: 'How to avoid razor bumps',
        text: [
          'Razor bumps are hairs that curl back into the skin. They are more common in curly beards. If you get them, take a break from shaving, and don’t pick at them.',
          'When you shave at home again, use a sharp blade, shave in the direction the hair grows, and don’t press.',
          'See a doctor if bumps hurt, spread or don’t go away.',
        ],
      },
    ],
    links: [{ to: shaves.to, label: 'Hot towel shave in Rialto' }, beardTrims, HOURS_LINK],
    bannerTitle: 'Ready for your next shave?',
  },
];
