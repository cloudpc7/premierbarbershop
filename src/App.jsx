import { lazy, Suspense } from 'react';
import { useReducedMotion } from '@react-spring/web';
import { Outlet, Route, Routes, useLocation } from 'react-router';
import BookPage from './app/pages/book/Page.jsx';
import BookedPage from './app/pages/book/confirmed/Page.jsx';
import ContactPage from './app/pages/contact/Page.jsx';
import HomePage from './app/pages/home/Page.jsx';
import InfoPage from './app/pages/info/Page.jsx';
import NotFoundPage from './app/pages/not-found/Page.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import { GUIDES } from './constants/guides.js';
import { BOOKED_PATH, BOOK_LINK, CONTACT_LINK, SHOP_PATH } from './constants/navigation.js';
import { SERVICE_PAGES } from './constants/services.js';
import { useNavigationScroll } from './hooks/useNavigationScroll.js';

// Only the shop opens this page, so visitors don't download it.
const ShopPage = lazy(() => import('./app/pages/shop/Page.jsx'));

// The shared components in every look. Only while developing: they aren't part of the finished site.
const PrimitivesPage = import.meta.env.DEV ? lazy(() => import('./app/pages/primitives/Page.jsx')) : null;
const ComponentsPage = import.meta.env.DEV ? lazy(() => import('./app/pages/components/Page.jsx')) : null;

const MAIN_ID = 'main-content';

// Every page shares the header and the footer, which stays at the bottom of the window on short pages.
// tabIndex lets the "Skip to main content" link and useNavigationScroll move focus to the page.
function Layout() {
  useNavigationScroll(MAIN_ID);
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-svh flex-col">
      <a href={`#${MAIN_ID}`} className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:px-5">
        Skip to main content
      </a>
      <Header showBooking={!pathname.startsWith(BOOK_LINK.to)} />
      <main id={MAIN_ID} tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

// A new page goes in src/app/pages, gets a <Route> here, and an entry in constants/seo.js.
// This needs a router around it: main.jsx has the one for browsers, and entry-server.jsx the one for the build.
export default function App() {
  // Turns off every react-spring animation for people who turned off motion on their device.
  useReducedMotion();

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        {[...SERVICE_PAGES, ...GUIDES].map((page) => <Route key={page.path} path={page.path} element={<InfoPage {...page} />} />)}
        <Route path={CONTACT_LINK.to} element={<ContactPage />} />
        <Route path={BOOK_LINK.to} element={<BookPage />} />
        <Route path={BOOKED_PATH} element={<BookedPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path={SHOP_PATH} element={<Suspense><ShopPage /></Suspense>} />
      {PrimitivesPage && <Route path="/primitives" element={<Suspense><PrimitivesPage /></Suspense>} />}
      {ComponentsPage && <Route path="/components" element={<Suspense><ComponentsPage /></Suspense>} />}
    </Routes>
  );
}
