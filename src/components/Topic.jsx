import Heading from './Heading.jsx';

// One topic on a page with a lot to read. From lg its heading is beside the text, so the headings are easy to scan.
export default function Topic({ title, children }) {
  return (
    <div className="grid gap-4 border-t border-border-default pt-6 lg:grid-cols-[1fr_2fr] lg:gap-(--grid-gutter)">
      <Heading level={2} size="title">{title}</Heading>
      <div className="flex max-w-[65ch] flex-col gap-4">{children}</div>
    </div>
  );
}
