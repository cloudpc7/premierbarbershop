import { Link } from 'react-router';
import { classNames } from '../utils/classNames.js';

// plain keeps the color of the text around it, for lists of links and quiet ones under a form.
const VARIANT = { brand: 'link', plain: 'hover:underline' };

// A link inside text. to: a page of this site. href: a phone number, email or other site.
export default function TextLink({ variant = 'brand', to, href, className, ...rest }) {
  const Tag = to ? Link : 'a';
  return <Tag {...(to ? { to } : { href })} {...rest} className={classNames(VARIANT[variant], className)} />;
}
