// Turns the business facts in constants/seo.js into the words on the page.

// "18:00" becomes "6:00 PM". The space never breaks, so PM stays on the same line.
export const formatTime = (time) =>
  new Date(`1970-01-01T${time}:00Z`)
    .toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' })
    .replace(/\s/, '\u00a0');

// "09:00" becomes "9", and "18:30" becomes "6:30".
const toShortTime = (time) => {
  const [hour, minute] = time.split(':');
  return `${hour % 12 || 12}${minute === '00' ? '' : `:${minute}`}`;
};
const toShortDays = (days) => [...new Set([days[0], days.at(-1)])].map((day) => day.slice(0, 3)).join('–');

// The hours in constants/seo.js become "Mon–Sat 9–6 · Sun 10–4".
export const formatHours = (hours) =>
  hours.map(({ days, opens, closes }) => `${toShortDays(days)} ${toShortTime(opens)}–${toShortTime(closes)}`).join(' · ');

// "+1-909-990-5119" becomes "(909) 990-5119".
export const formatPhone = (phone) => phone.replace(/^\+1-(\d{3})-(\d{3})-(\d{4})$/, '($1) $2-$3');

export const formatAddress = ({ streetAddress, addressLocality, addressRegion, postalCode }) =>
  `${streetAddress}, ${addressLocality}, ${addressRegion} ${postalCode}`;

export const getMapUrl = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(formatAddress(address))}`;
