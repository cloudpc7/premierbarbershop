import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router';

const getOpenMenu = () => document.querySelector('dialog[open]');

// An open phone menu gives the focus back to its button when it closes, so this waits for that.
function moveFocus(element) {
  const focus = () => element?.focus({ preventScroll: true });
  const menu = getOpenMenu();
  if (menu) menu.addEventListener('close', focus, { once: true });
  else focus();
}

// While a page opens, the text above a section can still change its height when the fonts arrive.
// This goes to the section once more after that, unless the visitor is already scrolling.
function settle(section) {
  const start = window.scrollY;
  document.fonts?.ready.then(() => {
    if (window.scrollY === start) section.scrollIntoView();
  });
}

// The browser scrolls by itself for plain links, but not for the router's, so this does it for every link that is followed.
// Links such as /#services go to the element with that id, which needs tabIndex={-1}. Other links go to the top of the page.
// It glides to a section of the page you are already on, unless the phone menu covers it or the visitor turned off motion.
// The keyboard focus moves along, so the next Tab continues from there.
export function useNavigationScroll(mainId) {
  const { hash, key, pathname } = useLocation();
  const navigationType = useNavigationType();
  const lastPathname = useRef(null);

  useEffect(() => {
    const isFirstPage = lastPathname.current === null;
    const isSamePage = navigationType !== 'POP' && lastPathname.current === pathname;
    lastPathname.current = pathname;
    const section = hash && document.getElementById(hash.slice(1));
    if (section) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      section.scrollIntoView({ behavior: isSamePage && !reducedMotion && !getOpenMenu() ? 'smooth' : 'auto' });
      if (isFirstPage) settle(section);
      moveFocus(section);
      return;
    }
    // POP is opening the site, Back or Forward. The browser restores the position for those.
    if (navigationType === 'POP') return;
    window.scrollTo(0, 0);
    moveFocus(document.getElementById(mainId));
  }, [hash, key, pathname, navigationType, mainId]);
}
