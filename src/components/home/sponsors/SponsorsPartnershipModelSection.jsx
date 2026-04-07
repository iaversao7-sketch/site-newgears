import partnershipModelArtwork from '../../../../assets/new_session.jpeg';

export default function SponsorsPartnershipModelSection() {
  return (
    <section id="partner" className="relative z-10 mx-auto w-full max-w-7xl px-6 py-8 lg:py-12">
      <div className="relative overflow-hidden rounded-[1.85rem] shadow-[0_28px_96px_rgba(0,0,0,0.22)]">
        <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <img
            src={partnershipModelArtwork}
            alt="New Gears partnership model section artwork"
            className="block h-auto w-full min-w-[980px] max-w-none md:min-w-0 md:max-w-full"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
