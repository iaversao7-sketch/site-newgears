export default function RobotIntro({ eyebrow, title, description }) {
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 pt-28 pb-16 lg:pt-36 lg:pb-20">
      <div className="inline-flex w-fit items-center rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-md">
        <span className="text-[11px] font-semibold tracking-[0.28em] text-sky-100/75">
          {eyebrow}
        </span>
      </div>

      <div className="max-w-4xl">
        <h2 className="max-w-4xl text-4xl font-semibold tracking-[-0.07em] text-white/95 sm:text-5xl lg:text-7xl lg:leading-[1.02]">
          {title}
        </h2>
      </div>

      <p className="max-w-2xl text-lg leading-[1.75] text-white/58 md:text-[1.35rem]">
        {description}
      </p>
    </div>
  );
}
