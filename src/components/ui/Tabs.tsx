import React from 'react';
import { cx } from './cx';

export interface TabItem<T extends string> {
  id: T;
  label: React.ReactNode;
  icon?: React.ComponentType<{ className?: string }>;
}

interface TabsProps<T extends string> {
  items: TabItem<T>[];
  value: T;
  onChange: (id: T) => void;
  /** 'dark' is for tabs placed on a hero. */
  tone?: 'light' | 'dark';
  className?: string;
}

const tabTones = {
  light: {
    active: 'bg-primary text-white shadow-sm',
    idle: 'bg-white text-ink ring-1 ring-primary-soft/40 hover:bg-canvas',
  },
  dark: {
    active: 'bg-accent text-ink shadow',
    idle: 'bg-white/10 text-white hover:bg-white/20',
  },
};

/** Row of pill tabs for switching between sub-views. */
export function Tabs<T extends string>({ items, value, onChange, tone = 'light', className }: TabsProps<T>) {
  return (
    <div className={cx('flex flex-wrap gap-2', className)} role="tablist">
      {items.map(({ id, label, icon: Icon }) => {
        const active = id === value;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(id)}
            className={cx(
              'inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition',
              active ? tabTones[tone].active : tabTones[tone].idle
            )}
          >
            {Icon && <Icon className="h-3.5 w-3.5" />}
            {label}
          </button>
        );
      })}
    </div>
  );
}

interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected: boolean;
}

/** Toggleable filter pill. */
export function Chip({ selected, className, type = 'button', ...rest }: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cx(
        'rounded-full px-3 py-1.5 text-xs font-semibold transition',
        selected ? 'bg-primary text-white' : 'bg-canvas text-ink hover:bg-primary-soft/35',
        className
      )}
      {...rest}
    />
  );
}

interface ChipGroupProps<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/** Single-select row of Chips. */
export function ChipGroup<T extends string>({ options, value, onChange, className }: ChipGroupProps<T>) {
  return (
    <div className={cx('flex flex-wrap gap-1.5', className)}>
      {options.map((opt) => (
        <Chip key={opt} selected={opt === value} onClick={() => onChange(opt)}>
          {opt}
        </Chip>
      ))}
    </div>
  );
}
