import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { lazy, Suspense, useEffect, useState } from 'react';
import RobotVideoButton from './RobotVideoButton';
import RobotViewerModal from './RobotViewerModal';
import RobotVideoModal from './RobotVideoModal';
import RobotViewSelector from './RobotViewSelector';

const RobotModelViewer = lazy(() => import('./RobotModelViewer'));

export default function RobotSignalDisplay({ showcase }) {
  const MotionDiv = motion.div;
  const MotionImg = motion.img;
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [selectedView, setSelectedView] = useState(showcase.stageViews?.[0]?.id ?? 'photo');

  const stageBackdrop = showcase.stageBackdropSrc ?? showcase.previewSrc;
  const currentView =
    showcase.stageViews?.find((view) => view.id === selectedView) ?? showcase.stageViews?.[0];
  const maskImage = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, white, transparent 72%)`;

  useEffect(() => {
    function handleRobotViewChange(event) {
      if (event.detail === 'photo' || event.detail === 'viewer') {
        setSelectedView(event.detail);
      }
    }

    window.addEventListener('newgears:set-robot-view', handleRobotViewChange);

    return () => {
      window.removeEventListener('newgears:set-robot-view', handleRobotViewChange);
    };
  }, []);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();

    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <>
      <div className="relative h-full min-h-[35rem] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(7,10,17,0.98),rgba(4,7,12,0.98))] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_44px_120px_rgba(0,0,0,0.48)] lg:min-h-[52rem]">
        <div
          className="group relative flex h-full min-h-[35rem] w-full overflow-hidden rounded-[2rem] lg:min-h-[52rem]"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <img
            src={stageBackdrop}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.58]"
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,13,0.18),rgba(5,8,13,0.6)_42%,rgba(5,8,13,0.88)_100%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(147,199,255,0.18),transparent_28%),radial-gradient(circle_at_86%_18%,rgba(255,255,255,0.06),transparent_20%),radial-gradient(circle_at_18%_82%,rgba(84,163,255,0.1),transparent_22%)]" />
          <div className="pointer-events-none absolute inset-x-10 top-[52%] h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
          <div className="pointer-events-none absolute left-1/2 top-8 h-[72%] w-px -translate-x-1/2 bg-gradient-to-b from-white/12 via-white/5 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.025)_0px,rgba(255,255,255,0.025)_1px,transparent_1px,transparent_88px)] opacity-30" />

          <MotionDiv
            className="absolute inset-x-6 top-16 z-10 rounded-[1.55rem] border border-white/10 bg-[linear-gradient(180deg,rgba(8,12,19,0.74),rgba(5,8,13,0.56))] px-5 py-4 shadow-[0_18px_40px_rgba(0,0,0,0.2)] backdrop-blur-md"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="flex items-start justify-between gap-5">
              <div className="max-w-[23rem]">
                <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white/42">
                  {currentView?.eyebrow}
                </span>
                <h4 className="mt-3 text-[1.08rem] font-semibold tracking-[-0.05em] text-white/92 sm:text-[1.18rem]">
                  {currentView?.title}
                </h4>
                <p className="mt-2 text-sm leading-6 text-white/52">
                  {currentView?.description}
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white/38">
                <span className="h-2 w-2 rounded-full bg-sky-200/70 shadow-[0_0_18px_rgba(125,211,252,0.62)]" />
                {currentView?.meta}
              </span>
            </div>
          </MotionDiv>

          <MotionDiv
            className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${isHovering ? 'opacity-100' : 'opacity-0'}`}
            style={{
              background:
                'linear-gradient(135deg, rgba(84,206,255,0.2) 0%, rgba(114,117,255,0.12) 35%, rgba(255,255,255,0.06) 100%)',
              maskImage,
              WebkitMaskImage: maskImage,
            }}
          />

          <div className="pointer-events-none absolute left-1/2 top-[56%] h-24 w-[72%] max-w-[22rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(120,184,255,0.28),rgba(120,184,255,0.06)_42%,transparent_72%)] blur-[28px]" />

          {selectedView === 'photo' ? (
            <MotionImg
              src={showcase.renderSrc}
              alt={showcase.renderAlt}
              className="pointer-events-none absolute left-1/2 top-[26.5%] z-10 w-[68%] max-w-[26rem] -translate-x-1/2 drop-shadow-[0_34px_82px_rgba(0,0,0,0.58)] lg:top-[25.5%] lg:w-[66%] lg:max-w-[25rem]"
              animate={{ y: [0, -10, 0], rotate: [0, 0.8, -0.8, 0] }}
              transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          ) : (
            <div className="absolute left-1/2 top-[28%] z-10 w-[76%] max-w-[29rem] -translate-x-1/2">
              <Suspense
                fallback={
                  <div className="flex h-[18rem] items-center justify-center rounded-[1.9rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,14,22,0.92),rgba(6,9,15,0.95))] text-center">
                    <div>
                      <p className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-white/40">
                        Loading Viewer
                      </p>
                      <p className="mt-3 text-sm leading-6 text-white/58">
                        Preparing the interactive 3D stage.
                      </p>
                    </div>
                  </div>
                }
              >
                <RobotModelViewer
                  modelSrc={showcase.modelSrc}
                  posterSrc={showcase.previewSrc}
                  alt="Interactive New Gears robot 3D viewer"
                  onOpenStudio={() => setIsViewerOpen(true)}
                />
              </Suspense>
            </div>
          )}

          <div className="absolute inset-x-6 bottom-6 z-20 rounded-[1.55rem] border border-white/10 bg-[linear-gradient(180deg,rgba(8,12,18,0.84),rgba(5,8,13,0.92))] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl">
            <div className="absolute right-5 top-5 z-30">
              <RobotViewSelector
                options={showcase.stageViews}
                selectedId={selectedView}
                onSelect={setSelectedView}
              />
            </div>

            <div className="flex flex-col gap-5">
              <div className="max-w-none space-y-3 pr-[11.5rem]">
                <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-white/42">
                  {currentView?.mediaBadge}
                </span>
                <p className="text-balance text-[1rem] font-medium tracking-[-0.04em] text-white/86 sm:text-[1.14rem]">
                  {currentView?.mediaDescription}
                </p>
                <p className="text-sm leading-7 text-white/42">
                  {currentView?.mediaNote}
                </p>
              </div>

              <RobotVideoButton
                onClick={() => setIsVideoOpen(true)}
                label={showcase.videoButtonLabel}
                previewSrc={showcase.previewSrc}
                previewAlt={showcase.previewAlt}
                className="w-full max-w-none sm:max-w-[24rem]"
              />
            </div>
          </div>
        </div>
      </div>

      <RobotVideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoSrc={showcase.videoSrc}
        posterSrc={showcase.videoPosterSrc}
        videoButtonLabel={showcase.videoButtonLabel}
        videoIntroLabel={showcase.videoIntroLabel}
        videoIntroText={showcase.videoIntroText}
        videoOutroTitle={showcase.videoOutroTitle}
        videoOutroDescription={showcase.videoOutroDescription}
      />

      <RobotViewerModal
        isOpen={isViewerOpen}
        onClose={() => setIsViewerOpen(false)}
        modelSrc={showcase.modelSrc}
        posterSrc={showcase.previewSrc}
        alt="Interactive New Gears robot 3D viewer in large mode"
      />
    </>
  );
}
