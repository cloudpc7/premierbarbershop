import { useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { animated } from '@react-spring/web';
import chevron from '../assets/icons/chevron-down.svg';
import Icon from './Icon.jsx';
import IconButton from './IconButton.jsx';
import { usePress } from '../hooks/usePress.js';
import { addDays, addMonths, formatDay, formatMonth, getMonth, getToday, getWeeks } from '../utils/days.js';
import { classNames } from '../utils/classNames.js';

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const ROW = 'grid grid-cols-7';
const DAYS_OF_KEY = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
const MONTHS_OF_KEY = { PageUp: -1, PageDown: 1 };
const MAX_SKIPS = 60;

function Day({ day, isToday, ...rest }) {
  const press = usePress();

  return (
    <animated.button
      type="button"
      role="gridcell"
      aria-label={formatDay(day)}
      aria-current={isToday ? 'date' : undefined}
      {...press}
      {...rest}
      className={classNames('calendar-day', isToday && 'underline decoration-2 underline-offset-4')}
    >
      {Number(day.slice(-2))}
    </animated.button>
  );
}

// A calendar for picking one day. In a form, use <DateField>, which opens it. Days are text: see utils/days.js.
// min and max: the first and last day someone can pick. isClosed(day): true for other days nobody can pick.
// The arrow keys move by day and week, Page Up and Page Down by month.
export default function DatePicker({ label = 'Date', value, onChange, min = getToday(), max, isClosed, className }) {
  const gridRef = useRef(null);
  const monthId = useId();
  // The day the keyboard is on. The calendar shows its month.
  const [cursor, setCursor] = useState(value || min);

  const isOpen = (day) => day >= min && (!max || day <= max) && !isClosed?.(day);
  const isShown = (day) => Boolean(day) && getMonth(day) === getMonth(cursor);
  const weeks = getWeeks(cursor);
  const tabStop = [cursor, value, ...weeks.flat()].find((day) => isShown(day) && isOpen(day));
  const today = getToday();

  const showMonth = (count) => {
    const first = addMonths(cursor, count);
    setCursor(value && getMonth(value) === getMonth(first) ? value : first);
  };

  const pick = (day) => {
    setCursor(day);
    onChange(day);
  };

  const onKeyDown = (event) => {
    const months = MONTHS_OF_KEY[event.key];
    const step = months ?? DAYS_OF_KEY[event.key];
    if (!step || !tabStop) return;
    event.preventDefault();

    // Skips the days nobody can pick. At the first or last one it stays where it is.
    let day = months ? addMonths(tabStop, months) : addDays(tabStop, step);
    for (let skips = 0; !isOpen(day) && skips < MAX_SKIPS; skips += 1) day = addDays(day, months ? 1 : step);
    if (!isOpen(day) || (months < 0 && day >= tabStop)) return;

    flushSync(() => setCursor(day));
    gridRef.current.querySelector('[tabindex="0"]').focus();
  };

  return (
    <div
      role="group"
      aria-label={label}
      className={classNames('flex w-full max-w-90 flex-col gap-2 rounded-lg border border-border-default bg-bg-surface p-4 text-text-primary', className)}
    >
      <div className="flex items-center justify-between">
        <IconButton label="Previous month" disabled={getMonth(cursor) <= getMonth(min)} onClick={() => showMonth(-1)}><Icon icon={chevron} className="size-7 rotate-90" /></IconButton>
        <p id={monthId} aria-live="polite">{formatMonth(cursor)}</p>
        <IconButton label="Next month" disabled={Boolean(max) && getMonth(cursor) >= getMonth(max)} onClick={() => showMonth(1)}><Icon icon={chevron} className="size-7 -rotate-90" /></IconButton>
      </div>

      <div ref={gridRef} role="grid" aria-labelledby={monthId} onKeyDown={onKeyDown} className="flex flex-col gap-2">
        <div role="row" className={ROW}>
          {WEEKDAYS.map((name) => (
            <span key={name} role="columnheader" aria-label={name} className="py-0.5 text-center text-caption text-text-secondary">{name.slice(0, 2)}</span>
          ))}
        </div>
        {weeks.map((week) => (
          <div key={week.find(Boolean)} role="row" className={ROW}>
            {week.map((day, index) => (day ? (
              <Day
                key={day} day={day} isToday={day === today} aria-selected={day === value}
                disabled={!isOpen(day)} tabIndex={day === tabStop ? 0 : -1} onClick={() => pick(day)}
              />
            ) : <span key={WEEKDAYS[index]} role="gridcell" />))}
          </div>
        ))}
      </div>
    </div>
  );
}
