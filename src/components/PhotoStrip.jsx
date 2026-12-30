import Picture from './Picture.jsx';
import { getPhoto } from '../utils/photos.js';

// Photos in one row, equally tall and with nothing cut off. On phones the row is wider than the screen: people swipe
// through it, and the edge of the next photo shows that there is more. photos: [{ photo, photoAlt }].
export default function PhotoStrip({ photos }) {
  return (
    <ul className="-mx-(--container-padding) flex snap-x gap-2 overflow-x-auto scroll-px-(--container-padding) px-(--container-padding) -outline-offset-2 md:mx-0 md:overflow-visible md:px-0">
      {photos.map(({ photo, photoAlt }) => {
        const { width, height } = getPhoto(photo);
        // From md they fill the row together. Wider photos get more of it, which makes all of them equally tall.
        return (
          <li key={photo} style={{ flexGrow: width / height }} className="shrink-0 snap-start md:shrink md:basis-0">
            <Picture
              name={photo} alt={photoAlt} sizes="(min-width: 64rem) 31rem, (min-width: 48rem) 40vw, 80vw"
              className="h-[min(62vw,18rem)] w-auto max-w-none rounded-image md:h-auto md:w-full"
            />
          </li>
        );
      })}
    </ul>
  );
}
