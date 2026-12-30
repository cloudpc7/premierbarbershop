export const CONTACT_LINK = { to: '/contact', label: 'Contact' };
export const BARBERS_LINK = { to: '/#barbers', label: 'Meet the barbers' };

// The links in the header and the phone menu. The ids are on the sections of the home page: see docs/sitemap.md.
export const NAV_LINKS = [
  { to: '/#services', label: 'Services' },
  { to: '/#barbers', label: 'Barbers' },
  { to: '/#reviews', label: 'Reviews' },
  CONTACT_LINK,
];

// In the footer of every page. SERVICE_LINKS is in the order of site.services in seo.js.
export const SERVICE_LINKS = [
  { to: '/haircuts', label: 'Haircuts and fades' },
  { to: '/beard-trims', label: 'Beard trims and shaping' },
  { to: '/hot-towel-shave', label: 'Hot towel shave' },
];
export const GUIDE_LINKS = [
  { to: '/taper-fade-vs-skin-fade', label: 'Taper fade vs skin fade' },
  { to: '/beard-care-after-hot-towel-shave', label: 'Beard care after a shave' },
];

export const BOOK_LINK = { to: '/book', label: 'Book now' };
export const BOOKED_PATH = '/book/confirmed';
export const SHOP_PATH = '/shop'; // The shop's own page. Nothing links to it.
