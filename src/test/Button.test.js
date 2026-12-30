import { renderWithProviders, screen } from '@test-utils';
import Button from '../components/Button.jsx';

test('is a button that does not submit forms by itself', async () => {
  const onClick = jest.fn();
  const { user } = renderWithProviders(<Button onClick={onClick}>Book now</Button>);
  const button = screen.getByRole('button', { name: 'Book now' });
  expect(button).toHaveAttribute('type', 'button');
  await user.click(button);
  expect(onClick).toHaveBeenCalledTimes(1);
});

test('is a link when it goes somewhere', () => {
  renderWithProviders(<><Button to="/book">Book now</Button><Button href="tel:+1">Call</Button></>);
  expect(screen.getByRole('link', { name: 'Book now' })).toHaveAttribute('href', '/book');
  expect(screen.getByRole('link', { name: 'Call' })).toHaveAttribute('href', 'tel:+1');
});

test('while loading it keeps the focus, but neither clicks nor submits', async () => {
  const onClick = jest.fn();
  const onSubmit = jest.fn((event) => event.preventDefault());
  const { user } = renderWithProviders(
    <form onSubmit={onSubmit}><Button type="submit" loading onClick={onClick}>Booking...</Button></form>,
  );
  const button = screen.getByRole('button', { name: 'Booking...' });
  await user.click(button);
  expect(button).toHaveFocus();
  expect(button).toHaveAttribute('aria-busy', 'true');
  expect(onClick).not.toHaveBeenCalled();
  expect(onSubmit).not.toHaveBeenCalled();
});
