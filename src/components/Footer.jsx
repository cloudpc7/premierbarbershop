import Heading from './Heading.jsx';
import Logo from './Logo.jsx';
import TextLink from './TextLink.jsx';
import { CONTACT_LINK, GUIDE_LINKS, SERVICE_LINKS } from '../constants/navigation.js';
import { site } from '../constants/seo.js';
import { formatAddress, formatHours, formatPhone, getMapUrl, getSiteName } from '../utils/shop.js';

function Column({ title, links = [], children }) {
  return (
    <div className="flex min-w-0 flex-col text-caption text-subdued">
      <Heading level={2} size="label" className="mb-1 text-text-primary">{title}</Heading>
      {children}
      <ul>
        {links.map(({ label, ...link }) => (
          <li key={label}><TextLink variant="plain" {...link} className="tap-area max-w-full wrap-anywhere">{label}</TextLink></li>
        ))}
      </ul>
    </div>
  );
}

// The bottom of every page, with the facts from constants/seo.js, and a link to every page about the shop.
export default function Footer() {
  const ways = [
    { href: `tel:${site.phone}`, label: formatPhone(site.phone) },
    { href: `mailto:${site.email}`, label: site.email },
    ...site.social.map((url) => ({ href: url, label: getSiteName(url) })),
  ];

  return (
    <footer className="section surface-muted">
      <div className="container-page grid gap-(--grid-gutter) md:grid-cols-2 lg:grid-cols-3">
        <div className="flex flex-col gap-2 text-caption text-subdued">
          <Logo className="h-24" />
          <p className="text-button text-text-primary">{site.name}</p>
          <p>Sharp cuts since 2015.</p>
        </div>
        <Column title="Hours" links={[{ to: CONTACT_LINK.to, label: 'Hours and directions' }]}>
          <p>{formatHours(site.hours)}</p>
        </Column>
        <Column title="Visit us in Rialto" links={[{ href: getMapUrl(site.address), label: formatAddress(site.address) }]} />
        <Column title="Cuts and shaves" links={SERVICE_LINKS} />
        <Column title="Barber guides" links={GUIDE_LINKS} />
        <Column title="Contact" links={ways} />
      </div>
    </footer>
  );
}
