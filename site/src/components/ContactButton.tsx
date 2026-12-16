import { Button } from '@ds/components/Button';

/**
 * The home page "Let's Chat." call to action: the design system's primary
 * Button rendered as a mailto link. (Astro templates can't pass JSX through
 * the Button's `render` prop, so this thin wrapper does it.)
 */
export function ContactButton({ href, children }: { href: string; children: React.ReactNode }) {
  return <Button render={<a href={href} />}>{children}</Button>;
}
