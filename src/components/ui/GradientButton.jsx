import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

export const GradientButton = forwardRef(function GradientButton(
  { className, variant = 'default', children, ...props },
  ref,
) {
  return (
    <button
      className={cn(
        'gradient-button inline-flex items-center justify-center rounded-[11px] px-9 py-4 text-base font-bold leading-[19px] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25 disabled:pointer-events-none disabled:opacity-50',
        variant === 'variant' && 'gradient-button-variant',
        className,
      )}
      ref={ref}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
});
