import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useDragControls } from 'motion/react';
import { X } from 'lucide-react';
import { duration, ease, spring } from '../../lib/motion';
import { IconButton } from './Button';
import { cx } from './cx';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, [query]);
  return matches;
}

/** Locks page scroll, closes on Escape, and restores focus when the overlay closes. */
function useOverlayBehaviour(open: boolean, onClose: () => void, panel: React.RefObject<HTMLElement | null>) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    document.addEventListener('keydown', onKey);
    // Focus the panel once it is mounted, without scrolling the page.
    requestAnimationFrame(() => panel.current?.focus({ preventScroll: true }));
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [open, panel]);
}

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Pinned below the scrolling body, e.g. the main actions. */
  footer?: React.ReactNode;
  size?: 'md' | 'lg';
  children: React.ReactNode;
}

/**
 * Bottom sheet on phones (drag the handle down to dismiss),
 * centred dialog on larger screens.
 */
export function Sheet({ open, onClose, title, description, footer, size = 'md', children }: SheetProps) {
  const desktop = useMediaQuery('(min-width: 640px)');
  const panel = useRef<HTMLDivElement>(null);
  const drag = useDragControls();
  useOverlayBehaviour(open, onClose, panel);

  const header = (
    <div
      className={cx('flex items-start justify-between gap-4 px-5 pt-2 sm:px-6 sm:pt-5', !desktop && 'touch-none')}
      onPointerDown={desktop ? undefined : (e) => drag.start(e)}
    >
      <div className="min-w-0 pt-1">
        <h2 className="text-lg font-semibold leading-snug tracking-[-0.015em]">{title}</h2>
        {description && <div className="mt-0.5 text-[13px] text-muted">{description}</div>}
      </div>
      <IconButton label="Close" onClick={onClose} className="-mr-2 shrink-0">
        <X className="h-[18px] w-[18px]" />
      </IconButton>
    </div>
  );

  const body = (
    <>
      {!desktop && (
        <div className="flex touch-none justify-center pb-1 pt-2.5" onPointerDown={(e) => drag.start(e)}>
          <span className="h-1 w-9 rounded-full bg-line-strong" />
        </div>
      )}
      {header}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5 pt-4 sm:px-6 sm:pb-6">{children}</div>
      {footer && (
        <div className="pb-safe border-t border-line bg-surface">
          <div className="flex flex-wrap items-center justify-end gap-2 px-5 py-3 sm:px-6">{footer}</div>
        </div>
      )}
    </>
  );

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-ink/35"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: duration.base, ease: ease.out } }}
            exit={{ opacity: 0, transition: { duration: duration.fast, ease: ease.in } }}
            onClick={onClose}
          />
          {desktop ? (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
              <motion.div
                ref={panel}
                role="dialog"
                aria-modal="true"
                tabIndex={-1}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: spring.smooth }}
                exit={{ opacity: 0, y: 6, scale: 0.985, transition: { duration: duration.fast, ease: ease.in } }}
                className={cx(
                  'pointer-events-auto flex max-h-[min(86vh,760px)] w-full flex-col overflow-hidden rounded-2xl bg-surface shadow-float outline-none',
                  size === 'lg' ? 'max-w-2xl' : 'max-w-lg'
                )}
              >
                {body}
              </motion.div>
            </div>
          ) : (
            <motion.div
              ref={panel}
              role="dialog"
              aria-modal="true"
              tabIndex={-1}
              drag="y"
              dragControls={drag}
              dragListener={false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.04, bottom: 0.7 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 110 || info.velocity.y > 600) onClose();
              }}
              initial={{ y: '100%' }}
              animate={{ y: 0, transition: spring.smooth }}
              exit={{ y: '100%', transition: { duration: 0.24, ease: ease.in } }}
              className="absolute inset-x-0 bottom-0 flex max-h-[92vh] flex-col rounded-t-2xl bg-surface shadow-float outline-none"
            >
              {body}
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

/** Small panel anchored to a trigger (the trigger's parent must be `relative`). */
export function Popover({
  open,
  onClose,
  className,
  children,
}: {
  open: boolean;
  onClose: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      const host = panel.current?.parentElement;
      if (host && !host.contains(e.target as Node)) onCloseRef.current();
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCloseRef.current();
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panel}
          initial={{ opacity: 0, y: -6, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1, transition: spring.smooth }}
          exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: duration.fast, ease: ease.in } }}
          style={{ transformOrigin: 'top right' }}
          className={cx('absolute right-0 top-full z-40 mt-2 rounded-xl border border-line bg-surface shadow-float', className)}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Transient confirmation message. Render once near the app root. */
export function Toast({ message }: { message: string }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 sm:bottom-6">
      <AnimatePresence mode="popLayout">
        {message && (
          <motion.div
            key={message}
            role="status"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: spring.smooth }}
            exit={{ opacity: 0, y: 8, scale: 0.98, transition: { duration: duration.fast, ease: ease.in } }}
            className="max-w-md rounded-xl bg-ink px-4 py-3 text-sm font-medium text-white shadow-float"
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
