import { useLocation, useNavigate } from 'react-router';
import Heading from '../../../components/Heading.jsx';
import { BOOKED_PATH, BOOK_LINK } from '../../../constants/navigation.js';
import { pages } from '../../../constants/seo.js';
import { usePageTitle } from '../../../hooks/usePageTitle.js';
import { loadSaving } from '../../../utils/bookingStore.js';
import BookingForm from './BookingForm.jsx';
import BookingSection from './BookingSection.jsx';

// The state of a link here fills in the form, such as <Link to="/book" state={{ service: 'Hot towel shave' }}>.
export default function BookPage() {
  usePageTitle(pages[BOOK_LINK.to].title);
  const { state } = useLocation();
  const navigate = useNavigate();

  const onBook = async (booking) => {
    const { saveBooking } = await loadSaving();
    const id = await saveBooking(booking);
    navigate(BOOKED_PATH, { state: { ...booking, id } });
  };

  return (
    <BookingSection aria-label="Book your cut">
      <div className="flex flex-col gap-2">
        <Heading level={1} size="page">Book your cut</Heading>
        <p className="text-subdued">Pick a service, a barber and a time.</p>
      </div>
      <BookingForm known={state} onBook={onBook} />
    </BookingSection>
  );
}
