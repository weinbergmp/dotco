import * as React from 'react';
import { Select } from '@ds/components/Select';

const FRAMEWORK_OPTIONS = [
  { value: 'react',   label: 'React' },
  { value: 'vue',     label: 'Vue' },
  { value: 'svelte',  label: 'Svelte' },
  { value: 'angular', label: 'Angular', disabled: true },
  { value: 'astro',   label: 'Astro' },
];

const GROUPED_OPTIONS = [
  {
    label: 'Design Tools',
    options: [
      { value: 'figma',  label: 'Figma' },
      { value: 'sketch', label: 'Sketch' },
      { value: 'framer', label: 'Framer' },
    ],
  },
  {
    label: 'Code Tools',
    options: [
      { value: 'storybook', label: 'Storybook' },
      { value: 'chromatic', label: 'Chromatic' },
    ],
  },
];

export function SelectDemo() {
  const [framework, setFramework] = React.useState<string | undefined>();
  const [tool, setTool] = React.useState<string | undefined>();

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
      <Select
        label="Framework"
        placeholder="Choose a framework…"
        options={FRAMEWORK_OPTIONS}
        value={framework}
        onValueChange={(v) => setFramework(v ?? undefined)}
      />
      <Select
        label="Tool category"
        placeholder="Choose a tool…"
        groups={GROUPED_OPTIONS}
        value={tool}
        onValueChange={(v) => setTool(v ?? undefined)}
      />
      <Select
        label="Disabled"
        placeholder="Not available"
        options={FRAMEWORK_OPTIONS}
        disabled
      />
    </div>
  );
}
