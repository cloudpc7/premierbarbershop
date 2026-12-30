import { collection, onSnapshot, orderBy, query, where } from 'firebase/firestore';
import { liveDb } from '../firebaseShop.js';

// Gives the shop its bookings from a day on, now and each time one is added or changed. Gives back a function that stops it.
// isLive is false without a connection. Then the list can be old, or empty while there are bookings.
export function watchBookings(from, onChange, onError) {
  const upcoming = query(collection(liveDb, 'bookings'), where('day', '>=', from), orderBy('day'));
  return onSnapshot(
    upcoming,
    { includeMetadataChanges: true }, // Also tells when the connection is lost.
    ({ docs, metadata }) => onChange({ bookings: docs.map((saved) => ({ ...saved.data(), id: saved.id })), isLive: !metadata.fromCache }),
    onError,
  );
}
