import { Accordion } from '@ds/components/Accordion';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * The three expandable sections from the live homepage, rendered with the
 * design system's Accordion (content is a ReactNode, so rich children work).
 *
 * NOTE: the live site's accordion differs slightly from the DS Accordion's
 * defaults (regular-weight dark trigger and gray hairlines vs. bold trigger
 * that turns accent-blue when open). Those differences are applied in
 * site.css under `.home-accordion` rather than by forking the component.
 */

const projects = (
  <ul className="accordion-list">
    <li>
      🧩{' '}
      <strong><a href={`${base}/work/flexible-components/`}>Flexible Components</a></strong>{' '}
      (<em>Angi, 2023-2024</em>)
    </li>
    <li>
      ⚛️{' '}
      <strong><a href={`${base}/work/design-system-refresh/`}>Component Library Refresh</a></strong>{' '}
      (<em>Understood, 2021</em>)
    </li>
    <li>
      🌘{' '}
      <strong><a href={`${base}/work/tokens-palettes-and-themes/`}>Tokens, Palettes, and Dark Mode</a></strong>{' '}
      (<em>Understood, 2020-2021</em>)
    </li>
    <li>
      📈{' '}
      <strong><a href={`${base}/work/17seconds-brand-refresh/`}>Brand Refresh + Merge</a></strong>{' '}
      (<em>17seconds, 2022</em>)
    </li>
    <li className="accordion-list-more">
      More work:{' '}
      <strong><a href={`${base}/design-systems/`}>Design Systems</a></strong>
      {' | '}
      <strong><a href={`${base}/product/`}>Product Design</a></strong>
    </li>
  </ul>
);

const experience = (
  <ul className="accordion-list">
    <li>↘︎ Design Systems Lead @ Rakuten (2025- )</li>
    <li>↘︎ Sr. Product Designer, Design Systems @ Angi (2022-2025)</li>
    <li>↘︎ Sr. UX Designer, Design Systems @ 17seconds (2021-2022)</li>
    <li>↘︎ Product Designer @ Understood (2019-2021)</li>
    <li>↘︎ UX Architect @ Lovesac (2018-2019)</li>
    <li>↘︎ UX/UI Designer @ RepOne Strength (2017-2018)</li>
    <li>↘︎ Product Designer @ Resistance School (2017-2018)</li>
    <li>↘︎ UX Design Consultant @ High Frequency Economics (2016-2017)</li>
  </ul>
);

const talks = [
  {
    href: 'https://www.designsystemspodcast.com/episodes/episode/767f3ce9/95-matt-weinberg-sr-product-designer-at-angi-empathy-first-approach-to-evolving-design-systems',
    title: 'Ep. 95: Empathy-First Approach to Evolving Design Systems',
    meta: '🎙️ The Design Systems Podcast, 2024',
  },
  {
    href: 'https://www.youtube.com/watch?v=3Qu1CmPi0GY',
    title: 'Invisible Systems: What Makes Design Systems Run',
    meta: '🎥 UXHouse, 2021',
  },
  {
    href: 'https://uxdesign.cc/designing-for-user-environments-663b1f8e782e',
    title: 'Designing for User Environments',
    meta: '📝 UX Collective, 2019',
  },
  {
    href: 'https://understooddotorg.medium.com/the-mindset-that-helps-us-design-for-everyone-87fa681558fb',
    title: 'The Mindset That Helps Us Design for Everyone',
    meta: '📝 Understood, 2020',
  },
  {
    href: 'https://understooddotorg.medium.com/the-accessibility-thats-often-overlooked-7f501e988ada',
    title: 'The Accessibility That’s Often Overlooked',
    meta: '📝 Understood, 2020',
  },
];

const speaking = (
  <ul className="accordion-list">
    {talks.map((t) => (
      <li key={t.href}>
        ↘︎{' '}
        <a href={t.href} target="_blank" rel="noopener noreferrer">{t.title}</a>{' '}
        ({t.meta})
      </li>
    ))}
  </ul>
);

export function HomeAccordions() {
  return (
    <Accordion
      className="home-accordion"
      items={[
        { id: 'projects', title: 'Select Projects', content: projects, defaultOpen: true },
        { id: 'experience', title: 'Work Experience', content: experience },
        { id: 'speaking', title: 'Speaking & Writing', content: speaking },
      ]}
    />
  );
}
