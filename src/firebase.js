import { initializeApp } from 'firebase/app';
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore/lite';

// The database. For now it only runs on this computer, with "npm run emulators". A project whose name starts with
// "demo-" can't reach the internet.
export const app = initializeApp({ projectId: 'demo-premierbarbershop' });

export const db = getFirestore(app);
connectFirestoreEmulator(db, '127.0.0.1', 8090); // Also in firebase.json: the port, and the address in connect-src.
