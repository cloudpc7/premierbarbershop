import Heading from './Heading.jsx';
import Picture from './Picture.jsx';
import { classNames } from '../utils/classNames.js';

// The top of a page other than the home page: its main heading, a sentence or two and what to do first.
// photo: shows beside the text from lg, and below it on smaller screens. On phones the buttons are as wide as the page.
export default function PageTop({ title, intro, actions, photo, photoAlt }) {
  return (
    <section aria-label={title} className="section surface-inverse">
      <div className={classNames('container-page grid items-center gap-(--grid-gutter)', photo && 'lg:grid-cols-2')}>
        <div className="stack max-w-[60ch]">
          <Heading level={1} size="page">{title}</Heading>
          <p className="text-subtitle text-subdued">{intro}</p>
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">{actions}</div>
        </div>
        {photo && <Picture name={photo} alt={photoAlt} priority sizes="(min-width: 64rem) 36rem, 100vw" className="card-media" />}
      </div>
    </section>
  );
}
