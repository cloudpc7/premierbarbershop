// A list of short terms, each with what it means or says. items: [{ term, text }].
export default function Facts({ items }) {
  return (
    <dl className="flex flex-col gap-3">
      {items.map(({ term, text }) => (
        <div key={term} className="grid gap-x-6 sm:grid-cols-[10rem_1fr]">
          <dt className="text-button">{term}</dt>
          <dd className="text-subdued">{text}</dd>
        </div>
      ))}
    </dl>
  );
}
