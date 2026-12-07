import React from 'react';
import { cx } from './cx';

interface ModalProps {
  size?: 'sm' | 'md';
  className?: string;
  children: React.ReactNode;
  'aria-label'?: string;
}

/** Centred dialog over a dimmed backdrop. The caller controls when it renders. */
export function Modal({ size = 'md', className, children, ...rest }: ModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={rest['aria-label']}
        className={cx(
          'max-h-[90vh] w-full overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl',
          size === 'sm' ? 'max-w-md' : 'max-w-xl',
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}
