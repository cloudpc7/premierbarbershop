import { useId } from 'react';
import chevron from '../assets/icons/chevron-down.svg';
import FieldError from './FieldError.jsx';
import Icon from './Icon.jsx';
import { classNames } from '../utils/classNames.js';

// Pick one from a list that opens, such as a service or a barber. It is the browser's own list, which phones show large.
// options: [{ value: 'any', label: 'Any barber' }]. The other props go to the <select>, such as value and onChange.
export default function Select({ label, options, error, className, ...rest }) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={classNames('field', className)}>
      <label htmlFor={id}>{label}</label>
      <div>
        <div className="relative">
          <select
            required
            {...rest}
            id={id}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className="input cursor-pointer appearance-none truncate pr-11"
          >
            {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
          <Icon icon={chevron} className="pointer-events-none absolute inset-y-0 right-3 my-auto size-6 text-text-primary" />
        </div>
        <FieldError id={errorId}>{error}</FieldError>
      </div>
    </div>
  );
}
