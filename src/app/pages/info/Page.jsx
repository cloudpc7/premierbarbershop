import Banner from '../../../components/Banner.jsx';
import Button from '../../../components/Button.jsx';
import Facts from '../../../components/Facts.jsx';
import PageTop from '../../../components/PageTop.jsx';
import Section from '../../../components/Section.jsx';
import TextLink from '../../../components/TextLink.jsx';
import Topic from '../../../components/Topic.jsx';
import { BOOK_LINK } from '../../../constants/navigation.js';
import { pages, site } from '../../../constants/seo.js';
import { usePageTitle } from '../../../hooks/usePageTitle.js';
import { formatPhone } from '../../../utils/shop.js';

// A page to read: one about a service, from constants/services.js, or a guide, from constants/guides.js.
// service: the one its buttons book. Each section has a title and any of these: text, a list of paragraphs. points, a
// list of { term, text }. steps, a list of sentences in order. links: other pages to go on to.
export default function InfoPage({ path, service, title, intro, photo, photoAlt, sections, links, bannerTitle }) {
  usePageTitle(pages[path].title);
  const book = { to: BOOK_LINK.to, state: { service }, children: 'Book your cut' };

  return (
    <>
      <PageTop
        title={title}
        intro={intro}
        photo={photo}
        photoAlt={photoAlt}
        actions={
          <>
            <Button {...book} />
            <Button href={`tel:${site.phone}`} variant="outline">Call {formatPhone(site.phone)}</Button>
          </>
        }
      />

      <Section surface="soft" aria-label={`More about: ${title}`}>
        {sections.map(({ title: topic, text = [], points, steps }) => (
          <Topic key={topic} title={topic}>
            {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {points && <Facts items={points} />}
            {steps && (
              <ol className="flex list-decimal flex-col gap-3 pl-6">
                {steps.map((step) => <li key={step} className="pl-2">{step}</li>)}
              </ol>
            )}
          </Topic>
        ))}
        <Topic title="Read next">
          <ul>
            {links.map(({ to, label }) => <li key={to}><TextLink to={to} className="tap-area">{label}</TextLink></li>)}
          </ul>
        </Topic>
      </Section>

      <Banner title={bannerTitle} action={<Button {...book} variant="secondary" />} />
    </>
  );
}
