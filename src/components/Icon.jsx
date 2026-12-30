import { classNames } from '../utils/classNames.js';

// Draws an icon in the color of the text around it. Without a label it is decoration.
// icon: one from the @fortawesome/free-...-svg-icons packages, which is as tall as the text. Or a file of the design's
// own icons in src/assets/icons, which needs a size, such as className="size-6".
// Use this instead of @fortawesome/react-fontawesome, which every visitor would have to download along with the page.
export default function Icon({ icon, label, className }) {
  const meaning = { role: label ? 'img' : undefined, 'aria-label': label, 'aria-hidden': label ? undefined : true };

  if (typeof icon === 'string') {
    return (
      <span
        {...meaning}
        style={{ maskImage: `url("${icon}")` }}
        className={classNames('inline-block shrink-0 bg-current mask-contain mask-center mask-no-repeat forced-color-adjust-none forced-colors:bg-[CanvasText]', className)}
      />
    );
  }

  const [width, height, , , shape] = icon.icon;
  return (
    <svg
      {...meaning}
      viewBox={`0 0 ${width} ${height}`}
      fill="currentColor"
      className={classNames('inline-block h-[1em] w-[1.25em] shrink-0 align-[-0.125em]', className)}
    >
      <path d={shape} />
    </svg>
  );
}
