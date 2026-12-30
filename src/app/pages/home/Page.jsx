import Banner from '../../../components/Banner.jsx';
import BarberCard from '../../../components/BarberCard.jsx';
import Button from '../../../components/Button.jsx';
import Feature from '../../../components/Feature.jsx';
import Hero from '../../../components/Hero.jsx';
import PhotoStrip from '../../../components/PhotoStrip.jsx';
import ReviewCard from '../../../components/ReviewCard.jsx';
import Section from '../../../components/Section.jsx';
import ServiceCard from '../../../components/ServiceCard.jsx';
import { BANNER, BARBERS, HERO, REASONS, REVIEWS, SERVICES } from '../../../constants/home.js';
import { BOOK_LINK } from '../../../constants/navigation.js';
import { pages } from '../../../constants/seo.js';
import { usePageTitle } from '../../../hooks/usePageTitle.js';

const namedBarbers = BARBERS.items.filter(({ name }) => name);
const barberPhotos = BARBERS.items.filter(({ name }) => !name);

// The words and photos are in constants/home.js. The ids are for the links in constants/navigation.js.
export default function HomePage() {
  usePageTitle(pages['/'].title);

  return (
    <>
      <Hero
        {...HERO}
        actions={
          <>
            <Button to={BOOK_LINK.to}>Book a cut</Button>
            <Button to="/#services" variant="outline">View services</Button>
          </>
        }
      />

      <Section id="services" title={SERVICES.title} intro={SERVICES.intro}>
        <div className="grid-cards">
          {SERVICES.items.map((service) => <ServiceCard key={service.name} {...service} />)}
        </div>
      </Section>

      {/* Only a few words, so this dark band is much lower than the hero. */}
      <Section surface="inverse" title={REASONS.title} className="[--section-gap:1.5rem] [--section-padding-y:2.5rem]">
        <div className="grid-cards">
          {REASONS.items.map(({ title, text }) => <Feature key={title} title={title}>{text}</Feature>)}
        </div>
      </Section>

      <Section id="barbers" title={BARBERS.title} intro={BARBERS.intro}>
        {namedBarbers.length > 0 && (
          <div className="grid-cards">
            {namedBarbers.map((barber) => <BarberCard key={barber.photo} {...barber} />)}
          </div>
        )}
        {barberPhotos.length > 0 && <PhotoStrip photos={barberPhotos} />}
        <Button to={BOOK_LINK.to} className="sm:self-start">{BOOK_LINK.label}</Button>
      </Section>

      <Section id="reviews" title={REVIEWS.title} intro={REVIEWS.intro} className="pole-top">
        <div className="grid-cards">
          {REVIEWS.items.map(({ text, ...review }) => <ReviewCard key={review.author} {...review}>{text}</ReviewCard>)}
        </div>
      </Section>

      <Banner title={BANNER.title} action={<Button to={BOOK_LINK.to} variant="secondary">{BOOK_LINK.label}</Button>} />
    </>
  );
}
