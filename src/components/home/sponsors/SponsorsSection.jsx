import CurrentPartners from './CurrentPartners';
import SponsorsEditorialBlock from './SponsorsEditorialBlock';
import SponsorsCTA from './SponsorsCTA';
import SponsorsPartnershipModelSection from './SponsorsPartnershipModelSection';
import { sponsorsContent } from './sponsorsContent';
import SponsorsHero from './SponsorsHero';

function scrollToId(id) {
  const element = document.getElementById(id);

  if (!element) return;

  element.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  });
}

export default function SponsorsSection() {
  return (
    <section id="sponsors" className="relative isolate overflow-hidden text-white">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(3,5,9,0.82)_0%,rgba(4,6,11,0.96)_18%,rgba(5,7,12,0.98)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(170,150,255,0.08),transparent_30%),radial-gradient(circle_at_top_right,rgba(108,215,255,0.08),transparent_26%),radial-gradient(circle_at_50%_26%,rgba(255,255,255,0.03),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(113,194,255,0.08),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(170,144,255,0.08),transparent_24%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-neutral-950 via-neutral-950/75 to-transparent" />

      <SponsorsHero
        hero={sponsorsContent.hero}
        onPrimaryClick={() => scrollToId('partner')}
        onSecondaryClick={() => scrollToId('partner-deck')}
      />
      <SponsorsPartnershipModelSection />
      <CurrentPartners section={sponsorsContent.partnersSection} />
      <SponsorsEditorialBlock
        editorial={sponsorsContent.editorial}
        onPrimaryClick={() => scrollToId('sponsors-cta')}
      />
      <SponsorsCTA
        finalCta={sponsorsContent.finalCta}
        onPrimaryClick={() => scrollToId('partner')}
        onSecondaryClick={() => scrollToId('partner')}
      />
    </section>
  );
}
