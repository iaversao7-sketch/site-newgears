import { GradientButton } from '../../ui/GradientButton';

function SponsorsPosterCard({ card }) {
  return (
    <article className="group h-full">
      <div className="relative h-full aspect-[63/100] overflow-hidden rounded-[1.8rem] border border-white/9 bg-[linear-gradient(180deg,rgba(255,255,255,0.028),rgba(255,255,255,0.012))] shadow-[0_26px_80px_rgba(0,0,0,0.24)] transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.012] group-hover:shadow-[0_34px_96px_rgba(0,0,0,0.3)]">
        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/16 to-transparent" />
        <img
          src={card.image}
          alt={card.alt}
          className="block h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    </article>
  );
}

export default function SponsorsEditorialBlock({ editorial, onPrimaryClick }) {
  return (
    <section className="relative z-10 mx-auto w-full max-w-7xl px-6 py-10 lg:py-14">
      <div className="max-w-2xl">
        <span className="mb-4 inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white/34">
          {editorial.eyebrow}
        </span>
        <h3 className="text-3xl font-semibold tracking-[-0.07em] text-white/94 md:text-[2.55rem] md:leading-[1.06]">
          {editorial.title}
        </h3>
        <p className="mt-4 text-base leading-8 text-white/48 md:text-[1.02rem]">
          {editorial.description}
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {editorial.cards.map((card) => (
          <SponsorsPosterCard key={card.title} card={card} />
        ))}
      </div>

      <div id="partner-deck" className="mt-10 flex justify-center md:justify-start">
        <GradientButton
          type="button"
          onClick={onPrimaryClick}
          className="rounded-full px-7 py-3.5 text-[15px] tracking-[-0.02em]"
        >
          {editorial.primaryCta}
        </GradientButton>
      </div>
    </section>
  );
}
