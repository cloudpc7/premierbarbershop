import Icon from './Icon.jsx';
import Picture from './Picture.jsx';
import { classNames } from '../utils/classNames.js';

// The photo at the top of a card in a "grid-cards" list. className sets its shape, such as "aspect-square" or "h-80":
// the photo is cut off to fit. Until there is a photo, it shows an icon of the same size.
export default function CardPhoto({ photo, alt, icon, className }) {
  const look = classNames('card-media shrink-0', className);
  if (photo) return <Picture name={photo} alt={alt} sizes="(min-width: 64rem) 23rem, (min-width: 48rem) 50vw, 100vw" className={look} />;

  return <div className={classNames('grid place-items-center bg-bg-muted text-header text-text-secondary', look)}><Icon icon={icon} /></div>;
}
