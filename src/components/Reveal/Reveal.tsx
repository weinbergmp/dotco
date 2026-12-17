import * as React from 'react';
import { enableReveal, observeReveal } from './observe';

/**
 * - `rise`  — fade in while moving up a short distance (text, lists)
 * - `lines` — words slide up out of a mask, line by line (headings; expects plain text children)
 * - `mask`  — wipe down while settling from slightly zoomed (images)
 * - `none`  — no animation
 */
export type RevealAnimation = 'rise' | 'lines' | 'mask' | 'none';

export interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  /** Which animation to play when the element scrolls into view */
  animation?: RevealAnimation;
  /** Extra delay in milliseconds, added to any automatic stagger */
  delay?: number;
  /** Element to render (default `div`), e.g. `as="h3"` */
  as?: React.ElementType;
}

/**
 * Plays a one-time animation the first time it scrolls into view.
 *
 * It renders `data-reveal="<animation>"`; the CSS (styles/reveal.css) and the
 * shared observer (./observe) do the rest. For content that isn't React (e.g.
 * Astro/MDX pages), put the same attribute on any element and call
 * `initReveal()` once, see the site.
 */
export function Reveal({
  animation = 'rise',
  delay,
  as: Tag = 'div',
  style,
  children,
  ...rest
}: RevealProps) {
  const ref = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    if (animation === 'none' || !ref.current) return;
    enableReveal();
    return observeReveal(ref.current);
  }, [animation]);

  const mergedStyle =
    delay !== undefined
      ? ({ ...style, ['--mw-reveal-delay' as string]: `${delay}ms` } as React.CSSProperties)
      : style;

  return (
    <Tag
      ref={ref}
      data-reveal={animation === 'none' ? undefined : animation}
      style={mergedStyle}
      {...rest}
    >
      {children}
    </Tag>
  );
}

Reveal.displayName = 'Reveal';
