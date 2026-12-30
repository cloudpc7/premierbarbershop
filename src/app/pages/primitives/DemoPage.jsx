import { useState } from 'react';
import ChoiceGroup from '../../../components/ChoiceGroup.jsx';
import Heading from '../../../components/Heading.jsx';
import Reveal from '../../../components/Reveal.jsx';
import Section from '../../../components/Section.jsx';

// Every look in src/theme/global.css.
const THEMES = [{ value: 'premier', label: 'Premier' }, { value: 'route66', label: 'Route 66' }];
const FONTS = [{ value: 'premier', label: 'Premier' }, { value: 'bold', label: 'Bold' }, { value: 'classic', label: 'Classic' }];

// Only this look uses these two fonts, and only this page shows it, so visitors never download them.
const CLASSIC_FONTS = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&family=Source+Sans+3:wght@400;500;600&display=swap';

// The frame of /primitives and /components, with switches for the look.
export default function DemoPage({ title, header, footer, children }) {
  const [theme, setTheme] = useState('premier');
  const [font, setFont] = useState('premier');

  return (
    <div data-theme={theme} data-font={font}>
      {font === 'classic' && <link rel="stylesheet" href={CLASSIC_FONTS} />}
      {header}
      <main>
        <Section surface="inverse">
          <Reveal><Heading level={1}>{title}</Heading></Reveal>
          <div className="flex flex-wrap gap-8">
            <ChoiceGroup legend="Theme" name="theme" options={THEMES} value={theme} onChange={setTheme} />
            <ChoiceGroup legend="Font" name="font" options={FONTS} value={font} onChange={setFont} />
          </div>
        </Section>
        {children}
      </main>
      {footer}
    </div>
  );
}
