import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import RobotModelViewer from './RobotModelViewer';

export default function RobotViewerModal({
  isOpen,
  onClose,
  modelSrc,
  posterSrc,
  alt,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleEscape(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-[165] flex items-center justify-center bg-[rgba(3,5,10,0.82)] px-4 py-5 backdrop-blur-md sm:px-6">
      <div className="relative w-full max-w-[min(92vw,74rem)] rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(8,12,18,0.96),rgba(5,8,13,0.98))] p-4 shadow-[0_44px_120px_rgba(0,0,0,0.58)] sm:p-5">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close 3D viewer"
          className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/26 text-[1.2rem] text-white/78 transition-colors duration-200 hover:border-white/18 hover:bg-black/40 hover:text-white"
        >
          ×
        </button>

        <div className="mb-4 pr-14">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white/42">
            Interactive 3D viewer
          </span>
          <p className="mt-3 max-w-[34rem] text-sm leading-7 text-white/56">
            Rotate, zoom, and inspect the robot from every angle in a larger stage.
          </p>
        </div>

        <RobotModelViewer
          modelSrc={modelSrc}
          posterSrc={posterSrc}
          alt={alt}
          viewerHeight="min(76dvh, 44rem)"
          showExpandButton={false}
        />
      </div>
    </div>,
    document.body,
  );
}
