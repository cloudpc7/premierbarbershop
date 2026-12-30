import { useEffect } from 'react';

// Sets the name of the browser tab. "npm run build" writes the other tags for search engines: see constants/seo.js.
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
