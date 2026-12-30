import { classNames } from '../utils/classNames.js';

const VARIANT = {
  neutral: 'border-border-default bg-bg-muted text-text-primary',
  brand: 'border-brand-primary bg-brand-primary text-brand-on-primary',
  success: 'border-feedback-success-border bg-feedback-success-bg text-feedback-success-text',
  warning: 'border-feedback-warning-border bg-feedback-warning-bg text-feedback-warning-text',
};

// A short fact about the thing beside it, such as "Open now". It isn't a button.
export default function Badge({ variant = 'neutral', className, children }) {
  return (
    <span className={classNames('inline-flex w-fit items-center gap-1 rounded-badge border px-3 py-0.5 text-caption font-semibold', VARIANT[variant], className)}>
      {children}
    </span>
  );
}
