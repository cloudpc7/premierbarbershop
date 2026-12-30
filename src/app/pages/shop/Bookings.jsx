import Alert from '../../../components/Alert.jsx';
import Heading from '../../../components/Heading.jsx';
import TextLink from '../../../components/TextLink.jsx';
import { BOOK_LINK } from '../../../constants/navigation.js';
import { useShopBookings } from '../../../hooks/useShopBookings.js';
import { useToday } from '../../../hooks/useToday.js';
import { groupByDay } from '../../../utils/booking.js';
import DayBookings from './DayBookings.jsx';
import Waiting from './Waiting.jsx';

function getSummary(bookings) {
  if (!bookings.length) return 'No bookings yet';
  const newCount = bookings.filter(({ isNew }) => isNew).length;
  return `${bookings.length} ${bookings.length === 1 ? 'booking' : 'bookings'} to come${newCount ? `, ${newCount} new` : ''}`;
}

// Every booking from today on. A new one shows up by itself, and the line under the heading tells screen readers.
export default function Bookings() {
  const today = useToday();
  const { bookings, isLive, hasFailed } = useShopBookings(today);

  return (
    <div className="mx-auto flex w-full max-w-180 flex-col gap-8">
      <div className="flex flex-col gap-2">
        <Heading level={1} size="page">Bookings</Heading>
        {/* Without a connection, no bookings can also mean that they aren't here yet. */}
        <p role="status" className="text-subdued">{bookings && (isLive || bookings.length > 0) && getSummary(bookings)}</p>
      </div>

      {hasFailed && (
        <Alert variant="error" title="The bookings didn't open">
          <p>Reload the page to try again.</p>
        </Alert>
      )}
      {!hasFailed && !isLive && (
        <Alert variant="warning" title="No connection">
          <p>New bookings show up here once the connection is back.</p>
        </Alert>
      )}
      {!hasFailed && !bookings && <Waiting>Opening your bookings...</Waiting>}
      {isLive && bookings?.length === 0 && (
        <p>When someone <TextLink to={BOOK_LINK.to}>books a cut</TextLink>, it shows up here by itself.</p>
      )}
      {bookings && groupByDay(bookings).map((group) => <DayBookings key={group.day} {...group} today={today} />)}
    </div>
  );
}
