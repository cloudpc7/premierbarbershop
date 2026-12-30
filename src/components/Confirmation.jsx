import { animated, useSpring } from '@react-spring/web';
import check from '../assets/icons/check.svg';
import { SPRING } from '../constants/motion.js';
import Heading from './Heading.jsx';
import Icon from './Icon.jsx';

// Says that something worked, such as a booking: a check mark that pops in, a few words, and what to do now.
export default function Confirmation({ title, headingLevel = 1, children }) {
  const badge = useSpring({ from: { scale: 0.5 }, to: { scale: 1 }, config: SPRING.press });

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <animated.span style={badge} className="grid size-18 place-items-center rounded-full bg-brand-primary text-brand-on-primary">
        <Icon icon={check} className="size-8" />
      </animated.span>
      <Heading level={headingLevel} size="header">{title}</Heading>
      <p className="text-subdued">{children}</p>
    </div>
  );
}
