import Heading from './Heading.jsx';
import Logo from './Logo.jsx';
import TextLink from './TextLink.jsx';
import { CONTACT_LINK, GUIDE_LINKS, SERVICE_LINKS } from '../constants/navigation.js';
import { site } from '../constants/seo.js';
import { formatAddress, formatHours, formatPhone, getMapUrl, getSiteName } from '../utils/shop.js';

// Every line is as tall as a link, also the ones that aren't links. That keeps the lines of all columns level.
function Column({ title, note, links }) {
  return (
    <div className="min-w-0 text-caption text-subdued">
      <Heading level={2} size="label" className="text-text-primary">{title}</Heading>
      {note && <p className="tap-area">{note}</p>}
      <ul>
        {links.map(({ label, ...link }) => (
          <li key={label}><TextLink variant="accent" {...link} className="tap-area max-w-full wrap-anywhere">{label}</TextLink></li>
        ))}
      </ul>
    </div>
  );
}

// The bottom of every page, with the facts from constants/seo.js, and a link to every page about the shop.
export default function Footer() {
  const visit = [
    { href: getMapUrl(site.address), label: formatAddress(site.address) },
    { to: CONTACT_LINK.to, label: 'Hours and directions' },
  ];
  const ways = [
    { href: `tel:${site.phone}`, label: formatPhone(site.phone) },
    { href: `mailto:${site.email}`, label: site.email },
    ...site.social.map((url) => ({ href: url, label: getSiteName(url) })),
  ];

  return (
    <footer className="section surface-muted">
      <div className="container-page grid gap-x-(--grid-gutter) gap-y-8 md:grid-cols-2 lg:grid-cols-[repeat(4,auto)] lg:justify-between xl:grid-cols-[repeat(5,auto)]">
        <div className="flex items-center gap-4 text-caption text-subdued md:col-span-full xl:col-span-1 xl:flex-col xl:items-start">
          <Logo className="h-24" />
          <div>
            <p className="text-button text-text-primary">{site.name}</p>
            <p>Sharp cuts since 2015.</p>
          </div>
        </div>
        <Column title="Visit us in Rialto" note={formatHours(site.hours)} links={visit} />
        <Column title="Contact" links={ways} />
        <Column title="Cuts and shaves" links={SERVICE_LINKS} />
        <Column title="Barber guides" links={GUIDE_LINKS} />
      </div>
    </footer>
  );
}
