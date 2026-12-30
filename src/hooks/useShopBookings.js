import { useEffect, useRef, useState } from 'react';
import { loadWatching } from '../utils/bookingStore.js';

// The bookings from a day on, which stay up to date by themselves. bookings is null until the first ones are here.
// isNew: it came in while the page was open. isLive: false without a connection. hasFailed: they can't be read.
export function useShopBookings(from) {
  const [state, setState] = useState({ bookings: null, isLive: true, hasFailed: false });
  const firstIds = useRef(null);

  useEffect(() => {
    let hasLeft = false;
    let stop = () => {};

    const onChange = ({ bookings, isLive }) => {
      if (isLive) firstIds.current ??= new Set(bookings.map(({ id }) => id));
      const isNew = ({ id }) => firstIds.current !== null && !firstIds.current.has(id);
      setState({ bookings: bookings.map((booking) => ({ ...booking, isNew: isNew(booking) })), isLive, hasFailed: false });
    };
    const onError = () => setState({ bookings: null, isLive: false, hasFailed: true });

    loadWatching().then(({ watchBookings }) => {
      if (!hasLeft) stop = watchBookings(from, onChange, onError);
    }).catch(onError);

    return () => {
      hasLeft = true;
      stop();
    };
  }, [from]);

  return state;
}
