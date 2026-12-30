import { animated } from '@react-spring/web';
import { Link } from 'react-router';
import Pole from './Pole.jsx';
import { usePress } from '../hooks/usePress.js';
import { classNames } from '../utils/classNames.js';

const VARIANT = { primary: 'btn-primary', secondary: 'btn-secondary', outline: 'btn-outline' };
const AnimatedLink = animated(Link);

const waitForNow = (event) => event.preventDefault();

// Give it "to" for a page of this site, or "href" for a phone number, email or other site: it becomes a link.
// On surface="brand", use outline: it takes the colors of the section around it.
// loading: ignores clicks but keeps the keyboard focus. Change the text along with it, such as "Booking...".
export default function Button({
  variant = 'primary', block = false, loading = false, type = 'button', to, href, onClick, className, children, ...rest
}) {
  const press = usePress();
  const [Tag, tagProps] = to
    ? [AnimatedLink, { to }]
    : href
      ? [animated.a, { href }]
      : [animated.button, { type, 'aria-busy': loading || undefined, 'aria-disabled': loading || undefined }];

  return (
    <Tag
      {...press}
      {...tagProps}
      {...rest}
      onClick={loading ? waitForNow : onClick}
      className={classNames('btn', VARIANT[variant], block && 'btn-block', loading && 'relative overflow-clip', className)}
    >
      {children}
      {loading && <Pole className="absolute inset-x-0 bottom-0" />}
    </Tag>
  );
}
