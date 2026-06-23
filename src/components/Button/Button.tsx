import * as React from 'react';
import { Button as BaseButton } from '@base-ui/react/button';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Render as a different element — pass a React element, e.g. `render={<a />}` */
  render?: React.ReactElement;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ variant = 'primary', size = 'md', className, render, ...props }, ref) {
    const classes = [
      styles.root,
      styles[variant],
      size !== 'md' ? styles[size] : undefined,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <BaseButton
        ref={ref}
        className={classes}
        render={render}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
