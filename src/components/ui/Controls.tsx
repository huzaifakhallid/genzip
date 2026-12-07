import React, { useId } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Search, X } from 'lucide-react';
import { press, spring } from '../../lib/motion';
import { cx } from './cx';

/* ----------------------------- Segmented control ---------------------------- */

export interface SegmentOption<T extends string> {
  value: T;
  label: React.ReactNode;
  count?: number;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  /** Stretch to the container width (good on mobile). */
  block?: boolean;
  /** dark: for use on a navy surface. */
  tone?: 'light' | 'dark';
  className?: string;
}

/** Switch between sub-views. The selection slides between options. */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
  block,
  tone = 'light',
  className,
}: SegmentedControlProps<T>) {
  const dark = tone === 'dark';
  const id = useId();
  return (
    <div
      role="tablist"
      aria-label={label}
      className={cx('inline-flex rounded-lg p-1', dark ? 'bg-white/[0.07]' : 'bg-subtle', block && 'flex w-full', className)}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cx(
              'relative h-8 rounded-md px-3 text-[13px] font-medium whitespace-nowrap transition-colors duration-150',
              block && 'flex-1',
              dark
                ? active
                  ? 'text-white'
                  : 'text-on-navy hover:text-white'
                : active
                  ? 'text-ink'
                  : 'text-muted hover:text-ink'
            )}
          >
            {active && (
              <motion.span
                layoutId={`segment-${id}`}
                transition={spring.snappy}
                className={cx('absolute inset-0 rounded-md', dark ? 'bg-navy-raised' : 'bg-surface shadow-raise')}
              />
            )}
            <span className="relative inline-flex items-center gap-1.5">
              {opt.label}
              {opt.count !== undefined && <span className="tabular text-faint">{opt.count}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ----------------------------------- Chips ---------------------------------- */

interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected: boolean;
}

/** Toggleable filter pill. */
export function Chip({ selected, className, type = 'button', children, ...rest }: ChipProps) {
  return (
    <motion.button
      type={type}
      aria-pressed={selected}
      whileTap={press}
      transition={spring.snappy}
      className={cx(
        'h-8 shrink-0 rounded-full border px-3 text-[13px] font-medium whitespace-nowrap transition-colors duration-150',
        selected
          ? 'border-ink bg-ink text-white'
          : 'border-line bg-surface text-ink hover:border-line-strong',
        className
      )}
      {...(rest as React.ComponentProps<typeof motion.button>)}
    >
      {children}
    </motion.button>
  );
}

interface ChipGroupProps<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
}

/** Single-select row of chips; scrolls sideways on small screens. */
export function ChipGroup<T extends string>({ options, value, onChange, label, className }: ChipGroupProps<T>) {
  return (
    <div role="group" aria-label={label} className={cx('no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 py-0.5 sm:flex-wrap sm:overflow-visible', className)}>
      {options.map((opt) => (
        <Chip key={opt} selected={opt === value} onClick={() => onChange(opt)}>
          {opt}
        </Chip>
      ))}
    </div>
  );
}

/* ----------------------------------- Forms ---------------------------------- */

const controlBase =
  'w-full rounded-lg border border-line-strong bg-surface text-sm text-ink placeholder:text-faint transition-[border-color,box-shadow] duration-150 hover:border-faint focus:border-ink focus:outline-none focus:ring-4 focus:ring-ink/6';

interface FieldProps {
  label: React.ReactNode;
  /** Current value, shown at the right of the label (e.g. for sliders). */
  value?: React.ReactNode;
  /** Help text under the control. */
  hint?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

export function Field({ label, value, hint, className, children }: FieldProps) {
  return (
    <label className={cx('block', className)}>
      <span className="mb-1.5 flex items-baseline justify-between gap-2 text-[13px] font-medium text-ink">
        <span>{label}</span>
        {value !== undefined && <span className="tabular">{value}</span>}
      </span>
      {children}
      {hint && <span className="mt-1.5 block text-[12px] leading-snug text-muted">{hint}</span>}
    </label>
  );
}

export function Input({ className, ...rest }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cx(controlBase, 'h-10 px-3', className)} {...rest} />;
}

export function Textarea({ className, ...rest }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cx(controlBase, 'min-h-20 px-3 py-2 leading-relaxed', className)} {...rest} />;
}

export function Select({ className, children, ...rest }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <span className={cx('relative block', className)}>
      <select className={cx(controlBase, 'h-10 appearance-none pl-3 pr-9')} {...rest}>
        {children}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
    </span>
  );
}

interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  value: string;
  onChange: (value: string) => void;
}

export function SearchInput({ value, onChange, className, ...rest }: SearchInputProps) {
  return (
    <div className={cx('relative', className)}>
      <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cx(controlBase, 'h-10 pl-9 pr-9 [&::-webkit-search-cancel-button]:hidden')}
        {...rest}
      />
      {value && (
        <motion.button
          type="button"
          aria-label="Clear search"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={spring.snappy}
          onClick={() => onChange('')}
          className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-muted hover:bg-subtle hover:text-ink"
        >
          <X className="h-3.5 w-3.5" />
        </motion.button>
      )}
    </div>
  );
}

interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange' | 'value'> {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

/** Range input; the track fills up to the thumb. */
export function Slider({ value, min, max, onChange, className, style, ...rest }: SliderProps) {
  const fill = max > min ? ((value - min) / (max - min)) * 100 : 0;
  return (
    <input
      type="range"
      value={value}
      min={min}
      max={max}
      onChange={(e) => onChange(Number(e.target.value))}
      className={cx('w-full accent-ink', className)}
      style={{ ...style, ['--fill' as string]: `${fill}%` }}
      {...rest}
    />
  );
}

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: React.ReactNode;
  description?: React.ReactNode;
}

/** On/off toggle; the knob springs across. */
export function Switch({ checked, onChange, label, description }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 text-left"
    >
      <span>
        <span className="block text-sm font-medium text-ink">{label}</span>
        {description && <span className="mt-0.5 block text-[13px] text-muted">{description}</span>}
      </span>
      <span
        className={cx(
          'relative inline-flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200',
          checked ? 'bg-ink' : 'bg-line-strong'
        )}
      >
        <motion.span
          animate={{ x: checked ? 16 : 0 }}
          transition={spring.snappy}
          className="h-5 w-5 rounded-full bg-surface shadow-raise"
        />
      </span>
    </button>
  );
}
