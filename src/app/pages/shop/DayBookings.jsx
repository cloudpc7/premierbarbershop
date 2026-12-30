import { useId } from 'react';
import Badge from '../../../components/Badge.jsx';
import Heading from '../../../components/Heading.jsx';
import TextLink from '../../../components/TextLink.jsx';
import { ANY_BARBER } from '../../../utils/booking.js';
import { formatDay, getNearDay } from '../../../utils/days.js';
import { formatPhone, formatTime, toPhone } from '../../../utils/shop.js';

function Booking({ time, name, service, barber, phone, isNew }) {
  const number = toPhone(phone) ?? phone;

  return (
    <li className="grid gap-x-6 gap-y-1 p-4 sm:grid-cols-[5rem_1fr_auto] sm:items-baseline">
      <p className="text-button">{formatTime(time)}</p>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold">
          <span className="min-w-0 wrap-break-word">{name}</span>
          {isNew && <Badge variant="brand">New</Badge>}
        </p>
        <p className="text-caption text-subdued">{service} with {barber === ANY_BARBER ? 'any barber' : barber}</p>
      </div>
      <TextLink href={`tel:${number}`} className="w-fit max-w-full py-2 wrap-break-word sm:py-0">{formatPhone(number)}</TextLink>
    </li>
  );
}

// One day of the shop's page, with the earliest booking first.
export default function DayBookings({ day, today, bookings }) {
  const titleId = useId();
  const nearDay = getNearDay(day, today);

  return (
    <section aria-labelledby={titleId} className="flex flex-col gap-3">
      <Heading level={2} size="title" id={titleId} className="flex flex-wrap items-baseline gap-x-3">
        {nearDay ?? formatDay(day)}
        {nearDay && <span className="font-sans text-caption text-subdued normal-case">{formatDay(day)}</span>}
      </Heading>
      <ul className="surface-reset divide-y divide-border-default rounded-lg border border-border-default bg-bg-surface text-text-primary">
        {bookings.map((booking) => <Booking key={booking.id} {...booking} />)}
      </ul>
    </section>
  );
}
