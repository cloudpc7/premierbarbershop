import { site } from '../constants/seo.js';
import { formatDay } from '../utils/days.js';
import { formatAddress, formatPhone, formatTime } from '../utils/shop.js';
import { classNames } from '../utils/classNames.js';

// What someone booked. day: "2027-01-04". time: "09:00".
export default function AppointmentDetails({ service, barber = 'Any barber', day, time, className }) {
  const items = [
    ['Service', service],
    ['Barber', barber],
    ['Date', formatDay(day)],
    ['Time', formatTime(time)],
    ['Location', formatAddress(site.address)],
    ['Shop phone', formatPhone(site.phone)],
  ];

  return (
    <dl className={classNames('surface-reset flex flex-col gap-4 rounded-lg border border-border-default bg-bg-surface p-6 text-text-primary', className)}>
      {items.map(([label, value]) => (
        <div key={label} className="flex flex-col gap-1">
          <dt className="text-caption text-subdued">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
