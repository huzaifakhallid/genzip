import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import { press, spring } from '../../lib/motion';
import { cx } from './cx';

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-white hover:bg-ink/88',
  secondary: 'border border-line-strong bg-surface text-ink hover:border-faint hover:bg-paper',
  accent: 'bg-accent text-ink hover:bg-accent/85',
  ghost: 'text-ink hover:bg-subtle',
  danger: 'text-negative hover:bg-negative-soft',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-8 gap-1.5 rounded-lg px-3 text-[13px]',
  md: 'h-10 gap-2 rounded-lg px-4 text-sm',
  lg: 'h-12 gap-2 rounded-xl px-5 text-[15px]',
};

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  block?: boolean;
  children?: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  trailingIcon,
  block,
  className,
  type = 'button',
  disabled,
  children,
  ...rest
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileTap={disabled ? undefined : press}
      transition={spring.snappy}
      className={cx(
        'inline-flex shrink-0 select-none items-center justify-center font-medium whitespace-nowrap transition-colors duration-150 disabled:pointer-events-none disabled:opacity-40',
        variants[variant],
        sizes[size],
        block && 'w-full',
        className
      )}
      {...rest}
    >
      {icon}
      {children}
      {trailingIcon}
    </motion.button>
  );
}

interface IconButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  label: string;
  badge?: number;
  children: React.ReactNode;
}

/** Square icon-only button. `label` is read by screen readers. */
export function IconButton({ label, badge, className, type = 'button', children, ...rest }: IconButtonProps) {
  return (
    <motion.button
      type={type}
      aria-label={label}
      title={label}
      whileTap={press}
      transition={spring.snappy}
      className={cx(
        'relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink transition-colors duration-150 hover:bg-subtle',
        className
      )}
      {...rest}
    >
      {children}
      {badge ? (
        <motion.span
          key={badge}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={spring.snappy}
          className="tabular absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-ink"
        >
          {badge}
        </motion.span>
      ) : null}
    </motion.button>
  );
}

/** Inline text action, e.g. "See all". */
export function LinkButton({
  className,
  type = 'button',
  inverse = false,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  /** For use on a navy surface: lemon text. */
  inverse?: boolean;
}) {
  return (
    <button
      type={type}
      className={cx(
        'inline-flex items-center gap-1 text-[13px] font-medium underline underline-offset-4 transition-colors duration-150',
        inverse
          ? 'text-accent decoration-accent/40 hover:decoration-accent'
          : 'text-ink decoration-line-strong hover:decoration-ink',
        className
      )}
      {...rest}
    />
  );
}
