import Logo from '../../../components/Logo.jsx';
import { SHOP_PATH } from '../../../constants/navigation.js';
import { pages } from '../../../constants/seo.js';
import { usePageTitle } from '../../../hooks/usePageTitle.js';
import Bookings from './Bookings.jsx';

// Where the shop sees its bookings. No link on the site leads here: the shop opens the address itself.
// It has a simple header of its own, because the links in the other one are for customers.
// There is no sign-in yet, so the published site only shows the bookings of the same browser: see utils/bookingStore.js.
export default function ShopPage() {
  usePageTitle(pages[SHOP_PATH].title);

  return (
    <div className="flex min-h-svh flex-col">
      <header className="sticky top-0 z-10 h-(--nav-height) border-b border-border-default bg-bg-page">
        <div className="container-page flex h-full items-center">
          <Logo priority className="h-[calc(var(--nav-height)-0.5rem)]" />
        </div>
      </header>
      <main className="container-page flex-1 py-8 md:py-12">
        <Bookings />
      </main>
    </div>
  );
}
