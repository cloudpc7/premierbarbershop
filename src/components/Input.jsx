import { useId } from 'react';
import FieldError from './FieldError.jsx';
import { classNames } from '../utils/classNames.js';

// A text field with its label. The other props go to the <input>, such as type="tel" and autoComplete="tel".
// Fields have to be filled in unless they are optional, and then the label says so.
export default function Input({ label, hint, error, optional = false, className, ...rest }) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  return (
    <div className={classNames('field', className)}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="text-subdued"> (optional)</span>}
      </label>
      {hint && <p id={hintId} className="text-subdued">{hint}</p>}
      <div>
        <input
          type="text"
          required={!optional}
          {...rest}
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={classNames(hint && hintId, error && errorId) || undefined}
          className="input"
        />
        <FieldError id={errorId}>{error}</FieldError>
      </div>
    </div>
  );
}
