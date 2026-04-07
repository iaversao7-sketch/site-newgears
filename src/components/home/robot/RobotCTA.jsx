import astronautCardImage from '../../../../assets/astronauta_image.jpg';
import RobotArchitectureButton from './RobotArchitectureButton';

export default function RobotCTA({ cta }) {
  return (
    <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-28 lg:pb-36">
      <div className="relative flex flex-col gap-8 overflow-hidden rounded-[2rem] border border-white/10 bg-[#090b10] px-7 py-8 shadow-[0_30px_110px_rgba(0,0,0,0.32)] md:flex-row md:items-end md:justify-between md:px-10 md:py-10">
        <img
          src={astronautCardImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.42]"
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(6,8,12,0.96)_0%,rgba(6,8,12,0.94)_28%,rgba(6,8,12,0.82)_52%,rgba(6,8,12,0.62)_74%,rgba(6,8,12,0.72)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,14,0.46),rgba(7,9,14,0.12)_34%,rgba(7,9,14,0.42)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_46%,rgba(255,255,255,0.12),transparent_20%),radial-gradient(circle_at_86%_18%,rgba(113,165,255,0.12),transparent_24%),radial-gradient(circle_at_18%_42%,rgba(255,255,255,0.04),transparent_24%)]" />
        <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/16 to-transparent" />

        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/34">
            Next layer
          </span>
          <p className="text-2xl font-semibold tracking-[-0.06em] text-white/92 md:text-[2.15rem]">
            {cta.description}
          </p>
        </div>

        <div className="relative z-10">
          <RobotArchitectureButton href={cta.href} label={cta.label} />
        </div>
      </div>
    </div>
  );
}
