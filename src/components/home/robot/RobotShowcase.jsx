import { useState } from 'react';
import RobotArchitectureCard from './RobotArchitectureCard';
import RobotSignalDisplay from './RobotSignalDisplay';

export default function RobotShowcase({ showcase }) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasInteractiveStage = Boolean(showcase.renderSrc && showcase.previewSrc && showcase.videoSrc);
  const hasImage = Boolean(showcase.imageSrc) && !imageFailed;

  return (
    <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] shadow-[0_40px_140px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_20.25rem]">
          <div
            id="robot-photo"
            className="relative border-b border-white/8 p-5 lg:min-h-[52rem] lg:border-r lg:border-b-0 lg:p-7"
          >
            {hasInteractiveStage ? (
              <RobotSignalDisplay showcase={showcase} />
            ) : hasImage ? (
              <div className="relative h-full overflow-hidden rounded-[1.9rem] border border-white/10 bg-black/20">
                <img
                  src={showcase.imageSrc}
                  alt={showcase.imageAlt}
                  className="h-full w-full object-cover"
                  onError={() => setImageFailed(true)}
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,transparent_10%,rgba(4,7,12,0.28)_52%,rgba(4,7,12,0.68)_100%)]" />
              </div>
            ) : (
              <RobotSignalDisplay showcase={showcase} />
            )}
          </div>

          <div className="relative flex items-center justify-center p-5 lg:min-h-[52rem] lg:p-7">
            <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <RobotArchitectureCard card={showcase.architectureCard} />
          </div>
        </div>
      </div>
    </div>
  );
}
