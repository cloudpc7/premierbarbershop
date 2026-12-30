import Card from './Card.jsx';

// A customer's own words. Only use real reviews, and don't change what they say.
// Say above the reviews where they are from. date: "February 2019".
export default function ReviewCard({ author, date, children }) {
  return (
    <Card className="card-pole">
      <figure className="flex flex-1 flex-col gap-(--stack-gap)">
        <blockquote className="text-subtitle">{children}</blockquote>
        <figcaption className="mt-auto text-caption text-text-muted">{author} · {date}</figcaption>
      </figure>
    </Card>
  );
}
