import { classNames } from '../utils/classNames.js';

const SIZE = {
  hero: 'display-hero',
  page: 'display-header max-md:text-4xl', // the main heading of a page without a hero: also on phones larger than any other
  header: 'display-header',
  title: 'display-title',
  subtitle: 'text-subtitle',
  card: 'card-title',
  label: 'text-button',
};
const SIZE_OF_LEVEL = { 1: 'hero', 2: 'header', 3: 'title' };

// level is the place in the page's outline: one 1 per page, and no steps skipped. size only changes how it looks.
export default function Heading({ level = 2, size = SIZE_OF_LEVEL[level] ?? 'card', className, ...rest }) {
  const Tag = `h${level}`;
  return <Tag {...rest} className={classNames(SIZE[size], 'text-balance', className)} />;
}
