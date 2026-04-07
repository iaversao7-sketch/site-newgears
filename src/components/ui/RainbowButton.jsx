import { cn } from '../../lib/utils';

export function RainbowButton({ children, className, ...props }) {
  return (
    <button
      className={cn(
        'group relative inline-flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white/35 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(236,240,246,0.96))] px-8 py-2 font-semibold text-[#0d1118] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_52px_rgba(0,0,0,0.24)] transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25 disabled:pointer-events-none disabled:opacity-50',
        'before:absolute before:inset-0 before:rounded-full before:p-px before:[background:linear-gradient(118deg,rgba(104,205,255,0.72),rgba(255,255,255,0.56),rgba(174,135,255,0.72),rgba(104,205,255,0.68))] before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[mask-composite:xor] before:animate-rainbow before:bg-[length:200%_100%]',
        'after:absolute after:bottom-[-28%] after:left-1/2 after:h-8 after:w-3/4 after:-translate-x-1/2 after:rounded-full after:bg-[linear-gradient(90deg,rgba(104,205,255,0.22),rgba(174,135,255,0.18),rgba(104,205,255,0.22))] after:opacity-70 after:blur-xl',
        'hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_24px_60px_rgba(0,0,0,0.28)]',
        className,
      )}
      {...props}
    >
      <span className="pointer-events-none absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-white/85 to-transparent" />
      <span className="relative z-10 tracking-[-0.02em]">{children}</span>
    </button>
  );
}
