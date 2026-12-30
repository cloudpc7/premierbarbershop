import { Fragment, useId } from 'react';
import Heading from './Heading.jsx';
import Picture from './Picture.jsx';
import Reveal from './Reveal.jsx';
import { classNames } from '../utils/classNames.js';

// The top of a page, with its main heading. art: the name of a picture, such as the large logo. It shows whole, beside
// the text from lg and below it on smaller screens. Give it the dark background of this section.
// Each sentence of the title stays on one line where it fits.
export default function Hero({ title, subtitle, actions, art, artAlt = '' }) {
  const titleId = useId();

  return (
    <section aria-labelledby={titleId} className="section surface-inverse flex min-h-(--hero-min-height) items-center">
      <div className={classNames('container-page grid items-center gap-(--grid-gutter)', art && 'lg:grid-cols-2')}>
        <div className="stack max-w-[60ch]">
          <Reveal>
            <Heading level={1} id={titleId}>
              {title.split(/(?<=\.) /).map((sentence, index) => (
                <Fragment key={sentence}>{index > 0 && ' '}<span className="inline-block">{sentence}</span></Fragment>
              ))}
            </Heading>
          </Reveal>
          {subtitle && <p className="text-subtitle text-subdued">{subtitle}</p>}
          {actions && <div className="flex flex-wrap gap-4">{actions}</div>}
        </div>
        {art && (
          <div className="flex h-75 items-center justify-center md:h-(--hero-image-height)">
            {/* The blend hides the edges of the picture where a theme has a slightly lighter black. */}
            <Picture name={art} alt={artAlt} priority sizes="(min-width: 64rem) 36.7rem, (min-width: 48rem) 28.3rem, 19.5rem" className="h-[92%] w-auto object-contain mix-blend-lighten" />
          </div>
        )}
      </div>
    </section>
  );
}
