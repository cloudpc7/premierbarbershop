import { faUser } from '@fortawesome/free-solid-svg-icons';
import Card from './Card.jsx';
import CardPhoto from './CardPhoto.jsx';
import TextLink from './TextLink.jsx';
import { BOOK_LINK } from '../constants/navigation.js';

// A barber with a name: a photo, what they are best at, and the whole card books with them.
// photoAlt: what the photo shows, for people who can't see it. For photos without a name, use <PhotoStrip>.
export default function BarberCard({ name, specialty, bio, photo, photoAlt }) {
  return (
    <Card
      title={name}
      subtitle={specialty}
      className="group relative shadow-sm transition-shadow hover:border-brand-primary hover:shadow-md hover:ring-1 hover:ring-brand-primary max-md:flex-row"
      media={<CardPhoto photo={photo} alt={photoAlt ?? `Portrait of ${name}`} icon={faUser} className="max-md:size-24 md:h-80" />}
      footer={
        <TextLink to={BOOK_LINK.to} state={{ barber: name }} className="tap-area -my-2.5 group-hover:underline after:absolute after:inset-0">Book with {name.split(' ')[0]}</TextLink>
      }
    >
      {bio && <p className="text-subdued">{bio}</p>}
    </Card>
  );
}
