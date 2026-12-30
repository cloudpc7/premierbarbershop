import { faScissors } from '@fortawesome/free-solid-svg-icons';
import Card from './Card.jsx';
import CardPhoto from './CardPhoto.jsx';
import TextLink from './TextLink.jsx';
import { BOOK_LINK } from '../constants/navigation.js';

// A service. to: the page about it, which the photo and the rest of the card open too: the link in the title covers them.
// The link at the bottom opens the booking form with this service picked.
// The links are taller than their text, so they are easy to tap. The negative margins keep the card as it was.
export default function ServiceCard({ name, to, description, photo, photoAlt }) {
  return (
    <Card
      title={<TextLink variant="plain" to={to} className="tap-area -my-2 underline decoration-border-default underline-offset-4 after:absolute after:inset-0 after:rounded-card hover:decoration-current">{name}</TextLink>}
      className="relative shadow-sm transition-shadow hover:shadow-md"
      media={<CardPhoto photo={photo} alt={photoAlt} icon={faScissors} className="aspect-square" />}
      footer={<TextLink to={BOOK_LINK.to} state={{ service: name }} className="tap-area relative -my-2.5">Book this service<span className="sr-only">: {name}</span></TextLink>}
    >
      <p className="text-subdued">{description}</p>
    </Card>
  );
}
