import { animated, useTransition } from '@react-spring/web';
import { SPRING } from '../constants/motion.js';

const CLOSED = { size: 0, opacity: 0 };
const OPEN = { size: 1, opacity: 1 };

// Opens and closes its content, and moves what is below it along. The content stays until it has closed.
export default function Collapse({ open, children }) {
  const transitions = useTransition(open ? [children] : [], {
    keys: () => 'content',
    initial: OPEN, // What is open when the page opens doesn't move.
    from: CLOSED,
    enter: OPEN,
    leave: CLOSED,
    config: SPRING.open,
  });

  return transitions(({ size, opacity }, content) => (
    <animated.div className="grid" style={{ opacity, gridTemplateRows: size.to((share) => `minmax(0, ${share}fr)`) }}>
      <div className="min-h-0 overflow-hidden">{content}</div>
    </animated.div>
  ));
}
