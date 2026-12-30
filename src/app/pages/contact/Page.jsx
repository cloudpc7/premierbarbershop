import Button from '../../../components/Button.jsx';
import Facts from '../../../components/Facts.jsx';
import PageTop from '../../../components/PageTop.jsx';
import Section from '../../../components/Section.jsx';
import TextLink from '../../../components/TextLink.jsx';
import Topic from '../../../components/Topic.jsx';
import { BARBERS } from '../../../constants/home.js';
import { BOOK_LINK, CONTACT_LINK } from '../../../constants/navigation.js';
import { pages, site } from '../../../constants/seo.js';
import { usePageTitle } from '../../../hooks/usePageTitle.js';
import { formatAddress, formatPhone, getMapUrl, getSiteName, listHours } from '../../../utils/shop.js';

const { photo, photoAlt } = BARBERS.items.find((barber) => barber.photo === 'barber-2');

// Everything someone needs to come by, from the facts in constants/seo.js.
export default function ContactPage() {
  usePageTitle(pages[CONTACT_LINK.to].title);
  const book = <Button to={BOOK_LINK.to}>{BOOK_LINK.label}</Button>;

  return (
    <>
      <PageTop
        title="Visit Premier Barbers in Rialto"
        intro="Book a time online, or call the shop."
        photo={photo}
        photoAlt={photoAlt}
        actions={<>{book}<Button href={`tel:${site.phone}`} variant="outline">Call the shop</Button></>}
      />
      <Section aria-label="Hours, address and contact">
        <Topic title="Opening hours">
          <Facts items={listHours(site.hours)} />
        </Topic>
        <Topic title="Address">
          <div>
            <p>{formatAddress(site.address)}</p>
            <TextLink href={getMapUrl(site.address)} className="tap-area">Get directions</TextLink>
          </div>
        </Topic>
        <Topic title="Phone, email and social media">
          <ul>
            <li><TextLink href={`tel:${site.phone}`} className="tap-area">{formatPhone(site.phone)}</TextLink></li>
            <li><TextLink href={`mailto:${site.email}`} className="tap-area">{site.email}</TextLink></li>
            {site.social.map((url) => <li key={url}><TextLink href={url} className="tap-area">{getSiteName(url)}</TextLink></li>)}
          </ul>
        </Topic>
      </Section>
    </>
  );
}
