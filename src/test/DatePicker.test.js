import { useState } from 'react';
import { expectNoA11yViolations, renderWithProviders, screen } from '@test-utils';
import DatePicker from '../components/DatePicker.jsx';

const isMonday = (day) => new Date(day).getUTCDay() === 1;

function Example({ onChange, ...rest }) {
  const [day, setDay] = useState('');
  return <DatePicker {...rest} value={day} onChange={(next) => { setDay(next); onChange?.(next); }} />;
}
const open = (props) => renderWithProviders(<Example min="2027-01-12" max="2027-03-10" {...props} />);
const day = (name) => screen.getByRole('gridcell', { name });

test('picks a day, and only from the days that can be picked', async () => {
  const onChange = jest.fn();
  const { user, container } = open({ onChange, isClosed: isMonday });
  expect(screen.getByText('January 2027')).toBeInTheDocument();
  expect(day('Monday, January 11')).toBeDisabled(); // before min
  expect(day('Monday, January 18')).toBeDisabled(); // closed

  await user.click(day('Wednesday, January 20'));
  expect(onChange).toHaveBeenCalledWith('2027-01-20');
  expect(day('Wednesday, January 20')).toHaveAttribute('aria-selected', 'true');
  await expectNoA11yViolations(container);
});

test('stops at the first and last month', async () => {
  const { user } = open();
  const previous = screen.getByRole('button', { name: 'Previous month' });
  const next = screen.getByRole('button', { name: 'Next month' });
  await user.click(previous);
  expect(screen.getByText('January 2027')).toBeInTheDocument();
  await user.click(next);
  await user.click(next);
  await user.click(next);
  expect(screen.getByText('March 2027')).toBeInTheDocument();
  expect(next).toHaveFocus();
  expect(day('Thursday, March 11')).toBeDisabled(); // after max
});

test('the arrow keys move between days, skip closed ones and cross months', async () => {
  const onChange = jest.fn();
  const { user } = open({ onChange, isClosed: isMonday });
  await user.tab(); // previous month
  await user.tab(); // next month
  await user.tab();
  expect(day('Tuesday, January 12')).toHaveFocus();
  await user.keyboard('{ArrowLeft}');
  expect(day('Tuesday, January 12')).toHaveFocus(); // nothing before min
  await user.keyboard('{ArrowDown}{ArrowLeft}');
  expect(day('Sunday, January 17')).toHaveFocus(); // skipped Monday
  await user.keyboard('{PageDown}');
  expect(day('Tuesday, February 2')).toHaveFocus(); // February 1 is a Monday
  await user.keyboard('{ArrowLeft}');
  expect(day('Sunday, January 31')).toHaveFocus();
  await user.keyboard('{Enter}');
  expect(onChange).toHaveBeenCalledWith('2027-01-31');
});
