import { useId } from 'react';
import { animated } from '@react-spring/web';
import FieldError from './FieldError.jsx';
import { usePress } from '../hooks/usePress.js';
import { classNames } from '../utils/classNames.js';

function Choice({ label, ...rest }) {
  const press = usePress();

  return (
    <animated.label
      {...press}
      className={classNames(
        'choice relative text-button select-none sm:min-w-26',
        'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(color:--surface-accent,var(--color-border-focus))',
      )}
    >
      <input {...rest} type="radio" className="sr-only" />
      {label}
    </animated.label>
  );
}

// Pick one of a few short ones, such as a time. For longer ones, use <Select>.
// It works like radio buttons, so the arrow keys work too.
// options: [{ value: '09:00', label: '9:00 AM', disabled: true }]. onChange gets the value.
// hint: a few words beside the legend, such as what to do first.
export default function ChoiceGroup({ legend, hint, name, options, value, onChange, error, className }) {
  const id = useId();
  const legendId = `${id}-legend`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  return (
    <fieldset
      role="radiogroup"
      aria-required="true"
      aria-invalid={Boolean(error)}
      aria-labelledby={legendId}
      aria-describedby={classNames(hint && hintId, error && errorId) || undefined}
      className={classNames('min-w-0 text-caption', className)}
    >
      <legend className="mb-2">
        <span id={legendId}>{legend}</span>
        {hint && <span id={hintId} className="ml-2 text-subdued">{hint}</span>}
      </legend>
      <div className="grid grid-cols-3 gap-3 sm:flex sm:flex-wrap">
        {options.map(({ value: option, label, disabled }) => (
          <Choice
            key={option}
            name={name}
            value={option}
            label={label}
            disabled={disabled}
            checked={option === value}
            onChange={() => onChange(option)}
          />
        ))}
      </div>
      <FieldError id={errorId}>{error}</FieldError>
    </fieldset>
  );
}
