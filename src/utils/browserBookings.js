import { getToday } from './days.js';

// Keeps bookings in this browser. It works like saveBooking.js and shopBookings.js, which use the database.
const KEY = 'bookings';
const read = () => JSON.parse(localStorage.getItem(KEY)) ?? [];

// Gives back the id. With the id of an earlier booking, it replaces that one. Days that are over are cleared away.
export async function saveBooking({ id = crypto.randomUUID(), service, barber, day, time, name, phone }) {
  const today = getToday();
  const others = read().filter((booking) => booking.id !== id && booking.day >= today);
  localStorage.setItem(KEY, JSON.stringify([...others, { id, service, barber, day, time, name, phone }]));
  return id;
}

// Gives the bookings from a day on, now and each time one is made or changed in another tab. Gives back a function that stops it.
export function watchBookings(from, onChange) {
  const show = () => onChange({ bookings: read().filter(({ day }) => day >= from), isLive: true });
  const onStorage = ({ key }) => (key === KEY || key === null) && show(); // null: everything was cleared
  window.addEventListener('storage', onStorage);
  show();
  return () => window.removeEventListener('storage', onStorage);
}
