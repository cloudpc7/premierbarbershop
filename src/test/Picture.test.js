import { readdirSync, statSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import Picture from '../components/Picture.jsx';

const OPTIMIZED = 'src/assets/optimized';
const MAX_BYTES = 400 * 1024;

test('offers every width in both formats, and keeps room for the photo', () => {
  const { container } = render(<Picture name="premier-icon" alt="Premier Barbers" sizes="10rem" />);
  const photo = screen.getByRole('img', { name: 'Premier Barbers' });
  expect(container.querySelector('source')).toHaveAttribute('type', 'image/avif');
  expect(container.querySelector('source').srcset).toMatch(/160x160\.avif 160w, .*320x320\.avif 320w, .*1024x1024\.avif 1024w$/);
  expect(photo.srcset).toMatch(/160x160\.webp 160w, .*1024x1024\.webp 1024w$/);
  expect(photo).toHaveAttribute('width', '1024');
  expect(photo).toHaveAttribute('height', '1024');
});

test('waits until it is near the screen, unless it has priority', () => {
  render(<><Picture name="premier-icon" alt="Later" sizes="10rem" /><Picture name="premier-icon" alt="First" sizes="10rem" priority /></>);
  expect(screen.getByRole('img', { name: 'Later' })).toHaveAttribute('loading', 'lazy');
  expect(screen.getByRole('img', { name: 'Later' })).toHaveAttribute('sizes', 'auto, 10rem');
  expect(screen.getByRole('img', { name: 'First' })).toHaveAttribute('loading', 'eager');
  expect(screen.getByRole('img', { name: 'First' })).toHaveAttribute('fetchpriority', 'high');
  expect(screen.getByRole('img', { name: 'First' })).toHaveAttribute('sizes', '10rem');
});

test('says what to do when a picture is missing', () => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  expect(() => render(<Picture name="nobody" alt="" />)).toThrow('npm run images');
  jest.restoreAllMocks();
});

test('every optimized file is small enough for a phone', () => {
  const tooLarge = readdirSync(OPTIMIZED).filter((file) => statSync(`${OPTIMIZED}/${file}`).size > MAX_BYTES);
  expect(tooLarge).toEqual([]);
});
