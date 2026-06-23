/**
 * M/W Design System — Design Tokens
 *
 * Sourced from mattweinberg.co (Squarespace site).
 * All values mirror what lives in the site's CSS custom properties and tweakJSON.
 */

// ---------------------------------------------------------------------------
// Color palette
// ---------------------------------------------------------------------------

export const color = {
  /** Pure white — site background */
  white: 'hsl(0, 0%, 100%)',

  /**
   * Light gray — used for section backgrounds, card fills, accordion backgrounds.
   * Squarespace: --lightAccent-hsl (0, 0%, 87.06%)
   */
  grayLight: 'hsl(0, 0%, 87%)',

  /**
   * Medium gray — borders, dividers, disabled states.
   * Squarespace: --accent-hsl (0, 0%, 74.9%)
   */
  gray: 'hsl(0, 0%, 75%)',

  /**
   * Near-black — primary text color.
   * Squarespace: --black-hsl (0, 1.54%, 12.75%)
   */
  black: 'hsl(0, 2%, 13%)',

  /**
   * Deep indigo-blue — links, focus rings, primary CTA, dark accent.
   * Squarespace: --darkAccent-hsl (223.41, 62.44%, 38.63%)
   */
  accent: 'hsl(223, 62%, 39%)',

  /**
   * Inverse of accent — white text on accent backgrounds.
   * Used for button text when button background is `accent`.
   */
  accentForeground: 'hsl(0, 0%, 100%)',
} as const;

export type ColorToken = keyof typeof color;

// ---------------------------------------------------------------------------
// Typography
// ---------------------------------------------------------------------------

export const font = {
  /**
   * Display / heading typeface.
   * Squarespace: --heading-font-font-family
   */
  heading: '"Instrument Serif", Georgia, serif',

  /**
   * Body / UI typeface (all prose, labels, buttons, meta).
   * Squarespace: --body-font-font-family / --meta-font-font-family / --primary-button-font-font-family
   */
  body: '"Almarai", Arial, sans-serif',
} as const;

export const fontWeight = {
  regular: 400,
  bold: 700,
} as const;

/**
 * Font-size scale.
 *
 * Squarespace uses a fluid scaling system: at desktop the value `n` maps
 * roughly to `n rem` (clamped to viewport). The values below are the desktop
 * reference sizes extracted from the site's CSS size-value variables.
 */
export const fontSize = {
  /** h1 — hero display */
  display: '6rem',
  /** h2 */
  h2: '5rem',
  /** h3 */
  h3: '3.2rem',
  /** h4 */
  h4: '2.4rem',
  /** Large body copy (.sqsrte-large) */
  lg: '1.4rem',
  /** Standard body / meta */
  md: '1rem',
  /** Small caption / meta */
  sm: '0.9rem',
} as const;

export const lineHeight = {
  heading: '1.2em',
  body: '1.4em',
  meta: '1.5em',
  button: '1.2em',
} as const;

export const letterSpacing = {
  heading: '-0.02em',
  body: '0em',
} as const;

// ---------------------------------------------------------------------------
// Spacing
// ---------------------------------------------------------------------------

/**
 * Base-4 spacing scale (in px) — maps to the site's 3 vw page padding
 * and provides a systematic scale for component internals.
 */
export const space = {
  '0': '0px',
  '1': '4px',
  '2': '8px',
  '3': '12px',
  '4': '16px',
  '5': '20px',
  '6': '24px',
  '8': '32px',
  '10': '40px',
  '12': '48px',
  '16': '64px',
  '20': '80px',
  '24': '96px',
} as const;

/**
 * Page-level layout.
 * Squarespace tweakJSON: maxPageWidth, pagePadding.
 */
export const layout = {
  maxWidth: '1800px',
  pagePadding: '3vw',
  headerPaddingDesktop: '3vw',
  headerPaddingMobile: '6vw',
} as const;

// ---------------------------------------------------------------------------
// Border radius
// ---------------------------------------------------------------------------

export const radius = {
  /** Fully rounded — used for pill-shaped primary and secondary buttons */
  pill: '9999px',
  /** Subtle rounding for inputs, cards */
  md: '6px',
  /** Sharp / square — default form fields */
  none: '0px',
} as const;

// ---------------------------------------------------------------------------
// Border
// ---------------------------------------------------------------------------

export const border = {
  width: '1px',
  style: 'solid',
  color: color.gray,
  focusColor: color.accent,
} as const;

// ---------------------------------------------------------------------------
// Button variants
// ---------------------------------------------------------------------------

/**
 * Squarespace button configuration:
 *   Primary   → solid fill, pill shape
 *   Secondary → outline, pill shape
 *   Tertiary  → outline/underline style
 */
export const buttonVariant = {
  primary: {
    background: color.black,
    color: color.white,
    borderColor: color.black,
    borderRadius: radius.pill,
    hoverBackground: color.accent,
    hoverBorderColor: color.accent,
  },
  secondary: {
    background: 'transparent',
    color: color.black,
    borderColor: color.black,
    borderRadius: radius.pill,
    hoverBackground: color.black,
    hoverColor: color.white,
  },
  tertiary: {
    background: 'transparent',
    color: color.accent,
    borderColor: 'transparent',
    borderRadius: radius.none,
    borderBottom: `1px solid ${color.accent}`,
    hoverColor: color.black,
    hoverBorderBottomColor: color.black,
  },
} as const;

// ---------------------------------------------------------------------------
// Animation
// ---------------------------------------------------------------------------

export const animation = {
  duration: '0.4s',
  delay: '0s',
  easing: 'ease',
} as const;

// ---------------------------------------------------------------------------
// Breakpoints
// ---------------------------------------------------------------------------

export const breakpoint = {
  mobile: '575px',
  tablet: '767px',
  desktop: '768px',
} as const;

// ---------------------------------------------------------------------------
// Z-index
// ---------------------------------------------------------------------------

export const zIndex = {
  base: 0,
  dropdown: 100,
  header: 200,
  overlay: 300,
  modal: 400,
  tooltip: 500,
} as const;
