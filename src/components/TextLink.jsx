import { Link } from 'react-router';
import { classNames } from '../utils/classNames.js';

// accent is for lists of links, such as in the footer: the accent color, in the weight of the text around it.
// plain keeps the color of the text around it, for quiet links under a form.
const VARIANT = { brand: 'link', accent: 'text-accent-default hover:underline', plain: 'hover:underline' };

// A link inside text. to: a page of this site. href: a phone number, email or other site.
export default function TextLink({ variant = 'brand', to, href, className, ...rest }) {
  const Tag = to ? Link : 'a';
  return <Tag {...(to ? { to } : { href })} {...rest} className={classNames(VARIANT[variant], className)} />;
}
