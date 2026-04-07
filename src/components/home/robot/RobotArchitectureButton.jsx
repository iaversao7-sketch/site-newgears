import cleanImage from '../../../../assets/clean_image.jpg';

function ArrowUpRightIcon() {
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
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

export default function RobotArchitectureButton({
  href,
  label,
  onClick,
  className = '',
  backgroundImage = cleanImage,
  variant = 'dark',
  fullWidth = false,
}) {
  const isLightVariant = variant === 'light';
  const isMonoVariant = variant === 'mono';
  const monoWidthClass = fullWidth ? 'w-full justify-between' : 'w-fit justify-start';
  const sharedClassName = isLightVariant
    ? `group relative inline-flex h-12 w-fit cursor-pointer items-center justify-start overflow-hidden rounded-full border border-black/8 bg-white p-1 ps-6 pe-14 text-sm font-medium tracking-[-0.03em] text-[#15161a] shadow-[0_18px_40px_rgba(0,0,0,0.22)] transition-all duration-500 hover:-translate-y-1 hover:border-black/10 hover:ps-14 hover:pe-6 hover:shadow-[0_26px_52px_rgba(0,0,0,0.26)] ${className}`
    : isMonoVariant
      ? `group relative inline-flex h-11 ${monoWidthClass} cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-black/10 bg-white px-4 pr-1.5 text-sm font-medium tracking-[-0.03em] text-[#111216] shadow-[0_14px_30px_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-black/16 hover:shadow-[0_18px_36px_rgba(0,0,0,0.2)] ${className}`
    : `group relative inline-flex h-12 w-fit cursor-pointer items-center overflow-hidden rounded-full border border-white/12 ps-6 pe-14 text-[15px] font-semibold tracking-[-0.03em] text-white shadow-[0_18px_48px_rgba(0,0,0,0.28)] transition-all duration-500 hover:border-white/18 hover:ps-14 hover:pe-6 ${className}`;

  const content = isLightVariant ? (
    <>
      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(245,245,247,0.98))]" />
      <span className="pointer-events-none absolute inset-[1px] rounded-full border border-black/[0.04]" />
      <span className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />

      <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-1">
        {label}
      </span>

      <span className="absolute right-1 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffd8b0_0%,#ffb866_42%,#ff8a34_100%)] text-black shadow-[0_14px_32px_rgba(255,130,44,0.42)] transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45 group-hover:shadow-[0_18px_40px_rgba(255,130,44,0.5)]">
        <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.34),transparent_58%)] opacity-70" />
        <span className="relative">
          <ArrowUpRightIcon />
        </span>
      </span>
    </>
  ) : isMonoVariant ? (
    <>
      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.99),rgba(240,241,244,0.98))]" />
      <span className="pointer-events-none absolute inset-[1px] rounded-full border border-black/[0.04]" />
      <span className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />

      <span className="relative z-10 whitespace-nowrap transition-transform duration-300 group-hover:translate-x-0.5">
        {label}
      </span>

      <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#111318] text-white shadow-[0_10px_20px_rgba(0,0,0,0.22)] transition duration-300 group-hover:scale-[1.04] group-hover:rotate-[14deg]">
        <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.12),transparent_58%)] opacity-70" />
        <span className="relative">
          <ArrowUpRightIcon />
        </span>
      </span>
    </>
  ) : (
    <>
      <span
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <span className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,10,16,0.92),rgba(8,12,19,0.62),rgba(6,10,16,0.9))]" />
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_18%_50%,rgba(255,255,255,0.18),transparent_34%),radial-gradient(circle_at_82%_50%,rgba(102,164,255,0.16),transparent_28%)] opacity-80" />
      <span className="pointer-events-none absolute inset-[1px] rounded-full border border-white/[0.05]" />

      <span className="relative z-10 transition-all duration-500 group-hover:translate-x-1">
        {label}
      </span>

      <span className="absolute right-1 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
        <ArrowUpRightIcon />
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={sharedClassName}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClassName}>
      {content}
    </button>
  );
}
