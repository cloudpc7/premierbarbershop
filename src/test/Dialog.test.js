import { fireEvent, renderWithProviders, screen, waitFor } from '@test-utils';
import Dialog from '../components/Dialog.jsx';

const show = (props) => renderWithProviders(<Dialog open title="Menu" onClose={jest.fn()} {...props}>Links</Dialog>);

test('opens and closes with the open prop', async () => {
  const { container, rerender } = show({ open: false });
  const dialog = container.querySelector('dialog');
  expect(dialog).not.toHaveAttribute('open');
  rerender(<Dialog open title="Menu" onClose={jest.fn()}>Links</Dialog>);
  expect(screen.getByRole('dialog', { name: 'Menu' })).toHaveTextContent('Links');
  rerender(<Dialog open={false} title="Menu" onClose={jest.fn()}>Links</Dialog>);
  await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
});

test('asks to close with the close button, Escape and a click beside it, but not a click inside', async () => {
  const onClose = jest.fn();
  const { user } = show({ onClose });
  const dialog = screen.getByRole('dialog', { name: 'Menu' });

  fireEvent.click(screen.getByText('Links'));
  expect(onClose).not.toHaveBeenCalled();
  await user.click(screen.getByRole('button', { name: 'Close' }));
  expect(onClose).toHaveBeenCalledTimes(1);
  fireEvent.click(dialog);
  expect(onClose).toHaveBeenCalledTimes(2);
  // The browser sends "cancel" for Escape. Stopping that keeps the window there while it moves out of sight.
  expect(fireEvent(dialog, new Event('cancel', { cancelable: true }))).toBe(false);
  expect(onClose).toHaveBeenCalledTimes(3);
});

test('says so when the browser closed it by itself', () => {
  const onClose = jest.fn();
  show({ onClose });
  screen.getByRole('dialog', { name: 'Menu' }).close();
  expect(onClose).toHaveBeenCalledTimes(1);
});
