import { GradientButton } from '../../ui/GradientButton';
import { RainbowButton } from '../../ui/RainbowButton';

export default function SponsorsHero({ hero, onPrimaryClick, onSecondaryClick }) {
  return (
    <div id="sponsors-hero" className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-18 lg:pt-36 lg:pb-22">
      <div className="max-w-4xl">
        <span className="mb-6 inline-flex rounded-full border border-white/10 bg-white/[0.035] px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-white/40">
          {hero.eyebrow}
        </span>

        <h2 className="max-w-4xl text-4xl font-semibold tracking-[-0.07em] text-white/95 sm:text-5xl lg:text-7xl lg:leading-[1.02]">
          {hero.title}
        </h2>

        <p className="mt-7 max-w-2xl text-lg leading-[1.78] text-white/56 md:text-[1.3rem]">
          {hero.description}
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          <RainbowButton
            type="button"
            onClick={onPrimaryClick}
            className="h-12 rounded-full px-7 text-[15px] tracking-[-0.02em]"
          >
            {hero.primaryCta}
          </RainbowButton>

          <GradientButton
            type="button"
            onClick={onSecondaryClick}
            className="min-w-0 rounded-full px-7 py-3.5 text-[15px] tracking-[-0.02em]"
          >
            {hero.secondaryCta}
          </GradientButton>
        </div>
      </div>
    </div>
  );
}
