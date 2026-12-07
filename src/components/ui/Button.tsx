import React from 'react';
import { cx } from './cx';

export type ButtonVariant = 'primary' | 'accent' | 'dark' | 'outline' | 'ghost';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary font-semibold text-white hover:bg-ink',
  accent: 'bg-accent font-bold text-ink hover:bg-primary-soft',
  dark: 'bg-ink font-semibold text-accent hover:bg-primary hover:text-white',
  outline: 'border border-primary-soft bg-white font-semibold text-ink hover:bg-canvas',
  ghost: 'bg-white font-bold text-primary ring-1 ring-primary-soft/50 hover:bg-canvas',
};

const sizes: Record<ButtonSize, string> = {
  xs: 'gap-1 rounded-xl px-3 py-1.5 text-[11px]',
  sm: 'gap-1.5 rounded-xl px-3.5 py-2 text-xs',
  md: 'gap-1.5 rounded-xl px-4 py-2.5 text-xs',
  lg: 'gap-2 rounded-2xl px-6 py-3.5 text-sm',
};

export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'sm') {
  return cx(
    'inline-flex items-center justify-center transition disabled:cursor-not-allowed',
    variants[variant],
    sizes[size]
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  /** Icon rendered after the label. */
  trailingIcon?: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'sm',
  icon,
  trailingIcon,
  className,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={cx(buttonClass(variant, size), className)} {...rest}>
      {icon}
      {children}
      {trailingIcon}
    </button>
  );
}

/** Small inline text action, e.g. "View all →". */
export function TextButton({
  className,
  type = 'button',
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cx('text-xs font-semibold text-primary hover:underline', className)}
      {...rest}
    />
  );
}
