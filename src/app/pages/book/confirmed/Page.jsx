import { Navigate, useLocation } from 'react-router';
import AppointmentDetails from '../../../../components/AppointmentDetails.jsx';
import Button from '../../../../components/Button.jsx';
import Confirmation from '../../../../components/Confirmation.jsx';
import TextLink from '../../../../components/TextLink.jsx';
import { BOOKED_PATH, BOOK_LINK } from '../../../../constants/navigation.js';
import { pages, site } from '../../../../constants/seo.js';
import { usePageTitle } from '../../../../hooks/usePageTitle.js';
import BookingSection from '../BookingSection.jsx';

// Shows the booking that the form handed over. It is still there after a reload, but only in this browser tab.
export default function BookedPage() {
  usePageTitle(pages[BOOKED_PATH].title);
  const { state: booking } = useLocation();
  if (!booking) return <Navigate to={BOOK_LINK.to} replace />;

  const { service, barber, day, time } = booking;
  return (
    <BookingSection aria-label="Your appointment">
      <Confirmation title="You're booked">Show this screen when you arrive, or call the shop if your plans change.</Confirmation>
      <AppointmentDetails service={service} barber={barber} day={day} time={time} />
      <div className="flex flex-col gap-3">
        <Button href={`tel:${site.phone}`} block>Call the shop</Button>
        <Button to={BOOK_LINK.to} state={booking} variant="outline" block>Change or cancel</Button>
        <TextLink to="/" variant="plain" className="tap-area self-center text-caption underline">Back to home</TextLink>
      </div>
    </BookingSection>
  );
}
