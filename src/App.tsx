import React, { useState } from 'react';
import { Button } from './components/Button';
import { Input } from './components/Input';
import { Checkbox } from './components/Checkbox';
import { RadioGroup, RadioItem } from './components/Radio';
import { Select } from './components/Select';
import { Accordion } from './components/Accordion';
import { Dialog } from './components/Dialog';
import { Tabs } from './components/Tabs';
import { Switch } from './components/Switch';
import { Slider } from './components/Slider';
import { Tooltip } from './components/Tooltip';
import { NumberField } from './components/NumberField';

const section: React.CSSProperties = {
  marginBottom: '3rem',
};

const sectionTitle: React.CSSProperties = {
  fontFamily: 'var(--mw-font-heading)',
  fontSize: 'var(--mw-font-size-h4)',
  letterSpacing: 'var(--mw-letter-spacing-heading)',
  lineHeight: 'var(--mw-line-height-heading)',
  marginBottom: '1.5rem',
  color: 'var(--mw-color-black)',
};

const row: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '1rem',
  marginBottom: '1rem',
};

export function App() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [radioValue, setRadioValue] = useState('option-a');
  const [switchOn, setSwitchOn] = useState(false);

  return (
    <div
      style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '4rem 3vw',
        fontFamily: 'var(--mw-font-body)',
      }}
    >
      {/* ---- Header ---- */}
      <header style={{ marginBottom: '4rem' }}>
        <h1
          style={{
            fontFamily: 'var(--mw-font-heading)',
            fontSize: 'clamp(2.4rem, 5vw, 6rem)',
            letterSpacing: '-0.02em',
            lineHeight: '1.1',
            marginBottom: '0.5rem',
          }}
        >
          M/W
        </h1>
        <p style={{ fontSize: 'var(--mw-font-size-lg)', color: 'var(--mw-color-black)', opacity: 0.6 }}>
          Design system built on Base UI — styled from mattweinberg.co
        </p>
        <hr style={{ margin: '2rem 0', borderColor: 'var(--mw-color-gray-light)', borderStyle: 'solid' }} />
      </header>

      {/* ---- Color Palette ---- */}
      <section style={section}>
        <h2 style={sectionTitle}>Color Palette</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {[
            { name: 'white', bg: 'var(--mw-color-white)', border: true },
            { name: 'gray-light', bg: 'var(--mw-color-gray-light)' },
            { name: 'gray', bg: 'var(--mw-color-gray)' },
            { name: 'accent', bg: 'var(--mw-color-accent)', light: true },
            { name: 'black', bg: 'var(--mw-color-black)', light: true },
          ].map((swatch) => (
            <div key={swatch.name} style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: 'var(--mw-radius-md)',
                  background: swatch.bg,
                  border: swatch.border ? '1px solid var(--mw-color-gray-light)' : 'none',
                  marginBottom: '0.4rem',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--mw-font-body)',
                  fontSize: '0.75rem',
                  color: 'var(--mw-color-black)',
                  opacity: 0.6,
                }}
              >
                {swatch.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Typography ---- */}
      <section style={section}>
        <h2 style={sectionTitle}>Typography</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ fontFamily: 'var(--mw-font-heading)', fontSize: 'var(--mw-font-size-display)', letterSpacing: '-0.02em', lineHeight: '1' }}>Display</div>
          <div style={{ fontFamily: 'var(--mw-font-heading)', fontSize: 'var(--mw-font-size-h2)', letterSpacing: '-0.02em' }}>Heading 2</div>
          <div style={{ fontFamily: 'var(--mw-font-heading)', fontSize: 'var(--mw-font-size-h3)', letterSpacing: '-0.02em' }}>Heading 3</div>
          <div style={{ fontFamily: 'var(--mw-font-heading)', fontSize: 'var(--mw-font-size-h4)', letterSpacing: '-0.02em' }}>Heading 4</div>
          <div style={{ fontFamily: 'var(--mw-font-body)', fontSize: 'var(--mw-font-size-lg)' }}>Body Large — Almarai 1.4rem</div>
          <div style={{ fontFamily: 'var(--mw-font-body)', fontSize: 'var(--mw-font-size-md)' }}>Body Medium — Almarai 1rem</div>
          <div style={{ fontFamily: 'var(--mw-font-body)', fontSize: 'var(--mw-font-size-sm)', opacity: 0.6 }}>Body Small / Caption — Almarai 0.9rem</div>
        </div>
      </section>

      {/* ---- Buttons ---- */}
      <section style={section}>
        <h2 style={sectionTitle}>Button</h2>
        <div style={row}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="tertiary">Tertiary</Button>
        </div>
        <div style={row}>
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary">Medium</Button>
          <Button variant="primary" size="lg">Large</Button>
        </div>
        <div style={row}>
          <Button variant="primary" disabled>Disabled</Button>
          <Button variant="secondary" disabled>Disabled</Button>
        </div>
      </section>

      {/* ---- Input ---- */}
      <section style={section}>
        <h2 style={sectionTitle}>Input</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px' }}>
          <Input label="Full name" placeholder="Jane Doe" />
          <Input label="Email" type="email" placeholder="jane@example.com" description="We'll never share your email." />
          <Input label="Password" type="password" placeholder="••••••••" error="Must be at least 8 characters." />
          <Input placeholder="No label" />
        </div>
      </section>

      {/* ---- Checkbox ---- */}
      <section style={section}>
        <h2 style={sectionTitle}>Checkbox</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Checkbox label="Default unchecked" />
          <Checkbox label="Default checked" defaultChecked />
          <Checkbox label="Disabled" disabled />
          <Checkbox label="Disabled checked" disabled defaultChecked />
        </div>
      </section>

      {/* ---- Radio ---- */}
      <section style={section}>
        <h2 style={sectionTitle}>Radio</h2>
        <RadioGroup
          label="Pick an option"
          value={radioValue}
          onValueChange={setRadioValue}
        >
          <RadioItem value="option-a" label="Option A" />
          <RadioItem value="option-b" label="Option B" />
          <RadioItem value="option-c" label="Option C" />
          <RadioItem value="option-d" label="Disabled" disabled />
        </RadioGroup>
      </section>

      {/* ---- Select ---- */}
      <section style={section}>
        <h2 style={sectionTitle}>Select</h2>
        <div style={{ maxWidth: '280px' }}>
          <Select
            label="Role"
            placeholder="Choose a role…"
            options={[
              { value: 'designer', label: 'Product Designer' },
              { value: 'engineer', label: 'Engineer' },
              { value: 'pm', label: 'Product Manager' },
              { value: 'researcher', label: 'UX Researcher' },
            ]}
          />
        </div>
      </section>

      {/* ---- Accordion ---- */}
      <section style={section}>
        <h2 style={sectionTitle}>Accordion</h2>
        <Accordion
          items={[
            {
              id: '1',
              title: 'What does a design systems lead do?',
              content:
                'A design systems lead establishes and maintains the shared vocabulary, patterns, and tooling that allow product teams to build consistently and at speed.',
            },
            {
              id: '2',
              title: 'What tools power this system?',
              content: 'Base UI provides the unstyled, accessible primitives. CSS Modules handle scoped styling. Tokens are defined in TypeScript and mirrored as CSS custom properties.',
            },
            {
              id: '3',
              title: 'Is this based on a Squarespace site?',
              content: 'Yes — all colors, typefaces, and visual decisions were reverse-engineered from mattweinberg.co.',
              defaultOpen: true,
            },
          ]}
        />
      </section>

      {/* ---- Dialog ---- */}
      <section style={section}>
        <h2 style={sectionTitle}>Dialog</h2>
        <Button onClick={() => setDialogOpen(true)}>Open dialog</Button>
        <Dialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          title="Let's Chat"
          description="Feel free to reach out about talks, conferences, or just to say hi."
          footer={
            <>
              <Button variant="secondary" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setDialogOpen(false)}>Send message</Button>
            </>
          }
        >
          <Input label="Your name" placeholder="Jane Doe" style={{ marginBottom: '1rem' }} />
          <Input label="Message" placeholder="Hi Matt, I wanted to…" />
        </Dialog>
      </section>

      {/* ---- Tabs ---- */}
      <section style={section}>
        <h2 style={sectionTitle}>Tabs</h2>
        <Tabs
          items={[
            { value: 'work', label: 'Work', content: 'Design Systems Lead @ Rakuten (2025–). Sr. Product Designer @ Angi (2022–2025).' },
            { value: 'writing', label: 'Writing', content: 'Essays and case studies on inclusive design, design systems, and equity-first product thinking.' },
            { value: 'speaking', label: 'Speaking', content: 'Talks and panels on design systems, accessibility, and building empathy-first products.' },
          ]}
        />
      </section>

      {/* ---- Switch ---- */}
      <section style={section}>
        <h2 style={sectionTitle}>Switch</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Switch
            label={switchOn ? 'Dark mode on' : 'Dark mode off'}
            checked={switchOn}
            onCheckedChange={(v) => setSwitchOn(v)}
          />
          <Switch label="Notifications" defaultChecked />
          <Switch label="Disabled off" disabled />
          <Switch label="Disabled on" disabled defaultChecked />
        </div>
      </section>

      {/* ---- Slider ---- */}
      <section style={section}>
        <h2 style={sectionTitle}>Slider</h2>
        <div style={{ maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <Slider label="Opacity" defaultValue={60} min={0} max={100} />
          <Slider label="Range" defaultValue={[20, 80]} min={0} max={100} />
        </div>
      </section>

      {/* ---- Tooltip ---- */}
      <section style={section}>
        <h2 style={sectionTitle}>Tooltip</h2>
        <div style={row}>
          <Tooltip content="Design Systems Lead @ Rakuten">
            <Button variant="secondary">Hover me</Button>
          </Tooltip>
          <Tooltip content="mattweinberg.co" side="right">
            <Button variant="tertiary">Right side</Button>
          </Tooltip>
        </div>
      </section>

      {/* ---- NumberField ---- */}
      <section style={section}>
        <h2 style={sectionTitle}>Number Field</h2>
        <div style={{ maxWidth: '200px' }}>
          <NumberField label="Quantity" defaultValue={1} min={1} max={99} />
        </div>
      </section>
    </div>
  );
}
