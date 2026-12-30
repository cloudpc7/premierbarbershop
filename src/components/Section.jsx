import { useId } from 'react';
import Heading from './Heading.jsx';
import { SURFACE } from '../constants/surfaces.js';
import { classNames } from '../utils/classNames.js';

// One band of a page, as wide as the window, with its content in the middle.
// id: for links such as /#services. They also move the keyboard focus here, which tabIndex allows.
export default function Section({ surface = 'page', title, intro, headingLevel = 2, id, className, children, ...rest }) {
  const titleId = useId();

  return (
    <section
      id={id}
      tabIndex={id ? -1 : undefined}
      aria-labelledby={title ? titleId : undefined}
      {...rest}
      className={classNames('section outline-none', SURFACE[surface], className)}
    >
      <div className="container-page flex flex-col gap-(--section-gap)">
        {title && (
          <div className="flex max-w-[60ch] flex-col gap-3">
            <Heading level={headingLevel} id={titleId}>{title}</Heading>
            {intro && <p className="text-subdued">{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
