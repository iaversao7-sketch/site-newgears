function ArrowUpRightIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.2}
        d="M7 17L17 7M9.5 7H17v7.5"
      />
    </svg>
  );
}

export default function RobotVideoButton({
  label,
  previewSrc,
  previewAlt,
  onClick,
  className = '',
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative inline-flex min-h-[4.4rem] w-full max-w-[21rem] items-center overflow-hidden rounded-full border border-white/12 bg-[linear-gradient(180deg,rgba(14,19,30,0.94),rgba(7,10,16,0.98))] pl-5 pr-2 text-left shadow-[0_24px_60px_rgba(0,0,0,0.35)] transition-all duration-500 hover:border-white/18 hover:shadow-[0_30px_78px_rgba(0,0,0,0.42)] ${className}`}
    >
      <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_50%,rgba(111,171,255,0.18),transparent_34%),radial-gradient(circle_at_88%_50%,rgba(255,255,255,0.09),transparent_26%)]" />
      <span className="pointer-events-none absolute inset-y-0 left-[-18%] w-24 rotate-[18deg] bg-white/[0.06] blur-xl transition-transform duration-700 group-hover:translate-x-[15.5rem]" />
      <span className="pointer-events-none absolute inset-y-2 right-[4.9rem] w-px bg-gradient-to-b from-transparent via-white/14 to-transparent" />
      <span className="pointer-events-none absolute inset-[1px] rounded-full border border-white/[0.04]" />

      <span className="relative min-w-0 flex-1 pr-3">
        <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-white/40">
          Open Viewer
        </span>
        <span className="mt-1 block text-[0.96rem] font-semibold tracking-[-0.04em] text-white/90">
          {label}
        </span>
      </span>

      <span className="relative flex shrink-0 items-center gap-2">
        <span className="relative h-12 w-[4.25rem] overflow-hidden rounded-full border border-white/10 bg-black/30 transition-transform duration-500 group-hover:scale-[1.03]">
          <img
            src={previewSrc}
            alt={previewAlt}
            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
          />
          <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(5,8,14,0.12),rgba(5,8,14,0.62))]" />
        </span>

        <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white text-black shadow-[0_12px_30px_rgba(0,0,0,0.24)] transition-all duration-500 group-hover:-translate-x-1 group-hover:rotate-45">
          <ArrowUpRightIcon />
        </span>
      </span>
    </button>
  );
}
