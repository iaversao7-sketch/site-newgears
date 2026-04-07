export default function Hero() {
  return (
    <section className="relative flex-1 flex flex-col items-center justify-center px-4 pt-48 pb-20 z-10 w-full min-h-screen">
      
      {/* 3D Logo */}
      <div className="relative mb-4">
        <img 
          src="/logo_3d-removebg.png" 
          alt="New Gears 3D Logo" 
          className="relative w-64 h-64 md:w-96 md:h-96 object-contain"
        />
      </div>

      {/* Headline */}
      <h1 className="max-w-4xl text-center text-4xl md:text-5xl lg:text-5xl font-semibold tracking-[-0.07em] text-white mb-6 leading-[1.1]">
        See how robotics works.<br />
        Design it. Build it. Compete with it.
      </h1>

      {/* Paragraph */}
      <p className="max-w-2xl text-center text-base md:text-lg text-neutral-400 mb-10 leading-[1.7] font-normal">
        New Gears is an international robotics team building intelligent systems<br className="hidden md:block" />
        through engineering, iteration, and competition.
      </p>

      {/* CTA Button */}
      <div className="flex items-center justify-center">
        <a href="#explore" className="group flex items-center justify-between gap-4 pl-6 pr-2 py-2 bg-white text-black rounded-full hover:bg-neutral-200 transition-colors">
          <span className="text-[15px] font-medium tracking-tight">Explore New Gears</span>
          <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white">
            <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </a>
      </div>
      
    </section>
  )
}
