import RobotSpotlightCard from './RobotSpotlightCard';

export default function RobotBreakdown({ items }) {
  return (
    <div id="robot-breakdown" className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 lg:py-24">
      <div className="mb-8 flex items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="mb-3 inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white/34">
            System breakdown
          </span>
          <p className="text-base leading-8 text-white/44 md:text-[1.02rem]">
            Four core layers define how the platform moves, reads the field, acts with control, and responds with confidence.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <RobotSpotlightCard key={item.title} item={item} />
        ))}
      </div>
    </div>
  );
}
