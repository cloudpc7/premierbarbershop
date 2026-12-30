import { useState } from 'react';
import { flushSync } from 'react-dom';
import Button from '../../../components/Button.jsx';
import ChoiceGroup from '../../../components/ChoiceGroup.jsx';
import DateField from '../../../components/DateField.jsx';
import Input from '../../../components/Input.jsx';
import Select from '../../../components/Select.jsx';
import { BARBER_OPTIONS, getBookingDays, getErrors, getTimes, isFullDay, SERVICE_OPTIONS, startBooking, withDay } from '../../../utils/booking.js';

const PAIR = 'grid gap-4 sm:grid-cols-2';

function focusFirstError(form) {
  const field = form.querySelector('[data-invalid], [aria-invalid="true"]');
  const target = field.matches('fieldset') ? field.querySelector('input:enabled') : field;
  target.focus();
}

// known: what is already filled in: see startBooking. onBook gets the booking once everything is filled in.
export default function BookingForm({ known, onBook }) {
  const [booking, setBooking] = useState(() => startBooking(known));
  const [days] = useState(getBookingDays);
  // Errors show after the first try, and each one goes away as soon as it is fixed.
  const [tried, setTried] = useState(false);
  const errors = tried ? getErrors(booking) : {};
  const set = (field) => (value) => setBooking((current) => ({ ...current, [field]: value }));
  const setFrom = (field) => (event) => set(field)(event.target.value);

  const onSubmit = (event) => {
    event.preventDefault();
    if (!Object.values(getErrors(booking)).some(Boolean)) {
      onBook({ ...booking, name: booking.name.trim() });
      return;
    }
    flushSync(() => setTried(true));
    focusFirstError(event.currentTarget);
  };

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-8">
      <div className={PAIR}>
        <Select label="Service" options={SERVICE_OPTIONS} value={booking.service} onChange={setFrom('service')} />
        <Select label="Barber" options={BARBER_OPTIONS} value={booking.barber} onChange={setFrom('barber')} />
      </div>
      <DateField
        {...days} isClosed={isFullDay} value={booking.day}
        onChange={(day) => setBooking((current) => withDay(current, day))} error={errors.day}
      />
      <ChoiceGroup legend="Time" name="time" options={getTimes(booking.day)} value={booking.time} onChange={set('time')} error={errors.time} />
      <div className={PAIR}>
        <Input label="Name" placeholder="Your name" autoComplete="name" value={booking.name} onChange={setFrom('name')} error={errors.name} />
        <Input
          label="Phone" placeholder="Your phone number" type="tel" autoComplete="tel"
          value={booking.phone} onChange={setFrom('phone')} error={errors.phone}
        />
      </div>
      <Button type="submit" variant="secondary" block>Confirm booking</Button>
    </form>
  );
}
