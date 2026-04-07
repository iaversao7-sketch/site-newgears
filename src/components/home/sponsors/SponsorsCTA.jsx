import { GradientButton } from '../../ui/GradientButton';
import { ShimmerButton } from '../../ui/ShimmerButton';

export default function SponsorsCTA({ finalCta, onPrimaryClick, onSecondaryClick }) {
  return (
    <div id="sponsors-cta" className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-16 pb-28 lg:pt-20 lg:pb-36">
      <div className="overflow-hidden rounded-[2.1rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.022))] px-8 py-10 shadow-[0_34px_120px_rgba(0,0,0,0.32)] backdrop-blur-xl lg:px-10 lg:py-12">
        <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/16 to-transparent" />

        <div className="max-w-3xl">
          <h3 className="text-3xl font-semibold tracking-[-0.07em] text-white/95 md:text-[2.85rem] md:leading-[1.05]">
            {finalCta.title}
          </h3>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/52 md:text-[1.06rem]">
            {finalCta.description}
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          <ShimmerButton
            type="button"
            onClick={onPrimaryClick}
            className="rounded-full px-7 py-3.5 text-[15px] tracking-[-0.02em]"
            shimmerColor="#99e2ff"
            background="rgba(8, 10, 16, 0.96)"
          >
            {finalCta.primaryCta}
          </ShimmerButton>

          <GradientButton
            type="button"
            variant="variant"
            onClick={onSecondaryClick}
            className="rounded-full px-7 py-3.5 text-[15px] tracking-[-0.02em]"
          >
            {finalCta.secondaryCta}
          </GradientButton>
        </div>
      </div>
    </div>
  );
}
