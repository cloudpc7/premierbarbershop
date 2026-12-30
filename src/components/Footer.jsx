import Heading from './Heading.jsx';
import Logo from './Logo.jsx';
import TextLink from './TextLink.jsx';
import { site } from '../constants/seo.js';
import { formatAddress, formatHours, formatPhone, getMapUrl } from '../utils/shop.js';

const COLUMN = 'flex min-w-0 flex-col gap-2 text-caption text-subdued';
const LINK = 'w-fit max-w-full py-0.5 wrap-break-word';

// The bottom of every page, with the facts from constants/seo.js. The "Contact" links go here.
export default function Footer() {
  return (
    <footer id="contact" tabIndex={-1} className="section surface-muted outline-none">
      <div className="container-page grid gap-(--grid-gutter) md:grid-cols-2 lg:grid-cols-4">
        <div className={COLUMN}>
          <Logo className="h-24" />
          <p className="text-button text-text-primary">{site.name}</p>
          <p>Sharp cuts since 2015.</p>
        </div>
        <div className={COLUMN}>
          <Heading level={2} size="label" className="text-text-primary">Hours</Heading>
          <p>{formatHours(site.hours)}</p>
        </div>
        <div className={COLUMN}>
          <Heading level={2} size="label" className="text-text-primary">Visit</Heading>
          <TextLink variant="plain" href={getMapUrl(site.address)} className={LINK}>{formatAddress(site.address)}</TextLink>
        </div>
        <div className={COLUMN}>
          <Heading level={2} size="label" className="text-text-primary">Contact</Heading>
          <div className="flex flex-col">
            <TextLink variant="plain" href={`tel:${site.phone}`} className={LINK}>{formatPhone(site.phone)}</TextLink>
            <TextLink variant="plain" href={`mailto:${site.email}`} className={LINK}>{site.email}</TextLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
