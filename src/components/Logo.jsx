import { Link } from 'react-router';
import Picture from './Picture.jsx';
import { site } from '../constants/seo.js';
import { classNames } from '../utils/classNames.js';

// The scissors and razor in a circle, as a link to the home page. className sets the height, such as "h-14".
export default function Logo({ priority = false, onClick, className }) {
  return (
    <Link to="/" onClick={onClick} className="w-fit shrink-0 rounded-xl">
      <Picture name="logo-icon" alt={site.name} sizes="5.6rem" priority={priority} className={classNames('w-auto rounded-xl', className)} />
    </Link>
  );
}
