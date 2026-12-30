import Button from '../../../components/Button.jsx';
import Heading from '../../../components/Heading.jsx';
import Section from '../../../components/Section.jsx';
import TextLink from '../../../components/TextLink.jsx';
import { BOOK_LINK } from '../../../constants/navigation.js';
import { site } from '../../../constants/seo.js';
import { usePageTitle } from '../../../hooks/usePageTitle.js';

// Shown for every address that has no page.
export default function NotFoundPage() {
  usePageTitle(`Page not found | ${site.name}`);

  return (
    <Section aria-label="Page not found">
      <div className="stack text-center sm:items-center">
        <Heading level={1} size="page">Page not found</Heading>
        <p className="text-balance text-subdued">That page doesn&apos;t exist or has moved. You can still book a cut from here.</p>
        <Button to={BOOK_LINK.to}>{BOOK_LINK.label}</Button>
        <TextLink to="/" variant="plain" className="tap-area self-center text-caption underline">Back to home</TextLink>
      </div>
    </Section>
  );
}
