import AppointmentDetails from '../../../components/AppointmentDetails.jsx';
import BarberCard from '../../../components/BarberCard.jsx';
import Button from '../../../components/Button.jsx';
import Confirmation from '../../../components/Confirmation.jsx';
import Footer from '../../../components/Footer.jsx';
import Header from '../../../components/Header.jsx';
import Section from '../../../components/Section.jsx';
import TextLink from '../../../components/TextLink.jsx';
import { BARBERS } from '../../../constants/home.js';
import { site } from '../../../constants/seo.js';
import { getToday } from '../../../utils/days.js';
import HomePage from '../home/Page.jsx';
import DemoPage from '../primitives/DemoPage.jsx';

// The home page in every look, and then the larger components that it doesn't use yet.
export default function ComponentsPage() {
  return (
    <DemoPage title="Components" header={<Header />} footer={<Footer />}>
      <HomePage />

      <Section surface="soft" title="A barber with a name" intro="How the cards look once you add names. These words are stand-ins.">
        <div className="grid-cards">
          {BARBERS.items.map(({ photo }) => (
            <BarberCard key={photo} photo={photo} name="Barber name" specialty="Specialty goes here" bio="Short bio goes here: years of experience and the cuts they do best." />
          ))}
        </div>
      </Section>

      <Section aria-label="Booked">
        <div className="mx-auto flex w-full max-w-180 flex-col gap-8">
          <Confirmation title="You're booked" headingLevel={2}>Show this screen when you arrive, or call the shop if your plans change.</Confirmation>
          <AppointmentDetails service={site.services[0]} day={getToday()} time="10:00" />
          <div className="flex flex-col gap-3">
            <Button href={`tel:${site.phone}`} block>Call the shop</Button>
            <Button to="/book" variant="outline" block>Change or cancel</Button>
            <TextLink to="/" variant="plain" className="tap-area self-center text-caption underline">Back to home</TextLink>
          </div>
        </div>
      </Section>
    </DemoPage>
  );
}
