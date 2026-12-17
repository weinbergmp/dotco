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

/**
 * Semantic color roles — alias the palette above. Prefer these in components
 * and pages. CSS: `--mw-surface-*`, `--mw-text*`, `--mw-divider-color`.
 */
export const surface = {
  /** Default page background */
  page: color.white,
  /** Muted page / card background (the live home page) */
  muted: color.grayLight,
  /** Mid-gray case-study bands */
  gray: color.gray,
  /** Blue case-study bands */
  accent: color.accent,
  /** Dark bands and the footer */
  inverse: color.black,
} as const;

/**
 * Section themes (CSS: `.mw-section[data-theme="…"]`) — the background plus the
 * text / heading / link colors that read on it.
 */
export const sectionTheme = {
  page:             { bg: surface.page,    text: color.black, heading: color.black, link: color.black },
  muted:            { bg: surface.muted,   text: color.black, heading: color.black, link: color.black },
  gray:             { bg: surface.gray,    text: color.black, heading: color.black, link: color.black },
  accent:           { bg: surface.accent,  text: color.white, heading: color.gray,  link: color.gray },
  inverse:          { bg: surface.inverse, text: color.white, heading: color.gray,  link: color.gray },
  'inverse-strong': { bg: surface.inverse, text: color.white, heading: color.white, link: color.white },
  'inverse-soft':   { bg: surface.inverse, text: color.gray,  heading: color.gray,  link: color.gray },
} as const;

export type SectionTheme = keyof typeof sectionTheme;

export const text = {
  /** Default text */
  default: color.black,
  /** Text on `surface.inverse` */
  onInverse: color.white,
  /** Secondary text on `surface.inverse` (e.g. h3 in case studies) */
  mutedOnInverse: color.gray,
} as const;

/** Hairline dividers: near-black at 20% opacity */
export const divider = {
  color: 'hsl(0 2% 13% / 0.2)',
} as const;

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
 * h2/h3/h4, eyebrow and sm are FLUID: Squarespace computes them as
 * `calc(1rem + N·vw)` clamped to a min/max, measured at 390/1024/1440/1920px.
 * The same `clamp()` expressions are used here and in global.css, so the
 * rendered size matches the live site at every width. In Figma these are
 * represented as the Typography collection's four modes (see `fontSizeAt`).
 */
export const fontSize = {
  /** h1 — hero display (fixed; not used on the live site) */
  display: '6rem',
  /** h2 — 59.2 / 65.2 / 85.1 / 102.4px at 390 / 1024 / 1440 / 1920 */
  h2: 'clamp(3.7rem, 1rem + 4.8vw, 6.4rem)',
  /** h3 — 39.8 / 43.0 / 54.0 / 63.5px */
  h3: 'clamp(2.485rem, 1rem + 2.64vw, 3.97rem)',
  /** h4 — 31.1 / 33.2 / 40.2 / 46.2px */
  h4: 'clamp(1.945rem, 1rem + 1.68vw, 2.89rem)',
  /** Eyebrow (italic body-font label) — 20.3 / 20.9 / 22.9 / 24.6px */
  eyebrow: 'clamp(1.27rem, 1rem + 0.48vw, 1.54rem)',
  /** Large body copy (.sqsrte-large) */
  lg: '1.4rem',
  /** Standard body / meta */
  md: '1rem',
  /** Small text, captions, accordion panels — 14.9 / 14.4 / 14.3 / 13.7px (fitted) */
  sm: 'clamp(0.856rem, 0.956rem - 0.078vw, 0.9325rem)',
  /** Site logo ("M/W") */
  logo: '1.54rem',
} as const;

/**
 * Exact measured font sizes (px) at the four reference widths. These are the
 * source of truth for the Figma Typography modes (Mobile / Tablet / Desktop /
 * Wide), since Figma variables cannot hold `clamp()`.
 */
export const fontSizeAt = {
  390:  { h2: 59.2,    h3: 39.76,   h4: 31.12,   eyebrow: 20.32,   sm: 14.92 },
  1024: { h2: 65.152,  h3: 43.0336, h4: 33.2032, eyebrow: 20.9152, sm: 14.4 },
  1440: { h2: 85.12,   h3: 54.016,  h4: 40.192,  eyebrow: 22.912,  sm: 14.272 },
  1920: { h2: 102.4,   h3: 63.52,   h4: 46.24,   eyebrow: 24.64,   sm: 13.696 },
} as const;

export const lineHeight = {
  /** Display (h1) */
  heading: '1.2em',
  /** h2 / h3 / h4 use tighter, per-level ratios (measured; constant across widths) */
  h2: '1.008em',
  h3: '1.0944em',
  h4: '1.1328em',
  body: '1.4em',
  meta: '1.5em',
  /** `normal` — lets Almarai's own metrics set the height, as on the live site */
  button: 'normal',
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
  '32': '128px',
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
  /** Case-study body column — 669px @ 1440 (full width on mobile) */
  measureReading: '46.5vw',
  /** Case-study title / gallery-card column — 1004px @ 1440 (full width on mobile) */
  measureWide: '69.7vw',
  /** Side inset of the two-column home page */
  insetPage: '11vw',
  /** Case-study image widths (full column width on mobile) */
  measureImage: '47vw',
  measureImageWide: '70.5vw',
  measureImageFull: 'calc(100vw - 2 * 3vw)',
  measureImageGrid: '97vw',
  measureImageBleed: '100vw',
} as const;

// ---------------------------------------------------------------------------
// Links
// ---------------------------------------------------------------------------

/** Opt-in in-text link style (`.mw-link`): inherits color, underlined. */
export const link = {
  underlineOffset: '2px',
  hoverOpacity: 0.6,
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
// Component tokens
// ---------------------------------------------------------------------------

/**
 * Default (md) button padding. The 1px border is subtracted in CSS so the
 * outline and filled variants share one size (114.7 × 50px for "Let's Chat.").
 */
export const buttonSize = {
  paddingBlock: '1em',
  paddingInline: '1.3em',
} as const;

/** Accordion — measured on the live home page */
export const accordion = {
  paddingBlock: '15px',
  panelPaddingBottom: '30px',
  iconSize: '14px',
  iconStroke: '1px',
  dividerColor: divider.color,
} as const;

// ---------------------------------------------------------------------------
// Animation
// ---------------------------------------------------------------------------

export const animation = {
  duration: '0.4s',
  delay: '0s',
  easing: 'ease',
} as const;

/**
 * Scroll-reveal motion (see components/Reveal). Used by the `rise`, `lines`
 * and `mask` animations. CSS: `--mw-motion-reveal-*`.
 */
export const motion = {
  reveal: {
    duration: '0.7s',
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    /** `rise`: how far content travels */
    distance: '16px',
    /** Gap between siblings entering together, and between lines of a heading */
    stagger: '70ms',
    /** `mask`: images start this much larger and settle to 1 */
    maskScale: 1.06,
  },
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
