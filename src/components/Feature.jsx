import Heading from './Heading.jsx';

// A reason to choose the shop, in a few words and one sentence. Where that needs two lines, they are about as long.
export default function Feature({ title, headingLevel = 3, children }) {
  return (
    <div className="flex flex-col gap-2">
      <Heading level={headingLevel} size="subtitle">{title}</Heading>
      <p className="text-balance text-subdued">{children}</p>
    </div>
  );
}
