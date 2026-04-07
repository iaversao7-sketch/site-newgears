import quadradosPattern from '../../../../assets/quadrados.png';
import RobotArchitectureButton from './RobotArchitectureButton';

export default function RobotArchitectureCard({ card }) {
  const headlineLines = card.headline.split('\n');

  return (
    <div className="relative mx-auto h-full min-h-[31.5rem] w-full max-w-[20.25rem]">
      <div className="group relative isolate flex h-full min-h-[31.5rem] flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(37,31,27,0.98),rgba(18,15,14,0.99)_18%,rgba(10,10,13,0.99)_58%,rgba(8,9,12,1)_100%)] px-5 pb-5 pt-6 shadow-[0_38px_96px_rgba(0,0,0,0.36)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.06),transparent_24%),radial-gradient(circle_at_80%_74%,rgba(255,168,102,0.08),transparent_18%),linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0)_26%,rgba(0,0,0,0.3)_100%)]" />
        <div className="pointer-events-none absolute inset-[1px] rounded-[calc(1.75rem-1px)] border border-white/[0.05]" />
        <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.014)_0px,rgba(255,255,255,0.014)_1px,transparent_1px,transparent_52px)] opacity-34" />

        <div className="pointer-events-none absolute right-0 top-[5rem] h-[3.6rem] w-[1.85rem] rounded-l-[1rem] bg-[linear-gradient(180deg,rgba(228,230,235,0.92),rgba(242,242,245,0.95))]" />

        <div className="pointer-events-none absolute inset-x-0 bottom-[6.6rem] top-[22%]">
          <img
            src={quadradosPattern}
            alt=""
            aria-hidden="true"
            className="absolute bottom-[14%] right-[-18%] w-[90%] max-w-none opacity-[0.96]"
          />
          <img
            src={quadradosPattern}
            alt=""
            aria-hidden="true"
            className="absolute bottom-[-16%] left-[-30%] w-[78%] max-w-none opacity-[0.94]"
          />
          <img
            src={quadradosPattern}
            alt=""
            aria-hidden="true"
            className="absolute right-[-30%] top-[-10%] w-[62%] max-w-none rotate-180 opacity-[0.3]"
          />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-[linear-gradient(180deg,rgba(8,9,12,0),rgba(8,9,12,0.74)_42%,rgba(8,9,12,0.98)_100%)]" />
        </div>

        <div className="relative z-10 max-w-[13.6rem]">
          <h3
            className="space-y-1 text-[1.52rem] font-semibold leading-[0.9] tracking-[-0.065em] sm:text-[1.66rem]"
            style={{
              fontFamily: '"Pixelify Sans", ui-monospace, monospace',
              textShadow: '0 1px 0 rgba(255,255,255,0.12), 0 0 14px rgba(255,255,255,0.035)',
            }}
          >
            {headlineLines.map((line, index) => (
              <span
                key={`${line}-${index}`}
                className={`block ${index === 1 ? 'text-white' : 'text-white/72'}`}
              >
                {line}
              </span>
            ))}
          </h3>
        </div>

        <div className="relative z-10 mt-auto pt-12">
          <RobotArchitectureButton
            href={card.href}
            label={card.buttonLabel}
            variant="light"
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}
