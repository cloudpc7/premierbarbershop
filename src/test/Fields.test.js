import { useState } from 'react';
import { expectNoA11yViolations, renderWithProviders, screen, waitFor } from '@test-utils';
import ChoiceGroup from '../components/ChoiceGroup.jsx';
import DateField from '../components/DateField.jsx';
import Input from '../components/Input.jsx';
import Select from '../components/Select.jsx';

const TIMES = [
  { value: '09:00', label: '9:00 AM' },
  { value: '09:30', label: '9:30 AM', disabled: true },
  { value: '10:00', label: '10:00 AM' },
];

function Times({ onChange }) {
  const [time, setTime] = useState('');
  return <ChoiceGroup legend="Time" name="time" options={TIMES} value={time} onChange={(value) => { setTime(value); onChange(value); }} />;
}

test('a field is named by its label, and described by its hint and its error', () => {
  renderWithProviders(<Input label="Phone" hint="With area code" error="Enter 10 digits." />);
  const field = screen.getByRole('textbox', { name: 'Phone' });
  expect(field).toBeRequired();
  expect(field).toBeInvalid();
  expect(field).toHaveAccessibleDescription('With area code Enter 10 digits.');
});

test('a list is named by its label and gives what was picked', async () => {
  const onChange = jest.fn();
  const options = [{ value: 'cut', label: 'Haircut' }, { value: 'shave', label: 'Shave' }];
  const { user } = renderWithProviders(<Select label="Service" options={options} onChange={(event) => onChange(event.target.value)} />);
  await user.selectOptions(screen.getByRole('combobox', { name: 'Service' }), 'Shave');
  expect(onChange).toHaveBeenCalledWith('shave');
});

test('the date field opens a calendar, and shows the day once it is picked', async () => {
  function Example() {
    const [day, setDay] = useState('');
    return <DateField value={day} onChange={setDay} min="2027-01-04" error={!day && 'Choose a day.'} />;
  }
  const { user, container } = renderWithProviders(<Example />);
  const field = screen.getByRole('button', { name: 'Date Choose a date' });
  expect(field).toHaveAccessibleDescription('Choose a day.');

  await user.click(field);
  expect(field).toHaveAttribute('aria-expanded', 'true');
  await expectNoA11yViolations(container);
  await user.keyboard('{Escape}');
  await waitFor(() => expect(screen.queryByRole('grid')).not.toBeInTheDocument());

  await user.click(field);
  await user.click(screen.getByRole('gridcell', { name: 'Thursday, January 7' }));
  await waitFor(() => expect(screen.queryByRole('grid')).not.toBeInTheDocument());
  expect(field).toHaveAccessibleName('Date Thursday, January 7');
  expect(field).toHaveFocus();
});

test('the calendar lies over the page, so it closes when someone goes on somewhere else', async () => {
  const { user } = renderWithProviders(<><DateField value="2027-01-07" onChange={() => {}} min="2027-01-04" /><Input label="Name" /></>);
  const field = screen.getByRole('button', { name: /^Date/ });
  const name = screen.getByRole('textbox', { name: 'Name' });
  const expectClosed = () => waitFor(() => expect(screen.queryByRole('grid')).not.toBeInTheDocument());

  await user.click(field);
  await user.click(screen.getByRole('button', { name: 'Next month' }));
  expect(field).toHaveAttribute('aria-expanded', 'true');
  await user.click(name);
  await expectClosed();
  expect(name).toHaveFocus();

  await user.click(field);
  await user.tab(); // previous month, which is still there on the first month
  await user.tab(); // next month
  await user.tab(); // the day
  expect(field).toHaveAttribute('aria-expanded', 'true');
  await user.tab();
  expect(name).toHaveFocus();
  await expectClosed();
});

test('a group of choices is described by its hint and its error', () => {
  renderWithProviders(<ChoiceGroup legend="Time" name="time" hint="Choose a date first." options={TIMES} value="" error="Pick a time." />);
  expect(screen.getByRole('radiogroup', { name: 'Time' })).toHaveAccessibleDescription('Choose a date first. Pick a time.');
});

test('an optional field says so', () => {
  renderWithProviders(<Input label="Note" optional />);
  expect(screen.getByRole('textbox', { name: 'Note (optional)' })).not.toBeRequired();
});

test('an error appears, changes and goes away', async () => {
  const { rerender } = renderWithProviders(<Input label="Phone" />);
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  rerender(<Input label="Phone" error="Enter a phone number." />);
  expect(await screen.findByRole('alert')).toHaveTextContent('Enter a phone number.');
  rerender(<Input label="Phone" error="Enter 10 digits." />);
  await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Enter 10 digits.'));
  rerender(<Input label="Phone" />);
  await waitFor(() => expect(screen.queryByRole('alert')).not.toBeInTheDocument());
});

test('one choice can be picked by mouse or keyboard, but not one that is taken', async () => {
  const onChange = jest.fn();
  const { user } = renderWithProviders(<Times onChange={onChange} />);
  expect(screen.getByRole('radiogroup', { name: 'Time' })).toBeInTheDocument();

  await user.click(screen.getByText('9:30 AM'));
  expect(onChange).not.toHaveBeenCalled();
  await user.click(screen.getByText('9:00 AM'));
  expect(screen.getByRole('radio', { name: '9:00 AM' })).toBeChecked();
  await user.keyboard('{ArrowRight}');
  expect(onChange).toHaveBeenLastCalledWith('10:00');
  expect(screen.getByRole('radio', { name: '9:00 AM' })).not.toBeChecked();
});
