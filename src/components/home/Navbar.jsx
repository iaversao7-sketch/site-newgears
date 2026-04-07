import { useState } from 'react'

function getCurrentPath() {
  if (typeof window === 'undefined') {
    return '/'
  }

  const normalizedPath = window.location.pathname.replace(/\/+$/, '')

  return normalizedPath || '/'
}

function getNavLinkClass(isActive) {
  return [
    'font-semibold tracking-[-0.07em] transition-colors duration-200',
    isActive ? 'text-white' : 'text-neutral-300 hover:text-white',
  ].join(' ')
}

export default function Navbar() {
  const currentPath = getCurrentPath()
  const isGalleryPath = currentPath === '/gallery' || currentPath === '/photos'
  const [showTranslateNote, setShowTranslateNote] = useState(false)

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4">
      <div className="flex items-center justify-between pl-4 pr-3 py-2.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 shadow-lg">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <img src="/logo-new-removebg.png" alt="New Gears Logo" className="h-9 w-9 object-contain" />
          <span className="text-white font-semibold text-[17px] tracking-[-0.07em] hidden sm:block">NEW GEARS</span>
        </a>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-[15px]">
          <a href="/gallery" className={getNavLinkClass(isGalleryPath)}>Gallery</a>
          <a href="/robot" className={getNavLinkClass(currentPath === '/robot')}>Robot</a>
          <a href="/#sponsors" className={getNavLinkClass(false)}>Sponsors</a>
        </div>

        {/* Right side: Lang + CTA */}
        <div className="flex items-center gap-6">
          {/* EN | PT */}
          <div className="relative hidden sm:flex items-center gap-2 text-[14px] font-semibold tracking-[-0.07em] text-neutral-400">
            <button
              type="button"
              aria-pressed="true"
              className="text-white transition-colors hover:text-white"
              onClick={() => setShowTranslateNote(false)}
            >
              EN
            </button>
            <span className="text-neutral-600">|</span>
            <button
              type="button"
              aria-expanded={showTranslateNote}
              className="transition-colors hover:text-white"
              onClick={() => setShowTranslateNote((isVisible) => !isVisible)}
            >
              PT
            </button>

            {showTranslateNote && (
              <div
                role="status"
                className="absolute right-0 top-[calc(100%+0.75rem)] z-20 w-72 rounded-2xl border border-cyan-200/15 bg-[#0b0f17]/95 p-4 text-left shadow-[0_20px_50px_rgba(0,0,0,0.45)] ring-1 ring-white/5 backdrop-blur-xl"
              >
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-[0.62rem] font-bold uppercase tracking-[0.28em] text-cyan-200/80">
                    Translation
                  </span>
                  <button
                    type="button"
                    aria-label="Close translation note"
                    className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-white/35 transition-colors hover:text-white"
                    onClick={() => setShowTranslateNote(false)}
                  >
                    Close
                  </button>
                </div>
                <p className="text-[0.82rem] font-semibold leading-5 tracking-[-0.04em] text-white/88">
                  Portuguese is coming soon. For now, use Google Translate in your browser and choose Portuguese for the smoothest read.
                </p>
              </div>
            )}
          </div>
          
          <a href="/#partner" className="px-5 py-2.5 bg-white text-black text-[15px] font-semibold tracking-[-0.07em] rounded-full cursor-pointer hover:bg-neutral-200 transition-colors">
            Partner With Us
          </a>
        </div>
      </div>
    </nav>
  )
}
