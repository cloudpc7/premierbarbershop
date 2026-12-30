import { useId, useRef, useState } from 'react';
import Collapse from './Collapse.jsx';
import DatePicker from './DatePicker.jsx';
import FieldError from './FieldError.jsx';
import { formatDay } from '../utils/days.js';

// A field that opens a calendar below it, and closes it once a day is picked. Escape closes it too.
// value: "2027-01-04", or "" for none yet. The other props go to <DatePicker>, such as max and isClosed.
export default function DateField({ label = 'Date', placeholder = 'Choose a date', value, onChange, error, className, ...limits }) {
  const id = useId();
  const buttonRef = useRef(null);
  const [open, setOpen] = useState(false);

  const close = () => {
    setOpen(false);
    buttonRef.current.focus();
  };

  const pick = (day) => {
    onChange(day);
    close();
  };

  const onKeyDown = (event) => {
    if (event.key === 'Escape' && open) close();
  };

  return (
    <div onKeyDown={onKeyDown} className={className}>
      <div className="field">
        <label htmlFor={id} id={`${id}-label`}>{label}</label>
        <div>
          <button
            ref={buttonRef}
            type="button"
            id={id}
            aria-labelledby={`${id}-label ${id}-value`}
            aria-describedby={error ? `${id}-error` : undefined}
            aria-expanded={open}
            data-invalid={error ? '' : undefined}
            onClick={() => setOpen(!open)}
            className="input cursor-pointer text-left"
          >
            <span id={`${id}-value`} className={value ? undefined : 'text-text-muted'}>{value ? formatDay(value) : placeholder}</span>
          </button>
          <FieldError id={`${id}-error`}>{error}</FieldError>
        </div>
      </div>
      <Collapse open={open}>
        <DatePicker {...limits} label={label} value={value} onChange={pick} className="mt-8" />
      </Collapse>
    </div>
  );
}
