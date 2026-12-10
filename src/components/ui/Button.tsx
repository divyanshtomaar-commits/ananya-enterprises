/**
 * Button — premium button component
 *
 * Variants:
 *  - 'primary': Gold filled — primary CTA
 *  - 'outline': Gold border, transparent fill — secondary CTA
 *  - 'ghost':   No border, text-only
 *
 * All variants respect prefers-reduced-motion.
 */
import { forwardRef } from 'react';
import type { ReactNode } from 'react';
import './Button.css';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  as?: 'button' | 'a';
  href?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      children,
      className = '',
      as: Tag = 'button',
      href,
      ...rest
    },
    ref
  ) => {
    const cls = ['btn', `btn--${variant}`, `btn--${size}`, className]
      .filter(Boolean)
      .join(' ');

    if (Tag === 'a') {
      return (
        <a href={href} className={cls} role="button">
          {children}
        </a>
      );
    }

    return (
      <button ref={ref} className={cls} {...rest}>
        <span className="btn__label">{children}</span>
        {variant === 'primary' && <span className="btn__shimmer" aria-hidden="true" />}
      </button>
    );
  }
);

Button.displayName = 'Button';
