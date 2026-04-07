function SponsorsPartnersIntro({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      <span className="mb-4 inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white/34">
        {eyebrow}
      </span>
      <h3 className="text-3xl font-semibold tracking-[-0.07em] text-white/94 md:text-[2.55rem] md:leading-[1.06]">
        {title}
      </h3>
      <p className="mt-4 max-w-2xl text-base leading-8 text-white/48 md:text-[1.02rem]">
        {description}
      </p>
    </div>
  );
}

function SponsorsLogoMark({ partner, showDivider, ariaHidden = false }) {
  return (
    <div
      className="group relative flex h-[6.4rem] min-w-[16.5rem] shrink-0 items-center justify-center px-8 sm:min-w-[18.5rem] sm:px-10 lg:min-w-[21rem] lg:px-14"
      aria-hidden={ariaHidden}
    >
      <img
        src={partner.logo}
        alt={ariaHidden ? '' : partner.alt}
        className="max-h-10 w-auto max-w-[11rem] object-contain opacity-[0.54] grayscale saturate-0 brightness-[1.08] transition-all duration-500 ease-out group-hover:opacity-[0.9] group-hover:grayscale-0 group-hover:saturate-100 sm:max-h-12 sm:max-w-[12.5rem] lg:max-h-[3.35rem] lg:max-w-[14.5rem]"
      />
      {showDivider ? (
        <span className="pointer-events-none absolute right-0 top-1/2 h-11 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-white/[0.09] to-transparent" />
      ) : null}
    </div>
  );
}

export default function CurrentPartners({ section }) {
  const { eyebrow, title, description, note, logos } = section;
  const baseLogos = [...logos, ...logos, ...logos];
  const marqueeLogos = [...baseLogos, ...baseLogos];

  return (
    <section id="current-partners" className="relative z-10 mx-auto w-full max-w-7xl px-6 py-18 lg:py-22">
      <SponsorsPartnersIntro
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <div className="relative mt-10 overflow-hidden rounded-[2.15rem] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.022),rgba(255,255,255,0.009))] py-8 shadow-[0_24px_80px_rgba(0,0,0,0.16)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03),transparent_62%)]" />
        <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/14 to-transparent" />
        <div className="pointer-events-none absolute inset-x-12 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-gradient-to-r from-[#05070c] via-[#05070cf2] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-[#05070c] via-[#05070cf2] to-transparent" />

        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_9%,white_91%,transparent)]">
          <div className="flex min-w-max items-center will-change-transform animate-[partners-marquee_40s_linear_infinite]">
            {marqueeLogos.map((partner, index) => (
              <SponsorsLogoMark
                key={`${partner.name}-${index}`}
                partner={partner}
                showDivider={index !== marqueeLogos.length - 1}
                ariaHidden={index >= baseLogos.length}
              />
            ))}
          </div>
        </div>
      </div>

      {note ? (
        <p className="mt-5 text-sm leading-7 text-white/34">
          {note}
        </p>
      ) : null}
    </section>
  );
}
