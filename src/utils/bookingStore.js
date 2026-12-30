// Where bookings are kept. On this computer that is the database of "npm run emulators".
// The published site has no database yet. There, each browser keeps the bookings that were made in it: the names and
// phone numbers never leave it, and the shop's page shows them in that same browser.
const hasDatabase = () => ['localhost', '127.0.0.1'].includes(window.location.hostname);

// They only load once a page needs them, because Firebase is large.
export const loadSaving = () => (hasDatabase() ? import('./saveBooking.js') : import('./browserBookings.js'));
export const loadWatching = () => (hasDatabase() ? import('./shopBookings.js') : import('./browserBookings.js'));
