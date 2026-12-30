import { useId } from 'react';
import Heading from './Heading.jsx';
import { classNames } from '../utils/classNames.js';

// media: a photo above the text. footer: stays at the bottom when the cards beside it are taller.
export default function Card({ title, subtitle, headingLevel = 3, media, footer, className, children }) {
  const titleId = useId();

  return (
    <article aria-labelledby={title ? titleId : undefined} className={classNames('card surface-reset', className)}>
      {media}
      {(title || children || footer) && (
        <div className="flex min-w-0 flex-1 flex-col gap-(--stack-gap)">
          {title && (
            <div className="flex flex-col gap-1">
              <Heading level={headingLevel} size="subtitle" id={titleId}>{title}</Heading>
              {subtitle && <p className="text-caption font-medium text-subdued">{subtitle}</p>}
            </div>
          )}
          {children}
          {footer && <div className="mt-auto">{footer}</div>}
        </div>
      )}
    </article>
  );
}
