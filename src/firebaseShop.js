import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';
import { app } from './firebase.js';

// Only for the shop's own page: the full database, which can tell when a booking comes in. It is large, so only that
// page loads it.
export const liveDb = getFirestore(app);

// There is no sign-in yet. The emulator believes this page when it says that it is the shop. A real database never does,
// so there nobody can read bookings until the shop has an account: see firestore.rules.
connectFirestoreEmulator(liveDb, '127.0.0.1', 8090, { mockUserToken: { sub: 'shop', shop: true } });
