import { faCircleCheck, faCircleExclamation, faCircleInfo, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';
import Icon from './Icon.jsx';
import { classNames } from '../utils/classNames.js';

const VARIANT = {
  error: { className: 'alert-error', icon: faCircleExclamation },
  success: { className: 'alert-success', icon: faCircleCheck },
  warning: { className: 'alert-warning', icon: faTriangleExclamation },
  info: { className: 'alert-info', icon: faCircleInfo },
};

// Screen readers read it out when it appears. Put it in a <Collapse> to let it open and close.
export default function Alert({ variant = 'info', title, className, children }) {
  const look = VARIANT[variant];

  return (
    <div role={variant === 'error' ? 'alert' : 'status'} className={classNames('alert surface-reset flex gap-3', look.className, className)}>
      <Icon icon={look.icon} className="mt-1" />
      <div className="flex min-w-0 flex-col gap-1">
        {title && <p className="font-semibold">{title}</p>}
        {children}
      </div>
    </div>
  );
}
