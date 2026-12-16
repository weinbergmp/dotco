import { Accordion } from '@ds/components/Accordion';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

const selectProjectsContent = (
  <ul className="accordion-list">
    <li>
      🧩{' '}
      <a href={`${base}/work/flexible-components`}>Flexible Components</a>
      {' '}(<a href="https://angi.com" target="_blank" rel="noopener noreferrer">Angi</a>, 2023-2024)
    </li>
    <li>
      ⚛️{' '}
      <a href={`${base}/work/design-system-refresh`}>Component Library Refresh</a>
      {' '}(Understood, 2021)
    </li>
    <li>
      🌘{' '}
      <a href={`${base}/work/tokens-palettes-and-themes`}>Tokens, Palettes, and Dark Mode</a>
      {' '}(Understood, 2020-2021)
    </li>
    <li>
      📈{' '}
      <a href={`${base}/work/17seconds-brand-refresh`}>Brand Refresh + Merge</a>
      {' '}(<a href={`${base}/work/17seconds-brand-refresh`}>17seconds</a>, 2022)
    </li>
    <li className="accordion-list-more">
      More work:{' '}
      <a href={`${base}/design-systems`}>Design Systems</a>
      {' '}|{' '}
      <a href={`${base}/product`}>Product Design</a>
    </li>
  </ul>
);

const workExperienceContent = (
  <ul className="accordion-list">
    <li>↘︎ Design Systems Lead @ <a href="https://rakuten.com" target="_blank" rel="noopener noreferrer">Rakuten</a> (2025– )</li>
    <li>↘︎ Sr. Product Designer, Design Systems @ <a href={`${base}/work/flexible-components`}>Angi</a> (2022-2025)</li>
    <li>↘︎ Sr. UX Designer, Design Systems @ <a href={`${base}/work/17seconds-brand-refresh`}>17seconds</a> (2021-2022)</li>
    <li>↘︎ Product Designer @ <a href={`${base}/work/design-system-refresh`}>Understood</a> (2019-2021)</li>
    <li>↘︎ UX Architect @ Lovesac (2018-2019)</li>
    <li>↘︎ UX/UI Designer @ RepOne Strength (2017-2018)</li>
    <li>↘︎ Product Designer @ Resistance School (2017-2018)</li>
    <li>↘︎ UX Design Consultant @ High Frequency Economics (2016-2017)</li>
  </ul>
);

const speakingContent = (
  <ul className="accordion-list">
    <li>
      ↘︎{' '}
      <a href="https://www.designsystemspodcast.com/episodes/episode/767f3ce9/95-matt-weinberg-sr-product-designer-at-angi-empathy-first-approach-to-evolving-design-systems" target="_blank" rel="noopener noreferrer">
        Ep. 95: Empathy-First Approach to Evolving Design Systems
      </a>
      {' '}(🎙️ The Design Systems Podcast, 2024)
    </li>
    <li>
      ↘︎{' '}
      <a href="https://www.youtube.com/watch?v=3Qu1CmPi0GY" target="_blank" rel="noopener noreferrer">
        Invisible Systems: What Makes Design Systems Run
      </a>
      {' '}(🎥 UXHouse, 2021)
    </li>
    <li>
      ↘︎{' '}
      <a href="https://uxdesign.cc/designing-for-user-environments-663b1f8e782e" target="_blank" rel="noopener noreferrer">
        Designing for User Environments
      </a>
      {' '}(📝 UX Collective, 2019)
    </li>
    <li>
      ↘︎{' '}
      <a href="https://understooddotorg.medium.com/the-mindset-that-helps-us-design-for-everyone-87fa681558fb" target="_blank" rel="noopener noreferrer">
        The Mindset That Helps Us Design for Everyone
      </a>
      {' '}(📝 Understood, 2020)
    </li>
    <li>
      ↘︎{' '}
      <a href="https://understooddotorg.medium.com/the-accessibility-thats-often-overlooked-7f501e988ada" target="_blank" rel="noopener noreferrer">
        The Accessibility That's Often Overlooked
      </a>
      {' '}(📝 Understood, 2020)
    </li>
  </ul>
);

export function HomeAccordions() {
  return (
    <Accordion
      items={[
        {
          id: 'projects',
          title: 'Select Projects',
          content: selectProjectsContent,
          defaultOpen: true,
        },
        {
          id: 'experience',
          title: 'Work Experience',
          content: workExperienceContent,
        },
        {
          id: 'speaking',
          title: 'Speaking & Writing',
          content: speakingContent,
        },
      ]}
    />
  );
}
