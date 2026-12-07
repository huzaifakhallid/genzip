import type { Transition, Variants } from 'motion/react';

/**
 * Motion tokens. Every animation in the app uses these, so timing feels
 * consistent. Rules:
 *  - Only transform and opacity are animated (GPU-friendly on low-end phones).
 *  - Things that respond to a touch use springs (interruptible, no fixed end).
 *  - Entrances ease out quickly and never block input; exits are faster
 *    than entrances.
 *  - MotionConfig reducedMotion="user" (in App) turns movement off for people
 *    who ask their OS for reduced motion.
 */

export const ease = {
  /** Fast start, long soft landing: entrances and state changes. */
  out: [0.22, 1, 0.36, 1],
  /** Symmetric: things that move from A to B while visible. */
  inOut: [0.65, 0, 0.35, 1],
  /** Quick exit. */
  in: [0.55, 0, 1, 0.45],
} as const satisfies Record<string, readonly [number, number, number, number]>;

export const duration = {
  fast: 0.14,
  base: 0.22,
  slow: 0.38,
} as const;

export const spring = {
  /** Indicators, toggles, presses: settles in ~200ms with no visible bounce. */
  snappy: { type: 'spring', stiffness: 560, damping: 42, mass: 0.7 },
  /** Sheets, dialogs, list reflow. */
  smooth: { type: 'spring', stiffness: 380, damping: 38, mass: 0.9 },
  /** Progress bars and other values that grow. */
  gentle: { type: 'spring', stiffness: 160, damping: 26, mass: 1 },
} as const satisfies Record<string, Transition>;

/** Fade and rise a few pixels. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.out } },
};

/** Container that reveals its children one after another. */
export function staggerChildren(step = 0.045, delay = 0): Variants {
  return {
    hidden: {},
    show: { transition: { staggerChildren: step, delayChildren: delay } },
  };
}

/** Press feedback for anything tappable. */
export const press = { scale: 0.97 } as const;
