const wordmarkLetters = [
  { char: "F", font: "'JetBrains Mono', monospace", weight: 600, className: "mr-[0.02em]" },
  { char: "r", font: "'IBM Plex Mono', monospace", weight: 500, className: "-ml-[0.02em] mr-[0.01em]" },
  { char: "a", font: "'Space Mono', monospace", weight: 700, className: "-ml-[0.02em]" },
  { char: "n", font: "'JetBrains Mono', monospace", weight: 500, className: "-ml-[0.03em]" },
  { char: "k", font: "'IBM Plex Mono', monospace", weight: 600, className: "-ml-[0.03em]" },
  { char: "e", font: "'Space Mono', monospace", weight: 500, className: "-ml-[0.03em]" },
  { char: "i", font: "'JetBrains Mono', monospace", weight: 500, className: "-ml-[0.05em] mr-[0.01em]" },
  { char: "s", font: "'IBM Plex Mono', monospace", weight: 600, className: "-ml-[0.03em]" },
  { char: "t", font: "'Space Mono', monospace", weight: 700, className: "-ml-[0.03em]" },
  { char: "e", font: "'JetBrains Mono', monospace", weight: 500, className: "-ml-[0.03em]" },
  { char: "i", font: "'IBM Plex Mono', monospace", weight: 500, className: "-ml-[0.05em] mr-[0.01em]" },
  { char: "n", font: "'JetBrains Mono', monospace", weight: 600, className: "-ml-[0.03em]" },
];

export default function RobotWordmark({ className = "" }) {
  return (
    <div
      aria-label="Frankeistein"
      className={`flex flex-nowrap items-end whitespace-nowrap text-[clamp(2.8rem,7.2vw,6.15rem)] leading-[0.9] tracking-[-0.1em] text-white ${className}`}
    >
      {wordmarkLetters.map((letter, index) => (
        <span
          key={`${letter.char}-${index}`}
          className={letter.className}
          style={{
            fontFamily: letter.font,
            fontWeight: letter.weight,
          }}
        >
          {letter.char}
        </span>
      ))}
    </div>
  );
}
