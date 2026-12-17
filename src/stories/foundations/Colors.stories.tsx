import type { Meta, StoryObj } from '@storybook/react-vite';
import { color } from '../../tokens/tokens';

// ---------------------------------------------------------------------------
// Swatch component (local to this story)
// ---------------------------------------------------------------------------

interface SwatchProps {
  name: string;
  value: string;
  hex?: string;
}

function Swatch({ name, value, hex }: SwatchProps) {
  const isDark = name === 'black' || name === 'accent';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: '140px' }}>
      <div
        style={{
          width: '100%',
          height: '96px',
          borderRadius: '6px',
          background: value,
          border: name === 'white' ? '1px solid hsl(0,0%,87%)' : 'none',
          display: 'flex',
          alignItems: 'flex-end',
          padding: '8px',
        }}
      >
        <span
          style={{
            fontFamily: '"Almarai", sans-serif',
            fontSize: '0.75rem',
            color: isDark ? 'hsl(0,0%,100%)' : 'hsl(0,2%,13%)',
            opacity: 0.7,
          }}
        >
          {value}
        </span>
      </div>
      <div>
        <div
          style={{
            fontFamily: '"Almarai", sans-serif',
            fontSize: '0.875rem',
            fontWeight: 700,
            color: 'hsl(0,2%,13%)',
          }}
        >
          {name}
        </div>
        {hex && (
          <div
            style={{
              fontFamily: '"Almarai", sans-serif',
              fontSize: '0.75rem',
              color: 'hsl(0,2%,13%)',
              opacity: 0.5,
            }}
          >
            {hex}
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Palette component
// ---------------------------------------------------------------------------

function ColorPalette() {
  const swatches: SwatchProps[] = [
    { name: 'white',      value: color.white,           hex: '#FFFFFF' },
    { name: 'grayLight',  value: color.grayLight,       hex: '#DEDEDE' },
    { name: 'gray',       value: color.gray,            hex: '#BFBFBF' },
    { name: 'accent',     value: color.accent,          hex: '#243E8E' },
    { name: 'black',      value: color.black,           hex: '#212020' },
  ];

  return (
    <div>
      <h1
        style={{
          fontFamily: '"Instrument Serif", Georgia, serif',
          fontSize: '3.2rem',
          letterSpacing: '-0.02em',
          lineHeight: '1.2',
          marginBottom: '0.5rem',
        }}
      >
        Colors
      </h1>
      <p
        style={{
          fontFamily: '"Almarai", sans-serif',
          fontSize: '1rem',
          lineHeight: '1.4',
          color: 'hsl(0,2%,13%)',
          opacity: 0.6,
          marginBottom: '2rem',
          maxWidth: '520px',
        }}
      >
        All colors are sourced directly from mattweinberg.co. The palette is minimal by
        design — a near-black primary, a deep indigo accent for interactive elements, and
        a neutral gray scale.
      </p>

      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
        {swatches.map((s) => (
          <Swatch key={s.name} {...s} />
        ))}
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid hsl(0,0%,87%)', margin: '2rem 0' }} />

      <h2
        style={{
          fontFamily: '"Instrument Serif", serif',
          fontSize: '2.4rem',
          letterSpacing: '-0.02em',
          marginBottom: '1rem',
        }}
      >
        Usage
      </h2>
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontFamily: '"Almarai", sans-serif',
          fontSize: '0.9rem',
        }}
      >
        <thead>
          <tr style={{ borderBottom: '1px solid hsl(0,0%,87%)' }}>
            {['Token', 'CSS variable', 'Used for'].map((h) => (
              <th
                key={h}
                style={{
                  textAlign: 'left',
                  padding: '0.5rem 0.75rem',
                  fontWeight: 700,
                  color: 'hsl(0,2%,13%)',
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ['color.white', '--mw-color-white', 'Page background, modal backgrounds'],
            ['color.grayLight', '--mw-color-gray-light', 'Section fills, accordion bg, card bg'],
            ['color.gray', '--mw-color-gray', 'Borders, dividers, placeholder text, disabled'],
            ['color.accent', '--mw-color-accent', 'Links, focus rings, heading link color'],
            ['color.black', '--mw-color-black', 'Primary text, heading text, primary button bg'],
            ['surface.page', '--mw-surface-page', 'Default page background (white)'],
            ['surface.muted', '--mw-surface-muted', 'Muted page background — the home page (gray-light)'],
            ['surface.gray', '--mw-surface-gray', 'Mid-gray case-study bands; use .mw-section[data-theme="gray"]'],
            ['surface.accent', '--mw-surface-accent', 'Blue case-study bands; use .mw-section[data-theme="accent"]'],
            ['surface.inverse', '--mw-surface-inverse', 'Dark bands + footer (black); use .mw-surface-inverse'],
            ['text.onInverse', '--mw-text-on-inverse', 'Text on inverse surfaces (white)'],
            ['text.mutedOnInverse', '--mw-text-muted-on-inverse', 'Secondary text on inverse surfaces (gray)'],
            ['divider.color', '--mw-divider-color', 'Hairlines: near-black at 20% opacity'],
          ].map(([token, cssVar, usage]) => (
            <tr key={token} style={{ borderBottom: '1px solid hsl(0,0%,93%)' }}>
              {[token, cssVar, usage].map((cell, i) => (
                <td
                  key={i}
                  style={{
                    padding: '0.6rem 0.75rem',
                    color: i === 0 ? 'hsl(223,62%,39%)' : 'hsl(0,2%,13%)',
                    fontFamily: i < 2 ? 'monospace' : '"Almarai", sans-serif',
                    fontSize: i < 2 ? '0.8rem' : '0.9rem',
                  }}
                >
                  {cell}
                </td>
              ))}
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
  title: 'Foundations/Colors',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'The M/W color palette — reverse-engineered from mattweinberg.co.',
      },
    },
  },
};

export default meta;

export const Palette: StoryObj = {
  render: () => <ColorPalette />,
  name: 'Palette',
};
