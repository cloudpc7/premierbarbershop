import { useEffect, useId, useRef, useState } from 'react';
import { faCalendarDays } from '@fortawesome/free-solid-svg-icons';
import Collapse from './Collapse.jsx';
import DatePicker from './DatePicker.jsx';
import FieldError from './FieldError.jsx';
import Icon from './Icon.jsx';
import { classNames } from '../utils/classNames.js';
import { formatDay } from '../utils/days.js';

// A field that opens a calendar over what is below it. It closes once a day is picked, with Escape, and when someone
// goes on somewhere else.
// value: "2027-01-04", or "" for none yet. The other props go to <DatePicker>, such as max and isClosed.
export default function DateField({ label = 'Date', placeholder = 'Choose a date', value, onChange, error, className, ...limits }) {
  const id = useId();
  const fieldRef = useRef(null);
  const buttonRef = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!fieldRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  // For the keyboard. Without a relatedTarget the focus went nowhere, such as to another window.
  const onBlur = ({ currentTarget, relatedTarget }) => {
    if (relatedTarget && !currentTarget.contains(relatedTarget)) setOpen(false);
  };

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
    <div ref={fieldRef} onKeyDown={onKeyDown} onBlur={onBlur} className={classNames('field', className)}>
      <label htmlFor={id} id={`${id}-label`}>{label}</label>
      <div>
        <div className="relative">
          <button
            ref={buttonRef}
            type="button"
            id={id}
            aria-labelledby={`${id}-label ${id}-value`}
            aria-describedby={error ? `${id}-error` : undefined}
            aria-expanded={open}
            data-invalid={error ? '' : undefined}
            onClick={() => setOpen(!open)}
            className="input cursor-pointer pr-11 text-left"
          >
            <span id={`${id}-value`} className={value ? undefined : 'text-text-muted'}>{value ? formatDay(value) : placeholder}</span>
          </button>
          <Icon icon={faCalendarDays} className="pointer-events-none absolute inset-y-0 right-3 my-auto text-xl text-text-primary" />
          <div className="absolute top-full left-0 z-5 mt-2 w-90 max-w-full rounded-lg text-body shadow-lg">
            <Collapse open={open}>
              <DatePicker {...limits} label={label} value={value} onChange={pick} />
            </Collapse>
          </div>
        </div>
        <FieldError id={`${id}-error`}>{error}</FieldError>
      </div>
    </div>
  );
}
