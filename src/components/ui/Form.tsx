import React from 'react';
import { Search } from 'lucide-react';
import { cx } from './cx';

type FieldVariant = 'default' | 'filter';

const controlClass: Record<FieldVariant, string> = {
  default: 'mt-1 w-full rounded-xl border border-primary-soft/60 bg-white px-3 py-2 text-sm text-ink',
  filter:
    'mt-1 w-full rounded-xl border border-primary-soft/50 bg-canvas px-3 py-2 text-xs font-medium text-ink',
};

interface FieldProps {
  label: React.ReactNode;
  /** 'filter' renders a muted label, to match filter controls. */
  variant?: FieldVariant;
  className?: string;
  children: React.ReactNode;
}

/** A labelled form control. Wrap an Input, Select, Textarea or range input. */
export function Field({ label, variant = 'default', className, children }: FieldProps) {
  return (
    <label className={cx('block text-xs', className)}>
      <span className={cx('font-semibold', variant === 'filter' ? 'text-ink/75' : 'text-ink')}>
        {label}
      </span>
      {children}
    </label>
  );
}

type WithVariant<T> = T & { variant?: FieldVariant };

export function Input({ variant = 'default', className, ...rest }: WithVariant<React.InputHTMLAttributes<HTMLInputElement>>) {
  return <input className={cx(controlClass[variant], className)} {...rest} />;
}

export function Select({ variant = 'default', className, ...rest }: WithVariant<React.SelectHTMLAttributes<HTMLSelectElement>>) {
  return <select className={cx(controlClass[variant], className)} {...rest} />;
}

export function Textarea({ variant = 'default', className, ...rest }: WithVariant<React.TextareaHTMLAttributes<HTMLTextAreaElement>>) {
  return <textarea className={cx(controlClass[variant], className)} {...rest} />;
}

interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: string;
  onChange: (value: string) => void;
}

/** Search box with a leading magnifier icon. */
export function SearchInput({ value, onChange, className, ...rest }: SearchInputProps) {
  return (
    <div className={cx('relative', className)}>
      <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-primary-soft/50 bg-canvas py-2.5 pl-10 pr-4 text-sm text-ink focus:border-primary focus:bg-white focus:outline-none"
        {...rest}
      />
    </div>
  );
}

/** Range slider in the brand colour. */
export function RangeInput({ className, ...rest }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input type="range" className={cx('w-full accent-primary', className)} {...rest} />;
}
