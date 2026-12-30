import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router';
import App from '../App.jsx';
import { HERO } from '../constants/home.js';
import { NAV_LINKS } from '../constants/navigation.js';
import { pages, site } from '../constants/seo.js';

// jsdom doesn't scroll. This remembers where the page was told to go.
const goneTo = [];
beforeEach(() => {
  goneTo.length = 0;
  Element.prototype.scrollIntoView = function scrollIntoView() { goneTo.push(this.id); };
  window.scrollTo = () => goneTo.push('top');
});

function open(address) {
  window.history.replaceState(null, '', address);
  return { user: userEvent.setup(), ...render(<App />, { wrapper: BrowserRouter }) };
}

test('every link in the header goes to its section, and the keyboard focus moves along', async () => {
  const { user } = open('/');
  expect(document.title).toBe(pages['/'].title);
  expect(goneTo).toEqual([]);

  const nav = screen.getByRole('navigation', { name: 'Main' });
  for (const { to, label } of NAV_LINKS.filter((link) => link.to.startsWith('/#'))) {
    const id = to.replace('/#', '');
    await user.click(within(nav).getByRole('link', { name: label }));
    expect(goneTo.at(-1)).toBe(id);
    expect(document.getElementById(id)).toHaveFocus();
  }
  await user.click(within(nav).getByRole('link', { name: 'Contact' }));
  expect(document.title).toBe(pages['/contact'].title);
  expect(goneTo.at(-1)).toBe('top');
});

test('a link in the phone menu closes it, and the focus ends up at the section', async () => {
  const { user } = open('/');
  await user.click(screen.getByRole('button', { name: 'Menu' }));
  const menu = screen.getByRole('dialog', { name: 'Menu' });
  await user.click(within(menu).getByRole('link', { name: 'Reviews' }));
  await waitFor(() => expect(menu).not.toHaveAttribute('open'));
  expect(goneTo.at(-1)).toBe('reviews');
  expect(document.getElementById('reviews')).toHaveFocus();
});

test('the logo in the phone menu closes it too', async () => {
  const { user } = open('/');
  await user.click(screen.getByRole('button', { name: 'Menu' }));
  const menu = screen.getByRole('dialog', { name: 'Menu' });
  await user.click(within(menu).getByRole('link', { name: site.name }));
  await waitFor(() => expect(menu).not.toHaveAttribute('open'));
  expect(goneTo.at(-1)).toBe('top');
});

test('an address with a section opens at that section, also after the fonts change the height above it', async () => {
  let fontsArrive;
  document.fonts = { ready: new Promise((resolve) => { fontsArrive = resolve; }) };
  open('/#barbers');
  expect(goneTo).toEqual(['barbers']);
  await act(async () => fontsArrive());
  expect(goneTo).toEqual(['barbers', 'barbers']);
  delete document.fonts;
});

test('an address without a page says so, and leads on', async () => {
  const { user } = open('/prices');
  expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
  expect(document.title).toBe(`Page not found | ${site.name}`);
  await user.click(screen.getByRole('link', { name: 'Back to home' }));
  expect(screen.getByRole('heading', { level: 1, name: HERO.title })).toBeInTheDocument();
});

test('a button to book opens the booking page at the top, without that button in its header', async () => {
  const { user } = open('/');
  await user.click(within(screen.getByRole('banner')).getByRole('link', { name: 'Book now' }));
  expect(screen.getByRole('heading', { level: 1, name: 'Book your cut' })).toBeInTheDocument();
  expect(goneTo.at(-1)).toBe('top');
  expect(screen.getByRole('main')).toHaveFocus();
  expect(screen.queryByRole('link', { name: 'Book now' })).not.toBeInTheDocument();
});
