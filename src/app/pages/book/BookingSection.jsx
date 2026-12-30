import Section from '../../../components/Section.jsx';

// The narrow column of both booking pages. The other props go to <Section>.
export default function BookingSection({ children, ...rest }) {
  return (
    <Section {...rest} className="py-8 md:py-12 lg:py-16">
      <div className="mx-auto flex w-full max-w-180 flex-col gap-8">{children}</div>
    </Section>
  );
}
