import type { Meta, StoryObj } from '@storybook/react-vite';
import { space, layout, radius, animation, motion, zIndex } from '../../tokens/tokens';

function SpacingScale() {
  const steps = Object.entries(space) as [string, string][];

  return (
    <div style={{ maxWidth: '860px', fontFamily: '"Almarai", sans-serif' }}>
      <h1
        style={{
          fontFamily: '"Instrument Serif", Georgia, serif',
          fontSize: '3.2rem',
          letterSpacing: '-0.02em',
          lineHeight: '1.2',
          marginBottom: '0.5rem',
        }}
      >
        Spacing
      </h1>
      <p style={{ fontSize: '1rem', lineHeight: '1.4', opacity: 0.6, marginBottom: '3rem', maxWidth: '520px' }}>
        Base-4 scale in pixels. The page uses a fluid <code>3vw</code> gutter and a{' '}
        <code>1800px</code> max-width container.
      </p>

      {/* ---- Scale ---- */}
      <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: '2.4rem', letterSpacing: '-0.02em', marginBottom: '1.5rem' }}>
        Scale
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '3rem' }}>
        {steps.map(([key, val]) => (
          <div key={key} style={{ display: 'grid', gridTemplateColumns: '48px 80px 1fr', gap: '1rem', alignItems: 'center' }}>
            <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'hsl(223,62%,39%)' }}>
              space[{key}]
            </span>
            <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', opacity: 0.6 }}>{val}</span>
            <div style={{ height: '20px', display: 'flex', alignItems: 'center' }}>
              <div
                style={{
                  height: '12px',
                  width: val,
                  maxWidth: '100%',
                  background: 'hsl(223,62%,39%)',
                  borderRadius: '2px',
                  opacity: 0.8,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* ---- Layout ---- */}
      <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: '2.4rem', letterSpacing: '-0.02em', marginBottom: '1rem' }}>
        Layout
      </h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem', marginBottom: '3rem' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid hsl(0,0%,87%)' }}>
            {['Token', 'CSS variable', 'Value'].map((h) => (
              <th key={h} style={{ textAlign: 'left', padding: '0.5rem 0.75rem', fontWeight: 700 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ['layout.maxWidth', '--mw-max-width', layout.maxWidth],
            ['layout.pagePadding', '--mw-page-padding', layout.pagePadding],
            ['layout.headerPaddingDesktop', '--mw-header-padding', layout.headerPaddingDesktop],
            ['layout.headerPaddingMobile', '--mw-header-padding-mobile', layout.headerPaddingMobile],
            ['layout.measureReading', '--mw-measure-reading (.mw-measure-reading)', layout.measureReading],
            ['layout.measureWide', '--mw-measure-wide (.mw-measure-wide)', layout.measureWide],
            ['layout.insetPage', '--mw-inset-page', layout.insetPage],
          ].map(([token, cssVar, val]) => (
            <tr key={token} style={{ borderBottom: '1px solid hsl(0,0%,93%)' }}>
              <td style={{ padding: '0.5rem 0.75rem', fontFamily: 'monospace', fontSize: '0.8rem', color: 'hsl(223,62%,39%)' }}>{token}</td>
              <td style={{ padding: '0.5rem 0.75rem', fontFamily: 'monospace', fontSize: '0.8rem' }}>{cssVar}</td>
              <td style={{ padding: '0.5rem 0.75rem', fontFamily: 'monospace', fontSize: '0.8rem' }}>{val}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ---- Border radius ---- */}
      <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: '2.4rem', letterSpacing: '-0.02em', marginBottom: '1rem' }}>
        Border radius
      </h2>
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
        {(Object.entries(radius) as [string, string][]).map(([name, val]) => (
          <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
            <div
              style={{
                width: '80px',
                height: '80px',
                border: '2px solid hsl(0,2%,13%)',
                borderRadius: val,
                background: 'hsl(0,0%,87%)',
              }}
            />
            <span style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'hsl(223,62%,39%)' }}>
              radius.{name}
            </span>
            <span style={{ fontSize: '0.75rem', opacity: 0.5 }}>{val}</span>
          </div>
        ))}
      </div>

      {/* ---- Animation ---- */}
      <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: '2.4rem', letterSpacing: '-0.02em', marginBottom: '1rem' }}>
        Animation
      </h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem', marginBottom: '3rem' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid hsl(0,0%,87%)' }}>
            {['Token', 'CSS variable', 'Value'].map((h) => (
              <th key={h} style={{ textAlign: 'left', padding: '0.5rem 0.75rem', fontWeight: 700 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ['animation.duration', '--mw-duration', animation.duration],
            ['animation.easing', '--mw-easing', animation.easing],
            ['motion.reveal.duration', '--mw-motion-reveal-duration', motion.reveal.duration],
            ['motion.reveal.easing', '--mw-motion-reveal-easing', motion.reveal.easing],
            ['motion.reveal.distance', '--mw-motion-reveal-distance', motion.reveal.distance],
            ['motion.reveal.stagger', '--mw-motion-reveal-stagger', motion.reveal.stagger],
            ['motion.reveal.maskScale', '--mw-motion-reveal-mask-scale', String(motion.reveal.maskScale)],
          ].map(([token, cssVar, val]) => (
            <tr key={token} style={{ borderBottom: '1px solid hsl(0,0%,93%)' }}>
              <td style={{ padding: '0.5rem 0.75rem', fontFamily: 'monospace', fontSize: '0.8rem', color: 'hsl(223,62%,39%)' }}>{token}</td>
              <td style={{ padding: '0.5rem 0.75rem', fontFamily: 'monospace', fontSize: '0.8rem' }}>{cssVar}</td>
              <td style={{ padding: '0.5rem 0.75rem', fontFamily: 'monospace', fontSize: '0.8rem' }}>{val}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ---- Z-index ---- */}
      <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: '2.4rem', letterSpacing: '-0.02em', marginBottom: '1rem' }}>
        Z-index
      </h2>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {(Object.entries(zIndex) as [string, number][]).map(([name, val]) => (
          <div
            key={name}
            style={{
              padding: '0.75rem 1rem',
              border: '1px solid hsl(0,0%,87%)',
              borderRadius: '6px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: 'monospace', fontSize: '1rem', fontWeight: 700 }}>{val}</div>
            <div style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'hsl(223,62%,39%)' }}>
              zIndex.{name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const meta: Meta = {
  title: 'Foundations/Spacing & Layout',
  parameters: { layout: 'padded' },
};

export default meta;

export const Scale: StoryObj = {
  render: () => <SpacingScale />,
  name: 'Spacing scale',
};
