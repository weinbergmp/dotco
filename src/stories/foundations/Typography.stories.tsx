import type { Meta, StoryObj } from '@storybook/react-vite';
import { font, fontSize, fontWeight, lineHeight, letterSpacing } from '../../tokens/tokens';

// ---------------------------------------------------------------------------
// Specimen component
// ---------------------------------------------------------------------------

interface SpecimenRowProps {
  label: string;
  sample: string;
  style: React.CSSProperties;
  meta?: string;
}

function SpecimenRow({ label, sample, style, meta }: SpecimenRowProps) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '140px 1fr',
        gap: '1.5rem',
        alignItems: 'baseline',
        paddingBlock: '1.25rem',
        borderBottom: '1px solid hsl(0,0%,93%)',
      }}
    >
      <div>
        <div
          style={{
            fontFamily: '"Almarai", sans-serif',
            fontSize: '0.75rem',
            fontWeight: 700,
            color: 'hsl(0,2%,13%)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          {label}
        </div>
        {meta && (
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: '0.7rem',
              color: 'hsl(223,62%,39%)',
              marginTop: '0.2rem',
            }}
          >
            {meta}
          </div>
        )}
      </div>
      <div style={style}>{sample}</div>
    </div>
  );
}

function TypographySystem() {
  return (
    <div style={{ maxWidth: '860px' }}>
      <h1
        style={{
          fontFamily: font.heading,
          fontSize: fontSize.display,
          letterSpacing: letterSpacing.heading,
          lineHeight: lineHeight.heading,
          marginBottom: '0.5rem',
        }}
      >
        Typography
      </h1>
      <p
        style={{
          fontFamily: font.body,
          fontSize: fontSize.md,
          lineHeight: lineHeight.body,
          color: 'hsl(0,2%,13%)',
          opacity: 0.6,
          marginBottom: '3rem',
          maxWidth: '520px',
        }}
      >
        Two typefaces — Instrument Serif for display &amp; headings, Almarai for all UI
        text. Weights are intentionally minimal: 400 regular and 700 bold only.
      </p>

      {/* ---- Heading scale ---- */}
      <h2
        style={{
          fontFamily: font.heading,
          fontSize: fontSize.h3,
          letterSpacing: letterSpacing.heading,
          marginBottom: '1.5rem',
          borderBottom: '1px solid hsl(0,0%,87%)',
          paddingBottom: '0.75rem',
        }}
      >
        Instrument Serif — Heading scale
      </h2>
      <div style={{ marginBottom: '3rem' }}>
        <SpecimenRow
          label="Display / h1"
          sample="Hi, I'm Matt."
          meta={`${fontSize.display} / lh ${lineHeight.heading}`}
          style={{
            fontFamily: font.heading,
            fontSize: 'clamp(2.4rem, 5vw, 6rem)',
            fontWeight: fontWeight.regular,
            letterSpacing: letterSpacing.heading,
            lineHeight: lineHeight.heading,
          }}
        />
        <SpecimenRow
          label="h2"
          sample="Select Projects"
          meta={`${fontSize.h2} / lh ${lineHeight.heading}`}
          style={{
            fontFamily: font.heading,
            fontSize: 'clamp(2rem, 4vw, 5rem)',
            fontWeight: fontWeight.regular,
            letterSpacing: letterSpacing.heading,
            lineHeight: lineHeight.heading,
          }}
        />
        <SpecimenRow
          label="h3"
          sample="Work Experience"
          meta={`${fontSize.h3} / lh ${lineHeight.heading}`}
          style={{
            fontFamily: font.heading,
            fontSize: fontSize.h3,
            fontWeight: fontWeight.regular,
            letterSpacing: letterSpacing.heading,
            lineHeight: lineHeight.heading,
          }}
        />
        <SpecimenRow
          label="h4"
          sample="Speaking & Writing"
          meta={`${fontSize.h4} / lh ${lineHeight.heading}`}
          style={{
            fontFamily: font.heading,
            fontSize: fontSize.h4,
            fontWeight: fontWeight.regular,
            letterSpacing: letterSpacing.heading,
            lineHeight: lineHeight.heading,
          }}
        />
      </div>

      {/* ---- Body scale ---- */}
      <h2
        style={{
          fontFamily: font.heading,
          fontSize: fontSize.h3,
          letterSpacing: letterSpacing.heading,
          marginBottom: '1.5rem',
          borderBottom: '1px solid hsl(0,0%,87%)',
          paddingBottom: '0.75rem',
        }}
      >
        Almarai — Body &amp; UI scale
      </h2>
      <div style={{ marginBottom: '3rem' }}>
        <SpecimenRow
          label="Body large"
          sample="I'm a New York-based Product Designer + Design Technologist."
          meta={`${fontSize.lg} / lh ${lineHeight.body}`}
          style={{
            fontFamily: font.body,
            fontSize: fontSize.lg,
            fontWeight: fontWeight.regular,
            lineHeight: lineHeight.body,
          }}
        />
        <SpecimenRow
          label="Body medium"
          sample="My best work comes from empowering others to do their best work."
          meta={`${fontSize.md} / lh ${lineHeight.body}`}
          style={{
            fontFamily: font.body,
            fontSize: fontSize.md,
            fontWeight: fontWeight.regular,
            lineHeight: lineHeight.body,
          }}
        />
        <SpecimenRow
          label="Body bold"
          sample="Design Systems Lead @ Rakuten (2025– )"
          meta={`${fontSize.md} / fw ${fontWeight.bold}`}
          style={{
            fontFamily: font.body,
            fontSize: fontSize.md,
            fontWeight: fontWeight.bold,
            lineHeight: lineHeight.body,
          }}
        />
        <SpecimenRow
          label="Small / meta"
          sample="↘︎ Ep. 95: Empathy-First Approach to Evolving Design Systems"
          meta={`${fontSize.sm} / lh ${lineHeight.meta}`}
          style={{
            fontFamily: font.body,
            fontSize: fontSize.sm,
            fontWeight: fontWeight.regular,
            lineHeight: lineHeight.meta,
            color: 'hsl(0,2%,13%)',
            opacity: 0.6,
          }}
        />
        <SpecimenRow
          label="Button label"
          sample="Let's Chat"
          meta={`${fontSize.md} / lh ${lineHeight.button}`}
          style={{
            fontFamily: font.body,
            fontSize: fontSize.md,
            fontWeight: fontWeight.regular,
            lineHeight: lineHeight.button,
          }}
        />
      </div>

      {/* ---- Token table ---- */}
      <h2
        style={{
          fontFamily: font.heading,
          fontSize: fontSize.h3,
          letterSpacing: letterSpacing.heading,
          marginBottom: '1.5rem',
          borderBottom: '1px solid hsl(0,0%,87%)',
          paddingBottom: '0.75rem',
        }}
      >
        Token reference
      </h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: font.body, fontSize: '0.875rem' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid hsl(0,0%,87%)' }}>
            {['CSS variable', 'Value', 'Notes'].map((h) => (
              <th key={h} style={{ textAlign: 'left', padding: '0.5rem 0.75rem', fontWeight: 700 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ['--mw-font-heading', '"Instrument Serif", Georgia, serif', 'Display + h1–h4'],
            ['--mw-font-body', '"Almarai", Arial, sans-serif', 'Body, labels, buttons, meta'],
            ['--mw-font-size-display', fontSize.display, 'h1'],
            ['--mw-font-size-h2', fontSize.h2, 'h2 — fluid: 59 / 65 / 85 / 102px at 390 / 1024 / 1440 / 1920'],
            ['--mw-font-size-h3', fontSize.h3, 'h3 — fluid: 40 / 43 / 54 / 64px'],
            ['--mw-font-size-h4', fontSize.h4, 'h4 — fluid: 31 / 33 / 40 / 46px'],
            ['--mw-font-size-eyebrow', fontSize.eyebrow, 'Eyebrow (.mw-eyebrow, italic body font) — fluid: 20 / 21 / 23 / 25px'],
            ['--mw-font-size-logo', fontSize.logo, 'Site logo'],
            ['--mw-font-size-lg', fontSize.lg, 'Large body copy'],
            ['--mw-font-size-md', fontSize.md, 'Default body / button'],
            ['--mw-font-size-sm', fontSize.sm, 'Small text, captions, accordion panels (.mw-small) — fluid: 14.9 / 14.4 / 14.3 / 13.7px'],
            ['--mw-letter-spacing-heading', letterSpacing.heading, 'All headings'],
            ['--mw-line-height-heading', lineHeight.heading, 'Display (h1)'],
            ['--mw-line-height-h2', lineHeight.h2, 'h2'],
            ['--mw-line-height-h3', lineHeight.h3, 'h3'],
            ['--mw-line-height-h4', lineHeight.h4, 'h4'],
            ['--mw-line-height-button', lineHeight.button, 'Button label (font metrics)'],
            ['--mw-line-height-body', lineHeight.body, 'Body text'],
            ['--mw-line-height-meta', lineHeight.meta, 'Meta / small text'],
          ].map(([cssVar, val, note]) => (
            <tr key={cssVar} style={{ borderBottom: '1px solid hsl(0,0%,93%)' }}>
              <td style={{ padding: '0.5rem 0.75rem', fontFamily: 'monospace', fontSize: '0.8rem', color: 'hsl(223,62%,39%)' }}>{cssVar}</td>
              <td style={{ padding: '0.5rem 0.75rem', fontFamily: 'monospace', fontSize: '0.8rem' }}>{val}</td>
              <td style={{ padding: '0.5rem 0.75rem', opacity: 0.6 }}>{note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Story
// ---------------------------------------------------------------------------

const meta: Meta = {
  title: 'Foundations/Typography',
  parameters: {
    layout: 'padded',
  },
};

export default meta;

export const System: StoryObj = {
  render: () => <TypographySystem />,
  name: 'Type system',
};
