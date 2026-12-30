// Days are text such as "2027-01-04", so a visitor's time zone can never move an appointment to another day.
const MS_PER_DAY = 86_400_000;
const DAYS_PER_WEEK = 7;
const SHOP_TIME_ZONE = 'America/Los_Angeles';

const toDate = (day) => new Date(`${day}T00:00:00Z`);
const toDay = (date) => date.toISOString().slice(0, 10);

// Today at the shop. Swedish dates are written as 2027-01-04.
export const getToday = () => new Date().toLocaleDateString('sv-SE', { timeZone: SHOP_TIME_ZONE });

// The time at the shop, such as 14:05.
export const getTimeNow = () => new Date().toLocaleTimeString('sv-SE', { timeZone: SHOP_TIME_ZONE, hour: '2-digit', minute: '2-digit' });

export const getMonth = (day) => day.slice(0, 7);
export const addDays = (day, count) => toDay(new Date(toDate(day).getTime() + count * MS_PER_DAY));

// The first day of the month that is count months later.
export function addMonths(day, count) {
  const date = toDate(day);
  return toDay(new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + count, 1)));
}

// The weeks of a month, from Sunday. Places before the first day and after the last are null.
export function getWeeks(day) {
  const first = addMonths(day, 0);
  const days = Array(toDate(first).getUTCDay()).fill(null);
  for (let next = first; getMonth(next) === getMonth(first); next = addDays(next, 1)) days.push(next);
  while (days.length % DAYS_PER_WEEK) days.push(null);
  return Array.from({ length: days.length / DAYS_PER_WEEK }, (_, week) => days.slice(week * DAYS_PER_WEEK, (week + 1) * DAYS_PER_WEEK));
}

const format = (options) => (day) => toDate(day).toLocaleDateString('en-US', { ...options, timeZone: 'UTC' });
export const getWeekday = format({ weekday: 'long' }); // Monday
export const formatDay = format({ weekday: 'long', month: 'long', day: 'numeric' }); // Monday, January 4
// "Today", "Tomorrow", or nothing for other days.
export const getNearDay = (day, today) => ({ [today]: 'Today', [addDays(today, 1)]: 'Tomorrow' })[day];
export const formatMonth = format({ month: 'long', year: 'numeric' }); // January 2027
