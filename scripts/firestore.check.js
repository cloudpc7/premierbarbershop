// Checks who can do what with the bookings, in the Firebase emulator on this computer. Run "npm run test:firestore".
// It uses the site's own code: src/utils/saveBooking.js for visitors, and src/utils/shopBookings.js for the shop.
import assert from 'node:assert/strict';
import { after, beforeEach, test } from 'node:test';
import { initializeApp } from 'firebase/app';
import {
  addDoc, collection, connectFirestoreEmulator, deleteDoc, doc, getDoc, getDocs, getFirestore, serverTimestamp, setDoc,
  setLogLevel, Timestamp, updateDoc,
} from 'firebase/firestore/lite';
import { terminate } from 'firebase/firestore';
import { db } from '../src/firebase.js';
import { liveDb } from '../src/firebaseShop.js';
import { BARBER_OPTIONS, getTimes, SERVICE_OPTIONS } from '../src/utils/booking.js';
import { saveBooking } from '../src/utils/saveBooking.js';
import { watchBookings } from '../src/utils/shopBookings.js';

const { FIRESTORE_EMULATOR_HOST: ADDRESS, GCLOUD_PROJECT: PROJECT } = process.env;
if (!ADDRESS) throw new Error('This check is only for the emulator. Run "npm run test:firestore".');
setLogLevel('silent'); // Most of these are refused on purpose.

const [host, port] = ADDRESS.split(':');
const BOOKING = { service: 'Classic haircut', barber: 'Any barber', day: '2027-01-07', time: '10:00', name: 'Test Customer', phone: '(909) 555-0100' };

// The same database, opened by someone else. The emulator believes who they say they are.
function openAs(name, mockUserToken) {
  const other = getFirestore(initializeApp({ projectId: PROJECT }, name));
  connectFirestoreEmulator(other, host, Number(port), { mockUserToken });
  return other;
}
const owner = openAs('owner', 'owner'); // Rules don't count for the owner, like on Firebase's own screen.
const shop = openAs('shop', { sub: 'shop', shop: true });
const customer = openAs('customer', { sub: 'customer' });

const getBookings = async () => (await getDocs(collection(owner, 'bookings'))).docs;
const isRefused = (action) => assert.rejects(action, { code: 'permission-denied' });

beforeEach(async () => Promise.all((await getBookings()).map(({ ref }) => deleteDoc(ref))));
after(() => terminate(liveDb)); // Its open connection would keep this script running.

test('the site uses the port and the project of the emulator', () => {
  assert.equal(ADDRESS, '127.0.0.1:8090');
  assert.equal(liveDb.toJSON().settings.host, ADDRESS);
  assert.equal(db.app.options.projectId, PROJECT);
});

test('a booking from the form reaches the database, with the time it came in', async () => {
  const id = await saveBooking(BOOKING);
  const [saved, ...others] = await getBookings();
  assert.equal(others.length, 0);
  assert.equal(saved.id, id);
  const { savedAt, ...booking } = saved.data();
  assert.deepEqual(booking, BOOKING);
  assert.ok(Math.abs(Date.now() - savedAt.toMillis()) < 60_000);
});

test('every service, barber and time of the form can be saved', async () => {
  for (const { value: service } of SERVICE_OPTIONS) await saveBooking({ ...BOOKING, service });
  for (const { value: barber } of BARBER_OPTIONS) await saveBooking({ ...BOOKING, barber });
  for (const { value: time } of getTimes('')) await saveBooking({ ...BOOKING, time });
  // The longest that fits in the fields.
  await saveBooking({ ...BOOKING, name: 'n'.repeat(100), phone: '5'.repeat(30) });
});

test('changing a booking replaces it', async () => {
  const id = await saveBooking(BOOKING);
  assert.equal(await saveBooking({ ...BOOKING, id, time: '14:00' }), id);
  const bookings = await getBookings();
  assert.deepEqual(bookings.map((saved) => saved.data().time), ['14:00']);
});

test('the page of the shop sees the bookings from today on as they come in and change', async () => {
  await saveBooking({ ...BOOKING, day: '2027-01-06', name: 'Yesterday' });
  const seen = [];
  let check = () => {};
  const stop = watchBookings('2027-01-07', (update) => { seen.push(update); check(); }, (error) => { seen.push(error); check(); });
  // Waits until the newest list has these times. The test runner stops it if that never happens.
  const waitForTimes = (...times) => new Promise((resolve, reject) => {
    check = () => {
      const newest = seen.at(-1);
      if (newest instanceof Error) reject(newest);
      else if (newest?.isLive && newest.bookings.map(({ time }) => time).join() === times.join()) resolve(newest.bookings);
    };
    check();
  });
  try {
    await waitForTimes();
    const id = await saveBooking(BOOKING);
    const [{ savedAt, ...booking }] = await waitForTimes('10:00');
    assert.ok(savedAt);
    assert.deepEqual(booking, { ...BOOKING, id });
    await saveBooking({ ...BOOKING, id, time: '14:00' });
    await waitForTimes('14:00');
  } finally {
    stop();
  }
});

test('the shop sees bookings, but does not remove them, and sees nothing else', async () => {
  const id = await saveBooking(BOOKING);
  assert.equal((await getDoc(doc(shop, 'bookings', id))).data().name, BOOKING.name);
  await isRefused(deleteDoc(doc(shop, 'bookings', id)));
  await isRefused(getDocs(collection(shop, 'prices')));
});

const strangers = [
  ['a visitor', db],
  ['someone who is signed in', customer],
  ['someone with a made-up mark', openAs('pretender', { sub: 'pretender', shop: 'true' })],
];
for (const [who, database] of strangers) {
  test(`${who} can't see or remove bookings, even with the id of one`, async () => {
    const id = await saveBooking(BOOKING);
    await isRefused(getDoc(doc(database, 'bookings', id)));
    await isRefused(getDocs(collection(database, 'bookings')));
    await isRefused(deleteDoc(doc(database, 'bookings', id)));
  });

  test(`${who} can't save anything that isn't a whole booking`, async () => {
    const good = { ...BOOKING, savedAt: serverTimestamp() };
    const without = (field) => Object.fromEntries(Object.entries(good).filter(([name]) => name !== field));
    for (const bad of [
      ...Object.keys(good).map(without),
      { ...good, extra: 'more' },
      { ...good, name: '' },
      { ...good, name: 'n'.repeat(101) },
      { ...good, phone: 9095550100 },
      { ...good, service: 's'.repeat(61) },
      { ...good, day: 'tomorrow' },
      { ...good, time: '10:00 or so' },
      { ...good, savedAt: Timestamp.fromMillis(0) },
    ]) await isRefused(addDoc(collection(database, 'bookings'), bad));
    await isRefused(setDoc(doc(database, 'bookings/short'), good));
    await isRefused(setDoc(doc(database, 'prices/haircut'), good));

    const id = await saveBooking(BOOKING);
    await isRefused(updateDoc(doc(database, 'bookings', id), { extra: 'more', savedAt: serverTimestamp() }));
    assert.equal((await getBookings()).length, 1);
  });
}
