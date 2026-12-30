import { BARBERS } from '../constants/home.js';
import { site } from '../constants/seo.js';
import { addDays, getTimeNow, getToday, getWeekday } from './days.js';
import { formatTime, toPhone } from './shop.js';

// This is a demo: every day has the same times, and one is always taken. A real site would ask a calendar for these.
const TIMES = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'];
const TAKEN_TIMES = ['11:00'];

const BOOKING_DAYS = 60; // How far ahead someone can book.
export const ANY_BARBER = 'Any barber';

const toOption = (name) => ({ value: name, label: name });
export const SERVICE_OPTIONS = site.services.map(toOption);
// Barbers show up here once they have a name in constants/home.js.
export const BARBER_OPTIONS = [ANY_BARBER, ...BARBERS.items.map(({ name }) => name).filter(Boolean)].map(toOption);

const EMPTY = { service: site.services[0], barber: ANY_BARBER, day: '', time: '', name: '', phone: '' };

// Is the shop open then, and is it still to come?
function isOpen(day, time) {
  const hours = site.hours.find(({ days }) => days.includes(getWeekday(day)));
  if (!hours || time < hours.opens || time >= hours.closes) return false;
  const today = getToday();
  return day > today || (day === today && time > getTimeNow());
}

const isFree = (day, time) => Boolean(day) && !TAKEN_TIMES.includes(time) && isOpen(day, time);

// The times for <ChoiceGroup>. Without a day yet, none of them can be picked.
export const getTimes = (day) => TIMES.map((time) => ({ value: time, label: formatTime(time), disabled: !isFree(day, time) }));

export const isFullDay = (day) => !TIMES.some((time) => isFree(day, time));

// The first and last day someone can book. Late in the day, the first one is tomorrow.
export function getBookingDays() {
  const today = getToday();
  return { min: isFullDay(today) ? addDays(today, 1) : today, max: addDays(today, BOOKING_DAYS) };
}

// Picks a day. The time stays if it is free on that day too.
export const withDay = (booking, day) => ({ ...booking, day, time: isFree(day, booking.time) ? booking.time : '' });

// What the form starts with. known: what a link already knows, such as { service: 'Hot towel shave' }, or a whole booking.
export function startBooking(known) {
  const booking = { ...EMPTY, ...known };
  return withDay(booking, booking.day && !isFullDay(booking.day) ? booking.day : '');
}

function getPhoneError(phone) {
  if (!phone.trim()) return 'Enter your phone number.';
  return !toPhone(phone) && 'Enter a phone number with 10 digits.';
}

// Without a day there are no times to pick from, so then only the day is a problem.
export const getErrors = ({ day, time, name, phone }) => ({
  day: !day && 'Choose a date.',
  time: Boolean(day) && !time && 'Pick a time.',
  name: !name.trim() && 'Enter your name.',
  phone: getPhoneError(phone),
});

// For the shop's page: a list of { day, bookings }, with the earliest day and time first.
export function groupByDay(bookings) {
  const sorted = bookings.toSorted((a, b) => `${a.day} ${a.time}`.localeCompare(`${b.day} ${b.time}`));
  return [...new Set(sorted.map(({ day }) => day))].map((day) => ({ day, bookings: sorted.filter((booking) => booking.day === day) }));
}
