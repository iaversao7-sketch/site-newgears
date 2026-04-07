import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

export const ShimmerButton = forwardRef(function ShimmerButton(
  {
    shimmerColor = '#d6efff',
    shimmerSize = '0.08em',
    shimmerDuration = '3.2s',
    borderRadius = '999px',
    background = 'rgba(8, 10, 16, 0.96)',
    className,
    children,
    style,
    ...props
  },
  ref,
) {
  return (
    <button
      style={{
        '--spread': '92deg',
        '--shimmer-color': shimmerColor,
        '--radius': borderRadius,
        '--speed': shimmerDuration,
        '--cut': shimmerSize,
        '--bg': background,
        ...style,
      }}
      className={cn(
        'group relative z-0 inline-flex cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap border border-white/10 px-6 py-3 text-white [background:var(--bg)] [border-radius:var(--radius)] transition-transform duration-300 ease-in-out active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25 disabled:pointer-events-none disabled:opacity-50',
        className,
      )}
      ref={ref}
      {...props}
    >
      <div className="-z-30 absolute inset-0 overflow-visible blur-[2px] [container-type:size]">
        <div className="absolute inset-0 h-[100cqh] animate-shimmer-slide [aspect-ratio:1]">
          <div className="animate-spin-around absolute -inset-full w-auto rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]" />
        </div>
      </div>

      <span className="relative z-10">{children}</span>

      <div className="absolute inset-0 size-full rounded-[calc(var(--radius)-2px)] px-4 py-1.5 shadow-[inset_0_-8px_10px_#ffffff12] transition-all duration-300 ease-in-out group-hover:shadow-[inset_0_-6px_10px_#ffffff24] group-active:shadow-[inset_0_-10px_10px_#ffffff28]" />
      <div className="absolute -z-20 [background:var(--bg)] [border-radius:var(--radius)] [inset:var(--cut)]" />
    </button>
  );
});
