import { useEffect, useState } from 'react';
import { getToday } from '../utils/days.js';

const MINUTE = 60_000;

// Today at the shop, also after midnight on a page that stays open.
export function useToday() {
  const [today, setToday] = useState(getToday);

  useEffect(() => {
    const timer = setInterval(() => setToday(getToday()), MINUTE);
    return () => clearInterval(timer);
  }, []);

  return today;
}
