import { animated, useInView } from '@react-spring/web';
import { SPRING } from '../constants/motion.js';

const ONCE_IN_VIEW = { once: true, amount: 0.3 };

// Uncovers its content from left to right, like one pass of a razor, when it first comes into view.
// Use it for one thing on a page, such as a big heading. Never for the photo at the top: that would show later.
export default function Reveal({ className, children }) {
  const [ref, { covered }] = useInView(
    () => ({ from: { covered: 100 }, to: { covered: 0 }, config: SPRING.stroke }),
    ONCE_IN_VIEW,
  );

  return (
    <div ref={ref} className={className}>
      <animated.div style={{ clipPath: covered.to((share) => (share > 0 ? `inset(0 ${share}% 0 0)` : 'none')) }}>{children}</animated.div>
    </div>
  );
}
