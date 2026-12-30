import { classNames } from '../utils/classNames.js';

// Uncovers its content from left to right, like one pass of a razor, when the page opens.
// Use it for one thing at the top of a page, such as the big heading. Never for the photo there: that would show later.
// The movement is in global.css and not in react-spring, so the heading doesn't wait until the script has loaded.
export default function Reveal({ className, children }) {
  return <div className={classNames('reveal', className)}>{children}</div>;
}
