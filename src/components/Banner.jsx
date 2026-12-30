import { useId } from 'react';
import Heading from './Heading.jsx';
import Section from './Section.jsx';

// One message with one thing to do, such as booking. On the red background, give it a secondary button. On phones the
// button is as wide as the page.
export default function Banner({ title, action, surface = 'brand' }) {
  const titleId = useId();

  return (
    <Section surface={surface} aria-labelledby={titleId}>
      <div className="flex flex-col gap-(--section-gap) text-center sm:items-center">
        <Heading id={titleId}>{title}</Heading>
        {action}
      </div>
    </Section>
  );
}
