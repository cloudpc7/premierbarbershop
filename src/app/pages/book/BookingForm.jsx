import { useId, useState } from 'react';
import { flushSync } from 'react-dom';
import Alert from '../../../components/Alert.jsx';
import Button from '../../../components/Button.jsx';
import ChoiceGroup from '../../../components/ChoiceGroup.jsx';
import Collapse from '../../../components/Collapse.jsx';
import DateField from '../../../components/DateField.jsx';
import Heading from '../../../components/Heading.jsx';
import Input from '../../../components/Input.jsx';
import Select from '../../../components/Select.jsx';
import TextLink from '../../../components/TextLink.jsx';
import { site } from '../../../constants/seo.js';
import { BARBER_OPTIONS, getBookingDays, getErrors, getTimes, isFullDay, SERVICE_OPTIONS, startBooking, withDay } from '../../../utils/booking.js';
import { formatDay } from '../../../utils/days.js';
import { formatTime } from '../../../utils/shop.js';

const PAIR = 'grid gap-4 sm:grid-cols-2';

function Part({ title, children }) {
  const titleId = useId();

  return (
    <div role="group" aria-labelledby={titleId} className="flex flex-col gap-6">
      <Heading level={2} size="subtitle" id={titleId}>{title}</Heading>
      {children}
    </div>
  );
}

function focusFirstError(form) {
  const field = form.querySelector('[data-invalid], [aria-invalid="true"]');
  const target = field.matches('fieldset') ? field.querySelector('input:enabled') : field;
  target.focus();
}

// known: what is already filled in: see startBooking. onBook gets the booking once everything is filled in, and saves it.
// While it does, the button waits. If it fails, the form says so and keeps everything.
export default function BookingForm({ known, onBook }) {
  const [booking, setBooking] = useState(() => startBooking(known));
  const [days] = useState(getBookingDays);
  // Errors show after the first try, and each one goes away as soon as it is fixed.
  const [tried, setTried] = useState(false);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const errors = tried ? getErrors(booking) : {};
  const { service, day, time } = booking;
  const set = (field) => (value) => setBooking((current) => ({ ...current, [field]: value }));
  const setFrom = (field) => (event) => set(field)(event.target.value);

  const save = async () => {
    setFailed(false);
    setSaving(true);
    try {
      await onBook({ ...booking, name: booking.name.trim(), phone: booking.phone.trim() });
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (!Object.values(getErrors(booking)).some(Boolean)) {
      save();
      return;
    }
    flushSync(() => setTried(true));
    focusFirstError(event.currentTarget);
  };

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-10">
      <Part title="Your appointment">
        <div className={PAIR}>
          <Select label="Service" options={SERVICE_OPTIONS} value={service} onChange={setFrom('service')} />
          <Select label="Barber" options={BARBER_OPTIONS} value={booking.barber} onChange={setFrom('barber')} />
        </div>
        <DateField
          {...days} isClosed={isFullDay} value={day}
          onChange={(next) => setBooking((current) => withDay(current, next))} error={errors.day}
        />
        <ChoiceGroup
          legend="Time" hint={day ? undefined : 'Choose a date first.'} name="time" options={getTimes(day)}
          value={time} onChange={set('time')} error={errors.time}
        />
      </Part>
      <Part title="Your details">
        <div className={PAIR}>
          <Input
            label="Name" placeholder="Your name" autoComplete="name" maxLength={100}
            value={booking.name} onChange={setFrom('name')} error={errors.name}
          />
          <Input
            label="Phone" placeholder="Your phone number" type="tel" autoComplete="tel" maxLength={30}
            value={booking.phone} onChange={setFrom('phone')} error={errors.phone}
          />
        </div>
      </Part>
      <div>
        {/* What they are about to book, because the choices can be off the screen by now. */}
        <Collapse open={Boolean(day && time)}>
          <p className="pb-4 font-semibold text-balance">{service} on {day && formatDay(day)} at {time && formatTime(time)}</p>
        </Collapse>
        <Collapse open={failed}>
          <Alert variant="error" title="Your booking wasn't saved" className="mb-4">
            <p>Try again, or <TextLink href={`tel:${site.phone}`} variant="plain" className="underline">call the shop</TextLink> to book.</p>
          </Alert>
        </Collapse>
        <Button type="submit" block loading={saving}>{saving ? 'Booking...' : 'Confirm booking'}</Button>
      </div>
    </form>
  );
}
