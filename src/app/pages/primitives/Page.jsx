import { useState } from 'react';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import Alert from '../../../components/Alert.jsx';
import Badge from '../../../components/Badge.jsx';
import Button from '../../../components/Button.jsx';
import Card from '../../../components/Card.jsx';
import Collapse from '../../../components/Collapse.jsx';
import Dialog from '../../../components/Dialog.jsx';
import Icon from '../../../components/Icon.jsx';
import Picture from '../../../components/Picture.jsx';
import Section from '../../../components/Section.jsx';
import TextLink from '../../../components/TextLink.jsx';
import { SERVICES } from '../../../constants/home.js';
import { site } from '../../../constants/seo.js';
import BookingForm from '../book/BookingForm.jsx';
import DemoPage from './DemoPage.jsx';

const ROW = 'flex flex-wrap items-center gap-3';

// The form of the booking page. Here it only says that everything is filled in.
function FormExample() {
  const [filledIn, setFilledIn] = useState(false);

  return (
    <div className="flex max-w-180 flex-col gap-8">
      <BookingForm onBook={() => setFilledIn(true)} />
      <Collapse open={filledIn}>
        <Alert variant="success" title="Everything is filled in">This example doesn&apos;t book anything.</Alert>
      </Collapse>
    </div>
  );
}

export default function PrimitivesPage() {
  const [openWindow, setOpenWindow] = useState(null);
  const [showAlert, setShowAlert] = useState(true);
  const [loading, setLoading] = useState(false);
  const closeWindow = () => setOpenWindow(null);

  return (
    <DemoPage title="Primitives">
      <Section surface="inverse" title="On a dark section">
        <div className={ROW}>
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <TextLink to="/">Go to the home page</TextLink>
        </div>
      </Section>

      <Section title="Buttons and links" intro="Press and hold one to see it give.">
        <div className={ROW}>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button disabled>Disabled</Button>
          <Button loading={loading} onClick={() => setLoading(true)}>{loading ? 'Booking...' : 'Show loading'}</Button>
          {loading && <Button variant="outline" onClick={() => setLoading(false)}>Stop loading</Button>}
        </div>
        <p>
          <Icon icon={faPhone} /> <TextLink href={`tel:${site.phone}`}>Call the shop</TextLink> or <TextLink to="/">go to the home page</TextLink>.
        </p>
      </Section>

      <Section surface="muted" title="Cards and pictures">
        <div className="grid-cards">
          {SERVICES.items.map(({ name, description, photo }) => (
            <Card
              key={name} title={name}
              media={<Picture name={photo} alt="" sizes="(min-width: 64rem) 23rem, 100vw" className="card-media" />}
              footer={<Button variant="outline" block>Choose</Button>}
            >
              <p className="text-subdued">{description}</p>
            </Card>
          ))}
        </div>
        <div className={ROW}>
          <Badge>Neutral</Badge>
          <Badge variant="brand">Brand</Badge>
          <Badge variant="success">Open now</Badge>
          <Badge variant="warning">Closes soon</Badge>
        </div>
      </Section>

      <Section title="Form"><FormExample /></Section>

      <Section surface="muted" title="Alerts">
        <div className="flex flex-col gap-3">
          <Collapse open={showAlert}>
            <Alert variant="error" title="That time was just taken">Choose another time.</Alert>
          </Collapse>
          <Alert variant="success">Your appointment is booked.</Alert>
          <Alert variant="warning">We close at 4:00 PM on Sunday.</Alert>
          <Alert>You can change your appointment by phone.</Alert>
        </div>
        <Button variant="secondary" className="self-start" onClick={() => setShowAlert(!showAlert)}>
          {showAlert ? 'Hide the first alert' : 'Show the first alert'}
        </Button>
      </Section>

      <Section surface="brand" title="Windows" intro="The full one is for the menu on phones.">
        <div className={ROW}>
          <Button variant="outline" onClick={() => setOpenWindow('center')}>Open in the middle</Button>
          <Button variant="outline" onClick={() => setOpenWindow('full')}>Open over everything</Button>
        </div>
      </Section>

      <Dialog open={openWindow === 'center'} onClose={closeWindow} title="Cancel booking?">
        <div className="stack">
          <p>Your time goes back to other customers.</p>
          <div className={ROW}>
            <Button onClick={closeWindow}>Cancel booking</Button>
            <Button variant="outline" onClick={closeWindow}>Keep it</Button>
          </div>
        </div>
      </Dialog>
      <Dialog open={openWindow === 'full'} onClose={closeWindow} title="Everything" placement="full">
        <p>This one covers the screen. The menu in the header uses it.</p>
      </Dialog>
    </DemoPage>
  );
}
