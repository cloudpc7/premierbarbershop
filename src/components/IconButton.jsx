import { animated } from '@react-spring/web';
import { usePress } from '../hooks/usePress.js';
import { classNames } from '../utils/classNames.js';

// A button with only an icon in it. label says what it does, for people who can't see the icon.
// disabled: ignores clicks but keeps the keyboard focus, for example on the last month of a calendar.
export default function IconButton({ label, disabled = false, onClick, className, children, ...rest }) {
  const press = usePress();

  return (
    <animated.button
      type="button"
      aria-label={label}
      aria-disabled={disabled || undefined}
      {...press}
      {...rest}
      onClick={disabled ? undefined : onClick}
      className={classNames(
        'grid size-11 shrink-0 cursor-pointer place-items-center rounded-button transition-colors hover:bg-current/10',
        'aria-disabled:cursor-not-allowed aria-disabled:bg-transparent aria-disabled:text-text-disabled',
        className,
      )}
    >
      {children}
    </animated.button>
  );
}
