import * as React from 'react';
import { Button as BaseButton } from '@base-ui/react/button';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /**
   * Render as a different element — pass a React element, e.g.
   * `render={<a href="/contact" />}`. Link elements are rendered as plain
   * links (no `role="button"`), so they keep link semantics.
   */
  render?: React.ReactElement;
  /** Set to false when `render` is not a `<button>`. Defaults to `!render`. */
  nativeButton?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { variant = 'primary', size = 'md', className, render, nativeButton = !render, ...props },
    ref,
  ) {
    const classes = [
      styles.root,
      styles[variant],
      size !== 'md' ? styles[size] : undefined,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    // Base UI gives non-native buttons role="button"; an <a href> should stay a link.
    const isLink = React.isValidElement(render) && render.type === 'a';

    return (
      <BaseButton
        ref={ref}
        className={classes}
        render={render}
        nativeButton={nativeButton}
        {...(isLink ? { role: undefined, tabIndex: undefined } : {})}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
