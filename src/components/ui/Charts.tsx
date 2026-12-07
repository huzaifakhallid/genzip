import React from 'react';
import { motion } from 'motion/react';
import { ease, spring } from '../../lib/motion';
import { cx } from './cx';

/*
 * Small, decorative-but-true charts. Each one draws in on mount and animates
 * between values. Colours come from Tailwind stroke/fill utilities so they
 * follow the theme tokens.
 */

/* --------------------------------- Sparkline -------------------------------- */

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  /** Line colour, e.g. stroke-accent. */
  lineClassName?: string;
  /** Area colour, e.g. fill-glacier/20. */
  areaClassName?: string;
  className?: string;
  label?: string;
}

export function Sparkline({
  data,
  width = 240,
  height = 64,
  lineClassName = 'stroke-accent',
  areaClassName = 'fill-glacier/15',
  className,
  label,
}: SparklineProps) {
  const pts = data.length > 1 ? data : [0, ...data, ...(data.length ? [] : [0])];
  const max = Math.max(...pts, 1);
  const min = Math.min(...pts, 0);
  const pad = 4;
  const x = (i: number) => pad + (i / (pts.length - 1)) * (width - pad * 2);
  const y = (v: number) => pad + (1 - (v - min) / (max - min || 1)) * (height - pad * 2);
  const line = pts.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${line} L${x(pts.length - 1).toFixed(1)},${height} L${x(0).toFixed(1)},${height} Z`;
  const last = pts.length - 1;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cx('h-auto w-full overflow-visible', className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      preserveAspectRatio="none"
    >
      <motion.path
        d={area}
        className={areaClassName}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: ease.out, delay: 0.5 }}
      />
      <motion.path
        d={line}
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className={lineClassName}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: ease.out, delay: 0.2 }}
      />
      <motion.circle
        cx={x(last)}
        cy={y(pts[last])}
        r={3.5}
        className={cx(lineClassName.replace('stroke-', 'fill-'))}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ ...spring.snappy, delay: 1.1 }}
      />
    </svg>
  );
}

/* ----------------------------------- Ring ----------------------------------- */

interface RingProps {
  /** 0–100 */
  value: number;
  size?: number;
  stroke?: number;
  /** dark: on navy (white/12 track), light: on white (subtle track). */
  tone?: 'dark' | 'light';
  barClassName?: string;
  children?: React.ReactNode;
  label?: string;
}

/** Circular progress with optional centre content. */
export function Ring({
  value,
  size = 96,
  stroke = 8,
  tone = 'light',
  barClassName = 'stroke-accent',
  children,
  label,
}: RingProps) {
  const r = (size - stroke) / 2;
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
      role={label ? 'img' : undefined}
      aria-label={label}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className={tone === 'dark' ? 'stroke-white/12' : 'stroke-subtle'}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          className={barClassName}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: clamped / 100 }}
          transition={{ ...spring.gentle, delay: 0.2 }}
        />
      </svg>
      {children && <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{children}</div>}
    </div>
  );
}

/* ----------------------------------- Donut ---------------------------------- */

interface DonutProps {
  segments: { label: string; value: number; className: string }[];
  size?: number;
  stroke?: number;
  children?: React.ReactNode;
}

/** Ring split into proportional segments with small gaps. */
export function Donut({ segments, size = 140, stroke = 14, children }: DonutProps) {
  const r = (size - stroke) / 2;
  const total = segments.reduce((a, s) => a + s.value, 0) || 1;
  const gap = 0.012;
  let start = 0;
  return (
    <div className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        {segments.map((s) => {
          const frac = s.value / total;
          const from = start;
          start += frac;
          return (
            <motion.circle
              key={s.label}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              strokeWidth={stroke}
              strokeLinecap="butt"
              className={s.className}
              style={{ rotate: from * 360, originX: '50%', originY: '50%' }}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: Math.max(0, frac - gap), rotate: from * 360 }}
              transition={spring.smooth}
            />
          );
        })}
      </svg>
      {children && <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{children}</div>}
    </div>
  );
}

/* --------------------------------- Mini bars -------------------------------- */

interface MiniBarsProps {
  data: { label: string; value: number; done: boolean }[];
  height?: number;
  className?: string;
}

/** Row of small vertical bars; done bars in lemon, the rest muted. */
export function MiniBars({ data, height = 64, className }: MiniBarsProps) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className={cx('flex items-end gap-1.5', className)} style={{ height }} aria-hidden>
      {data.map((d, i) => (
        <motion.div
          key={d.label}
          title={d.label}
          className={cx('flex-1 origin-bottom rounded-[3px]', d.done ? 'bg-accent' : 'bg-white/15')}
          style={{ height: `${Math.max(12, (d.value / max) * 100)}%` }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ ...spring.gentle, delay: 0.25 + i * 0.05 }}
        />
      ))}
    </div>
  );
}
