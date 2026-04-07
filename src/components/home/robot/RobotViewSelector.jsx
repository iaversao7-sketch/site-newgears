import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

function ChevronDownIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.1}
        d="m6 9 6 6 6-6"
      />
    </svg>
  );
}

export default function RobotViewSelector({
  options,
  selectedId,
  onSelect,
  className = '',
}) {
  const MotionDiv = motion.div;
  const selectedOption = options.find((option) => option.id === selectedId) ?? options[0];
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function handlePointerDown(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <AnimatePresence>
        {isOpen ? (
          <MotionDiv
            className="absolute bottom-[calc(100%+0.7rem)] left-1/2 z-30 w-[14.25rem] -translate-x-1/2 overflow-hidden rounded-[1.2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,14,22,0.98),rgba(6,9,15,0.98))] p-2 shadow-[0_24px_70px_rgba(0,0,0,0.44)] backdrop-blur-xl"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {options.map((option) => {
              const isActive = option.id === selectedId;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => {
                    onSelect(option.id);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-[0.95rem] px-3.5 py-2.5 text-left transition-colors duration-300 ${
                    isActive
                      ? 'bg-white/[0.07] text-white'
                      : 'text-white/72 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <span>
                    <span className="block text-[0.64rem] font-semibold uppercase tracking-[0.28em] text-white/36">
                      View
                    </span>
                    <span className="mt-1 block text-[0.92rem] font-semibold tracking-[-0.04em]">
                      {option.label}
                    </span>
                  </span>

                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-300 ${
                      isActive
                        ? 'border-white/10 bg-white text-black'
                        : 'border-white/10 bg-white/[0.04] text-white/74'
                    }`}
                  >
                    <ChevronDownIcon className="h-4 w-4 -rotate-90" />
                  </span>
                </button>
              );
            })}
          </MotionDiv>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="group relative inline-flex min-w-[10.75rem] items-center justify-between overflow-hidden rounded-full border border-white/12 bg-[linear-gradient(180deg,rgba(14,19,30,0.92),rgba(7,10,16,0.98))] px-4 py-2.5 text-left shadow-[0_20px_60px_rgba(0,0,0,0.36)] transition-all duration-500 hover:border-white/18 hover:shadow-[0_28px_80px_rgba(0,0,0,0.42)]"
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_50%,rgba(111,171,255,0.16),transparent_34%),radial-gradient(circle_at_82%_50%,rgba(255,255,255,0.08),transparent_26%)]" />
        <span className="pointer-events-none absolute inset-[1px] rounded-full border border-white/[0.04]" />

        <span className="relative min-w-0 pr-3">
          <span className="block text-[0.58rem] font-semibold uppercase tracking-[0.28em] text-white/36">
            View
          </span>
          <span className="mt-1 block text-[0.9rem] font-semibold tracking-[-0.04em] text-white/90">
            {selectedOption.label}
          </span>
        </span>

        <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-black shadow-[0_10px_26px_rgba(0,0,0,0.22)] transition-transform duration-500 group-hover:rotate-180">
          <ChevronDownIcon className={`h-4 w-4 transition-transform duration-500 ${isOpen ? 'rotate-180' : ''}`} />
        </span>
      </button>
    </div>
  );
}
