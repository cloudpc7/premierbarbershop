import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import Button from './Button.jsx';
import Dialog from './Dialog.jsx';
import IconButton from './IconButton.jsx';
import Logo from './Logo.jsx';
import { BOOK_LINK, NAV_LINKS } from '../constants/navigation.js';

const BARS = ['top', 'middle', 'bottom'];

// Stays at the top of the window, as wide as the content of the page. Below lg the links are in a menu that covers the
// screen, and "Book now" stays beside its button.
// showBooking: leave the "Book now" button out on the booking pages themselves.
export default function Header({ showBooking = true }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const { pathname } = useLocation();
  const getCurrent = (to) => (to === pathname ? 'page' : undefined);

  return (
    <header className="sticky top-0 z-10 h-(--nav-height) border-b border-border-default bg-bg-page text-text-primary">
      <div className="container-page flex h-full items-center gap-4">
        <Logo priority className="h-[calc(var(--nav-height)-0.5rem)]" />
        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex gap-8">
            {NAV_LINKS.map(({ to, label }) => <li key={to}><Link to={to} aria-current={getCurrent(to)} className="nav-link">{label}</Link></li>)}
          </ul>
        </nav>
        {showBooking && <Button to={BOOK_LINK.to} className="ml-auto max-md:px-4 lg:ml-4">{BOOK_LINK.label}</Button>}
        <IconButton
          label="Menu" aria-haspopup="dialog" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}
          className={showBooking ? '-mr-2.5 lg:hidden' : '-mr-2.5 ml-auto lg:hidden'}
        >
          <span className="flex w-6 flex-col gap-1">
            {BARS.map((bar) => <span key={bar} className="border-t-2 border-current" />)}
          </span>
        </IconButton>
      </div>

      <Dialog open={menuOpen} onClose={closeMenu} title="Menu" placement="full" header={<Logo onClick={closeMenu} className="h-14" />}>
        <nav aria-label="Menu" className="flex flex-1 flex-col gap-6">
          <ul>
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to} className="border-b border-border-default">
                <Link to={to} onClick={closeMenu} aria-current={getCurrent(to)} className="nav-link display-title w-full py-4">{label}</Link>
              </li>
            ))}
          </ul>
          <Button to={BOOK_LINK.to} onClick={closeMenu} block className="mt-auto">{BOOK_LINK.label}</Button>
        </nav>
      </Dialog>
    </header>
  );
}
