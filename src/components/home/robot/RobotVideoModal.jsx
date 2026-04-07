import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import RobotArchitectureButton from './RobotArchitectureButton';

export default function RobotVideoModal({
  isOpen,
  onClose,
  videoSrc,
  posterSrc,
  videoButtonLabel,
  videoIntroLabel,
  videoIntroText,
  videoOutroTitle,
  videoOutroDescription,
}) {
  const MotionDiv = motion.div;
  const videoRef = useRef(null);
  const [isIntroVisible, setIsIntroVisible] = useState(true);
  const [hasEnded, setHasEnded] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }

    const resetTimer = window.setTimeout(() => {
      setIsIntroVisible(true);
      setHasEnded(false);
    }, 0);

    const introTimer = window.setTimeout(() => {
      setIsIntroVisible(false);
      videoRef.current?.play().catch(() => {});
    }, 950);

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(resetTimer);
      window.clearTimeout(introTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [isOpen, onClose]);

  function handleClose() {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }

    setIsIntroVisible(true);
    setHasEnded(false);
    onClose();
  }

  function handleReplay() {
    if (!videoRef.current) return;

    videoRef.current.currentTime = 0;
    setHasEnded(false);
    videoRef.current.play().catch(() => {});
  }

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <MotionDiv
          className="fixed inset-0 z-[160] overflow-y-auto bg-[rgba(2,4,8,0.82)] px-4 py-5 backdrop-blur-xl sm:px-6 sm:py-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <div className="flex min-h-full items-center justify-center">
            <MotionDiv
              className="relative w-full max-w-[64rem] overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,14,22,0.98),rgba(5,8,13,0.97))] shadow-[0_40px_140px_rgba(0,0,0,0.54)]"
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 12 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(105,171,255,0.16),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_24%)]" />
              <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              <button
                type="button"
                onClick={handleClose}
                className="absolute right-4 top-4 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-black/45 text-white/82 transition-colors duration-300 hover:border-white/18 hover:bg-black/58 hover:text-white"
                aria-label="Close video viewer"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>

              <div className="relative p-3 sm:p-4">
                <div className="relative flex h-[min(74dvh,42rem)] items-center justify-center overflow-hidden rounded-[1.6rem] border border-white/10 bg-[linear-gradient(180deg,rgba(7,10,16,0.92),rgba(4,6,10,0.98))]">
                  <video
                    ref={videoRef}
                    src={videoSrc}
                    poster={posterSrc}
                    controls
                    playsInline
                    muted
                    preload="metadata"
                    className="max-h-full max-w-full object-contain"
                    onEnded={() => setHasEnded(true)}
                  />

                  <AnimatePresence>
                    {isIntroVisible ? (
                      <MotionDiv
                        className="absolute inset-0 z-20 flex items-center justify-center bg-[rgba(5,8,14,0.66)] backdrop-blur-md"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <div className="flex flex-col items-center gap-5 px-8 text-center">
                          <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                            <MotionDiv
                              className="absolute inset-0 rounded-full border border-sky-200/40"
                              animate={{ scale: [1, 1.16], opacity: [0.68, 0] }}
                              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
                            />
                            <MotionDiv
                              className="absolute inset-3 rounded-full border border-white/10"
                              animate={{ scale: [1, 1.08], opacity: [0.4, 0.08, 0.4] }}
                              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                            />
                            <svg className="relative h-9 w-9 text-white/88" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M8.5 7.5v9l7-4.5-7-4.5Z" />
                            </svg>
                          </div>
                          <div className="space-y-2">
                            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/42">
                              {videoIntroLabel}
                            </p>
                            <p className="max-w-md text-lg font-medium tracking-[-0.04em] text-white/88">
                              {videoIntroText}
                            </p>
                          </div>
                        </div>
                      </MotionDiv>
                    ) : null}
                  </AnimatePresence>

                  <AnimatePresence>
                    {hasEnded ? (
                      <MotionDiv
                        className="absolute inset-0 z-20 flex items-end bg-[linear-gradient(180deg,rgba(5,8,14,0.08),rgba(5,8,14,0.72))]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <div className="w-full p-4 sm:p-6">
                          <div className="rounded-[1.6rem] border border-white/10 bg-[rgba(6,10,16,0.84)] p-5 backdrop-blur-xl sm:p-6">
                            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                              <div className="max-w-xl space-y-2">
                                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/42">
                                  3D motion complete
                                </p>
                                <p className="text-2xl font-semibold tracking-[-0.06em] text-white/92">
                                  {videoOutroTitle}
                                </p>
                                <p className="text-sm leading-7 text-white/52 sm:text-[0.98rem]">
                                  {videoOutroDescription}
                                </p>
                              </div>

                              <div className="flex flex-col gap-3 sm:flex-row">
                                <RobotArchitectureButton
                                  onClick={handleReplay}
                                  label={videoButtonLabel}
                                  backgroundImage={posterSrc}
                                />
                                <button
                                  type="button"
                                  onClick={handleClose}
                                  className="inline-flex h-12 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-6 text-[15px] font-semibold tracking-[-0.03em] text-white/84 transition-colors duration-300 hover:border-white/18 hover:bg-white/[0.07]"
                                >
                                  Close Viewer
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </MotionDiv>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>
            </MotionDiv>
          </div>
        </MotionDiv>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
