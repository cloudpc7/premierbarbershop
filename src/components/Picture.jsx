import { getPhoto } from '../utils/photos.js';

// A photo from src/assets/originals, after "npm run images". The browser picks the smallest file that looks sharp.
// sizes: how wide the photo is on screen, such as "(min-width: 64rem) 33vw, 100vw". className sets the real width.
// priority: only for the large photo at the top of a page. It loads first, and the others wait until they are near.
export default function Picture({ name, alt, sizes = '100vw', priority = false, className }) {
  const { avif, webp, src, width, height } = getPhoto(name);
  // "auto" lets browsers that know it measure a waiting photo themselves. The others skip it.
  const sizeList = priority ? sizes : `auto, ${sizes}`;

  return (
    <picture className="contents">
      {/* hidden, or it takes up a gap in a flex or grid layout. */}
      <source type="image/avif" srcSet={avif} sizes={sizeList} className="hidden" />
      {/* loading and sizes come before the addresses, or some browsers start on the wrong file. */}
      <img
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        sizes={sizeList}
        srcSet={webp}
        src={src}
        width={width}
        height={height}
        alt={alt}
        className={className}
      />
    </picture>
  );
}
