import React from 'react';
import { cx } from './cx';

export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

const paddings: Record<CardPadding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

/** Classes for the standard white card; use on elements Card can't render (e.g. <form>). */
export function cardClass({
  padding = 'md',
  interactive = false,
}: { padding?: CardPadding; interactive?: boolean } = {}) {
  return cx(
    'rounded-2xl border border-primary-soft/40 bg-white shadow-sm',
    paddings[padding],
    interactive && 'text-left transition hover:border-primary'
  );
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: CardPadding;
}

export function Card({ padding = 'md', className, ...rest }: CardProps) {
  return <div className={cx(cardClass({ padding }), className)} {...rest} />;
}

interface CardButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  padding?: CardPadding;
}

/** A whole card that is clickable. */
export function CardButton({ padding = 'md', className, type = 'button', ...rest }: CardButtonProps) {
  return (
    <button
      type={type}
      className={cx(cardClass({ padding, interactive: true }), className)}
      {...rest}
    />
  );
}

export function CardTitle({ className, ...rest }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cx('font-display text-base font-bold text-ink', className)} {...rest} />;
}

interface CardHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  /** Right-aligned action, e.g. a TextButton or Badge. */
  action?: React.ReactNode;
  className?: string;
}

/** Card title row: optional icon, title, description, and a right-aligned action. */
export function CardHeader({ title, description, icon, action, className }: CardHeaderProps) {
  return (
    <div className={cx('flex flex-wrap items-center justify-between gap-2', className)}>
      <div className={cx(Boolean(icon) && 'flex items-center gap-2')}>
        {icon}
        <div>
          <CardTitle>{title}</CardTitle>
          {description && <p className="text-xs text-ink/65">{description}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

interface StatCardProps {
  label: React.ReactNode;
  value: React.ReactNode;
  sub?: React.ReactNode;
  icon?: React.ReactNode;
  valueClassName?: string;
  subClassName?: string;
  onClick?: () => void;
}

/** White metric card: label, big value, optional sub-line. Clickable when onClick is given. */
export function StatCard({ label, value, sub, icon, valueClassName, subClassName, onClick }: StatCardProps) {
  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink/65">{label}</span>
        {icon}
      </div>
      <div className={cx('mt-1 font-display text-2xl font-extrabold', valueClassName ?? 'text-ink')}>
        {value}
      </div>
      {sub && (
        <div className={cx('mt-1 text-[11px] font-semibold', subClassName ?? 'text-primary')}>{sub}</div>
      )}
    </>
  );
  return onClick ? (
    <CardButton padding="sm" onClick={onClick}>
      {body}
    </CardButton>
  ) : (
    <Card padding="sm">{body}</Card>
  );
}
