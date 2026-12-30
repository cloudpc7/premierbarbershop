import Card from './Card.jsx';

// A customer's own words. Only use real reviews, and don't change what they say.
// source: where it was written, such as "Recommends on Facebook". date: "February 2019".
export default function ReviewCard({ source, author, date, children }) {
  return (
    <Card className="card-pole">
      <figure className="flex flex-1 flex-col gap-(--stack-gap)">
        <p className="text-caption text-subdued">{source}</p>
        <blockquote>{children}</blockquote>
        <figcaption className="mt-auto text-caption text-text-muted">{author} · {date}</figcaption>
      </figure>
    </Card>
  );
}
