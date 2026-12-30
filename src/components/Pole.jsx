import { classNames } from '../utils/classNames.js';

// A thin strip of a turning barber pole. It means "please wait", so always say that in words too.
export default function Pole({ className }) {
  return (
    <span aria-hidden="true" className={classNames('block h-1 overflow-clip', className)}>
      <span className="pole-stripes -mx-2 block h-full w-[calc(100%+3rem)]" />
    </span>
  );
}
