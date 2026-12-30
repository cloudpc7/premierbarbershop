import Heading from './Heading.jsx';

// A reason to choose the shop, in a few words and one sentence.
export default function Feature({ title, headingLevel = 3, children }) {
  return (
    <div className="flex flex-col gap-2">
      <Heading level={headingLevel} size="subtitle">{title}</Heading>
      <p className="text-subdued">{children}</p>
    </div>
  );
}
