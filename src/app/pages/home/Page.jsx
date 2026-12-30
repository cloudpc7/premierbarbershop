import Banner from '../../../components/Banner.jsx';
import BarberCard from '../../../components/BarberCard.jsx';
import Button from '../../../components/Button.jsx';
import Feature from '../../../components/Feature.jsx';
import Hero from '../../../components/Hero.jsx';
import ReviewCard from '../../../components/ReviewCard.jsx';
import Section from '../../../components/Section.jsx';
import ServiceCard from '../../../components/ServiceCard.jsx';
import { BANNER, BARBERS, HERO, REASONS, REVIEWS, SERVICES } from '../../../constants/home.js';
import { BOOK_LINK } from '../../../constants/navigation.js';
import { pages } from '../../../constants/seo.js';
import { usePageTitle } from '../../../hooks/usePageTitle.js';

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

      <Section id="services" surface="soft" title={SERVICES.title} intro={SERVICES.intro}>
        <div className="grid-cards">
          {SERVICES.items.map((service) => <ServiceCard key={service.name} {...service} />)}
        </div>
      </Section>

      <Section surface="inverse" title={REASONS.title}>
        <div className="grid-cards">
          {REASONS.items.map(({ title, text }) => <Feature key={title} title={title}>{text}</Feature>)}
        </div>
      </Section>

      <Section id="barbers" surface="soft" title={BARBERS.title} intro={BARBERS.intro}>
        <div className="grid-cards">
          {BARBERS.items.map((barber) => <BarberCard key={barber.photo} {...barber} />)}
        </div>
        <Button to={BOOK_LINK.to} className="md:self-start">Book a cut</Button>
      </Section>

      <Section id="reviews" title={REVIEWS.title}>
        <div className="grid-cards">
          {REVIEWS.items.map(({ text, ...review }) => <ReviewCard key={review.author} {...review}>{text}</ReviewCard>)}
        </div>
      </Section>

      <Banner title={BANNER.title} action={<Button to={BOOK_LINK.to} variant="secondary">{BANNER.action}</Button>} />
    </>
  );
}
