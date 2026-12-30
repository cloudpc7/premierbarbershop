import { faScissors } from '@fortawesome/free-solid-svg-icons';
import Card from './Card.jsx';
import CardPhoto from './CardPhoto.jsx';
import TextLink from './TextLink.jsx';
import { BOOK_LINK } from '../constants/navigation.js';

// A service. Its link opens the booking form with this service picked.
export default function ServiceCard({ name, description, photo, photoAlt = '' }) {
  return (
    <Card
      title={name}
      className="shadow-sm"
      media={<CardPhoto photo={photo} alt={photoAlt} icon={faScissors} className="h-45" />}
      footer={<TextLink to={BOOK_LINK.to} state={{ service: name }}>Book this service<span className="sr-only">: {name}</span></TextLink>}
    >
      <p className="text-subdued">{description}</p>
    </Card>
  );
}
