import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

export default function RobotSpotlightCard({ item }) {
  const MotionDiv = motion.div;
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();

    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, rgba(97, 210, 255, 0.18), transparent 72%)`;
  const accent = useMotionTemplate`radial-gradient(180px circle at ${mouseX}px ${mouseY}px, rgba(165, 140, 255, 0.16), transparent 68%)`;

  return (
    <div
      className="group relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.022))] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl"
      onMouseMove={handleMouseMove}
    >
      <MotionDiv
        className="pointer-events-none absolute inset-0 rounded-[1.6rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ backgroundImage: spotlight }}
      />
      <MotionDiv
        className="pointer-events-none absolute inset-0 rounded-[1.6rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ backgroundImage: accent }}
      />

      <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/14 to-transparent" />
      <div className="pointer-events-none absolute inset-0 rounded-[1.6rem] border border-white/6" />

      <div className="relative z-10 flex h-full flex-col gap-10">
        <div className="flex items-center justify-between">
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white/30">
            {item.id}
          </span>
          <span className="h-2 w-2 rounded-full bg-white/16 transition-colors duration-300 group-hover:bg-sky-200/70" />
        </div>

        <div className="space-y-3">
          <h4 className="text-[1.75rem] font-semibold tracking-[-0.055em] text-white/92">
            {item.title}
          </h4>
          <p className="max-w-xs text-sm leading-7 text-white/46">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}
