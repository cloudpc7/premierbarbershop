import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore/lite';
import { db } from '../firebase.js';

// Puts a booking in the database and gives back its id. With the id of an earlier booking, it replaces that one,
// so changing an appointment doesn't make a second one. firestore.rules has the same list of fields.
export async function saveBooking({ id, service, barber, day, time, name, phone }) {
  const bookings = collection(db, 'bookings');
  const saved = id ? doc(bookings, id) : doc(bookings);
  await setDoc(saved, { service, barber, day, time, name, phone, savedAt: serverTimestamp() });
  return saved.id;
}
