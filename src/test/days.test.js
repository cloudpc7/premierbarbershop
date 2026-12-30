import { addDays, addMonths, formatDay, formatMonth, getToday, getWeeks } from '../utils/days.js';
import { formatAddress, formatHours, formatPhone, formatTime } from '../utils/shop.js';

test('today is the day at the shop, not where the visitor is', () => {
  // 6 AM in London on January 4 is still the evening of January 3 in Rialto.
  jest.useFakeTimers({ now: new Date('2027-01-04T06:00:00Z') });
  expect(getToday()).toBe('2027-01-03');
  jest.useRealTimers();
});

test('days and months can be counted past the end of a month or year', () => {
  expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
  expect(addDays('2027-03-14', 1)).toBe('2027-03-15'); // the clocks change on March 14
  expect(addMonths('2027-01-31', 1)).toBe('2027-02-01');
  expect(addMonths('2027-01-15', -1)).toBe('2026-12-01');
});

test('weeks start on Sunday and are always full', () => {
  const weeks = getWeeks('2027-01-20'); // January 1, 2027 is a Friday
  expect(weeks[0]).toEqual([null, null, null, null, null, '2027-01-01', '2027-01-02']);
  expect(weeks.at(-1)[0]).toBe('2027-01-31');
  expect(weeks.every((week) => week.length === 7)).toBe(true);
  expect(getWeeks('2028-02-10').flat().filter(Boolean)).toHaveLength(29);
});

test('the shop facts read like normal text', () => {
  expect(formatDay('2027-01-04')).toBe('Monday, January 4');
  expect(formatMonth('2027-01-04')).toBe('January 2027');
  expect(formatTime('09:00')).toMatch(/^9:00\sAM$/);
  expect(formatTime('18:30')).toMatch(/^6:30\sPM$/);
  expect(formatHours([
    { days: ['Monday', 'Tuesday', 'Saturday'], opens: '09:00', closes: '18:30' },
    { days: ['Sunday'], opens: '10:00', closes: '12:00' },
  ])).toBe('Mon–Sat 9–6:30 · Sun 10–12');
  expect(formatPhone('+1-909-990-5119')).toBe('(909) 990-5119');
  expect(formatAddress({ streetAddress: '1 Main St', addressLocality: 'Rialto', addressRegion: 'CA', postalCode: '92376' }))
    .toBe('1 Main St, Rialto, CA 92376');
});
