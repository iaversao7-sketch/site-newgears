import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import datacampLogo from '../../../assets/Datacamp_logo.jpg';
import daviBonettoPhoto from '../../../assets/Davi Bonetto - foto - card 2 , colocar em bola para encaixar perfeitamente.jpeg';
import githubLogo from '../../../assets/Logo Github.png';
import joaoCarvalhoPhoto from '../../../assets/foto_carvalho_gay.png';
import harvardLogo from '../../../assets/Harvard_Logo2.png';
import linkedinLogo from '../../../assets/Linkedin Logo.png';
import stanfordLogo from '../../../assets/Stanford_Logo.png';

gsap.registerPlugin(ScrollTrigger);

const teamData = [
  {
    id: 1,
    name: "[MEMBER_1_NAME]",
    role: "[MEMBER_1_ROLE]",
    description: "[MEMBER_1_DESCRIPTION]",
    image: "/logo-new.jpg", // placeholder
    tags: ['Engineer', 'Core Team'],
    accentColor: "rgba(0, 240, 255, 0.8)", // ice blue
  },
  {
    id: 2,
    name: "Davi Bonetto",
    role: "AI & Robotics Engineer",
    description:
      "Trained in robotics and AI, with coursework at Harvard CS50X & CS50AI, Stanford CS229, CS230, CS234, CS336, CS224N and DataCamp Associate AI Engineer for Developers. He develops intelligent systems at the intersection of hardware and software, and has published arXiv research in adversarial ML and computational biology.",
    image: daviBonettoPhoto,
    imageClassName: "w-full h-full rounded-full object-cover object-center opacity-100",
    imageFrameClassName: "w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border border-white/18 bg-black p-1 shadow-2xl relative",
    panelClassName: "bg-black",
    highContrast: true,
    authorCard: true,
    tags: ['AI', 'Engineer', 'Researcher', 'Core Team'],
    accentColor: "rgba(125, 211, 252, 0.8)", // icy blue
  },
  {
    id: 3,
    name: "Jo\u00E3o Pedro Vilela de Carvalho",
    role: "Electrical Engineer",
    description:
      "Trained in Arduino, he has a strong foundation in basic electronics, programming, and projects involving sensors and actuators. He works on automated systems and microcontroller integration, and also brings experience in 3D printing for prototyping and practical technology solutions.",
    image: joaoCarvalhoPhoto,
    imageClassName: "w-full h-full object-cover opacity-100",
    panelClassName: "bg-[linear-gradient(135deg,rgba(28,16,42,0.95),rgba(17,10,30,0.97)_46%,rgba(10,8,18,0.99)_100%)]",
    highContrast: true,
    tags: ['Communicative', 'Quick Thinking', 'High Expertise'],
    accentColor: "rgba(217, 70, 239, 0.8)", // prism magenta
  },
  {
    id: 4,
    name: "[MEMBER_4_NAME]",
    role: "[MEMBER_4_ROLE]",
    description: "[MEMBER_4_DESCRIPTION]",
    image: "/logo-new.jpg", // placeholder
    tags: ['Engineer', 'Core Team'],
    accentColor: "rgba(6, 182, 212, 0.8)", // cyan glow
  }
];

const CredentialBadge = ({ logo, label, logoClassName = '' }) => (
  <span className="mx-0.5 inline-flex translate-y-[0.12em] items-center gap-1.5 rounded-[0.48rem] border border-white/14 bg-white/[0.07] px-1.5 py-[0.18rem] text-[0.78em] font-semibold leading-none text-white shadow-[0_7px_18px_rgba(0,0,0,0.3)] ring-1 ring-white/5 backdrop-blur-md">
    <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-[0.38rem] bg-black/20">
      <img src={logo} alt={`${label} logo`} className={`h-full w-full object-cover ${logoClassName}`} />
    </span>
    <span>{label}</span>
  </span>
);

const DaviDescription = () => (
  <>
    Trained in robotics and AI, with coursework at{' '}
    <CredentialBadge logo={harvardLogo} label="Harvard" />{' '}
    CS50X & CS50AI,{' '}
    <CredentialBadge logo={stanfordLogo} label="Stanford" logoClassName="scale-[1.42]" />{' '}
    CS229, CS230, CS234, CS336, CS224N and{' '}
    <CredentialBadge logo={datacampLogo} label="DataCamp" logoClassName="scale-[1.36]" />{' '}
    Associate AI Engineer for Developers. He develops intelligent systems at the intersection of hardware and software, and has published arXiv research in adversarial ML and computational biology.
  </>
);

const daviSocialItems = [
  {
    href: 'https://github.com/DaviBonetto',
    ariaLabel: 'Open Davi Bonetto GitHub profile',
    tooltip: 'GitHub',
    logo: githubLogo,
    color: '#ffffff',
    tooltipBackground: '#111827',
    tooltipTextColor: '#ffffff',
    iconClassName: 'scale-[1.12] brightness-0 invert',
    hoverIconClassName: 'group-hover:brightness-0 group-hover:invert-0',
  },
  {
    href: 'https://www.linkedin.com/in/davi-bonetto-a4a795350/',
    ariaLabel: 'Open Davi Bonetto LinkedIn profile',
    tooltip: 'LinkedIn',
    logo: linkedinLogo,
    color: '#0A66C2',
    iconClassName: 'scale-[1.15]',
    hoverIconClassName: 'group-hover:brightness-0 group-hover:invert',
  },
];

const SocialTooltip = ({ items }) => (
  <ul className="mt-5 flex items-center justify-center gap-3">
    {items.map((item) => (
      <li key={item.href} className="group relative">
        <a
          href={item.href}
          aria-label={item.ariaLabel}
          className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-white/14 bg-white/[0.055] shadow-[0_12px_28px_rgba(0,0,0,0.32)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/28 hover:shadow-[0_18px_38px_rgba(0,0,0,0.42)]"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span
            className="absolute bottom-0 left-0 h-0 w-full transition-all duration-300 ease-out group-hover:h-full"
            style={{ backgroundColor: item.color }}
          />
          <img
            src={item.logo}
            alt=""
            aria-hidden="true"
            className={`relative z-10 h-6 w-6 object-contain transition-all duration-300 ease-out ${item.iconClassName ?? ''} ${item.hoverIconClassName ?? 'group-hover:brightness-0 group-hover:invert'}`}
          />
        </a>
        <span
          className="pointer-events-none absolute left-1/2 top-[calc(100%+0.45rem)] -translate-x-1/2 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-[0_10px_20px_rgba(0,0,0,0.28)] transition-all duration-300 ease-out group-hover:top-[calc(100%+0.75rem)] group-hover:opacity-100"
          style={{
            backgroundColor: item.tooltipBackground ?? (item.color === '#ffffff' ? '#111827' : item.color),
            color: item.tooltipTextColor ?? '#ffffff',
          }}
        >
          {item.tooltip}
        </span>
      </li>
    ))}
  </ul>
);

const TeamCard = ({ member, index, totalCards }) => {
  const cardRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const container = containerRef.current;
    if (!card || !container) return;

    const targetScale = 1 - (totalCards - index) * 0.05;

    // Set initial state
    gsap.set(card, {
      scale: 1,
      transformOrigin: "center top"
    });

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top center",
      end: "bottom center",
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        const scale = gsap.utils.interpolate(1, targetScale, progress);

        gsap.set(card, {
          scale: Math.max(scale, targetScale),
          transformOrigin: "center top"
        });
      }
    });

    return () => {
      trigger.kill();
    };
  }, [index, totalCards]);

  return (
    <div
      ref={containerRef}
      className="h-screen w-full flex items-center justify-center sticky top-0"
    >
      <div
        ref={cardRef}
        className="relative w-[90%] md:w-[70%] max-w-5xl md:h-[450px] min-h-[450px] rounded-3xl isolate"
        style={{
          top: `calc(-5vh + ${index * 25}px)`,
          transformOrigin: 'top'
        }}
      >
        {/* Electric Border Effect */}
        <div
          className="absolute -inset-[2px] rounded-[26px] z-[-1]"
          style={{
            background: `conic-gradient(
                from 0deg,
                transparent 0deg,
                ${member.accentColor} 60deg,
                ${member.accentColor.replace('0.8)', '0.6)')} 120deg,
                transparent 180deg,
                ${member.accentColor.replace('0.8)', '0.4)')} 240deg,
                transparent 360deg
            )`,
          }}
        />

        {/* Main Card Content */}
        <div className={`relative w-full h-full flex flex-col md:flex-row items-center justify-between rounded-3xl overflow-hidden border border-white/20 ${member.panelClassName ?? 'glass-panel'}`}>
          
          {/* Enhanced Glass reflection overlay */}
          <div className={`absolute top-0 left-0 right-0 h-[60%] pointer-events-none rounded-t-3xl ${
            member.highContrast
              ? 'bg-gradient-to-br from-white/10 via-white/[0.02] to-transparent'
              : 'bg-gradient-to-br from-white/20 via-white/5 to-transparent'
          }`} />
          
          {/* Glass shine effect */}
          <div className={`absolute top-[10px] left-[10px] right-[10px] h-[2px] rounded-sm pointer-events-none ${
            member.highContrast
              ? 'bg-gradient-to-r from-transparent via-white/35 to-transparent'
              : 'bg-gradient-to-r from-transparent via-white/60 to-transparent'
          }`} />
          
          {/* Side glass reflection */}
          <div className={`absolute top-0 left-0 w-[2px] h-full rounded-l-3xl pointer-events-none ${
            member.highContrast
              ? 'bg-gradient-to-b from-white/18 to-transparent'
              : 'bg-gradient-to-b from-white/30 to-transparent'
          }`} />

          {/* Frosted glass texture */}
          <div 
            className={`absolute inset-0 pointer-events-none rounded-3xl ${
              member.highContrast ? 'opacity-40' : 'opacity-70'
            }`}
            style={{
              backgroundImage: `
                  radial-gradient(circle at 20% 30%, rgba(255,255,255,0.1) 1px, transparent 2px),
                  radial-gradient(circle at 80% 70%, rgba(255,255,255,0.08) 1px, transparent 2px),
                  radial-gradient(circle at 40% 80%, rgba(255,255,255,0.06) 1px, transparent 2px)
              `,
              backgroundSize: '30px 30px, 25px 25px, 35px 35px',
            }}
          />

          {/* 50/50 Layout Content */}
          <div className="relative z-10 w-full h-full flex flex-col md:flex-row p-8 md:p-0">
            {/* Left side: Image */}
            <div className="w-full md:w-[40%] flex items-center justify-center border-b md:border-b-0 md:border-r border-white/10 p-6">
              <div className="flex flex-col items-center">
                <div 
                  className={member.imageFrameClassName ?? "w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden shadow-2xl relative"}
                  style={{
                    boxShadow: `0 0 30px ${member.accentColor.replace('0.8)', '0.3)')}`
                  }}
                >
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className={member.imageClassName ?? "w-full h-full object-cover mix-blend-screen opacity-90"}
                  />
                </div>

                {member.authorCard && <SocialTooltip items={daviSocialItems} />}
              </div>
            </div>

            {/* Right side: Info */}
            <div className={`w-full md:w-[60%] flex flex-col justify-center p-6 md:px-12 ${
              member.authorCard ? 'md:pt-12 md:pb-4' : ''
            }`}>
              <h3 className="font-semibold text-3xl md:text-5xl tracking-[-0.07em] text-white/95 mb-2">
                {member.name}
              </h3>
              <p className={`text-xl md:text-2xl font-medium mb-6 ${
                member.highContrast ? 'text-white/82' : 'text-white/70'
              }`}>
                {member.role}
              </p>
              <p className={`text-base md:text-lg leading-relaxed max-w-prose ${
                member.highContrast ? 'text-white/72' : 'text-white/50'
              }`}>
                {member.authorCard ? <DaviDescription /> : member.description}
              </p>

              {/* Optional minimal tech tags */}
              <div className={`${member.authorCard ? 'mt-5' : 'mt-8'} flex flex-wrap gap-3`}>
                {(member.tags ?? ['Engineer', 'Core Team']).map((tag) => (
                  <span
                    key={tag}
                    className={`px-3 py-1 text-xs font-semibold tracking-wider uppercase border rounded-full ${
                      member.highContrast
                        ? 'text-white/78 border-white/14 bg-black/18'
                        : 'text-white/60 border-white/10 bg-white/5'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default function Team() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    gsap.fromTo(container,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
        }
      }
    );
  }, []);

  return (
    <section id="team" ref={containerRef} className="relative w-full text-white pb-32">
      {/* Background Image Setup */}
      <div 
        className="absolute inset-0 pointer-events-none z-[0]"
        style={{
          backgroundImage: 'url(/gradiente_time.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed'
        }}
      />

      {/* Intro Section */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-16">
        <div className="inline-block border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 rounded-full mb-6 relative group overflow-hidden">
          <span className="text-orange-400 text-xs font-semibold tracking-widest uppercase relative z-10">
            OUR TEAM
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/20 to-orange-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
        </div>
        
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-[-0.07em] text-white/95 mb-8 max-w-3xl leading-tight">
          The Engineers Behind <span className="text-white">New Gears.</span>
        </h2>
        
        <p className="text-xl md:text-2xl text-white/60 max-w-2xl leading-relaxed">
          Four minds. One system. A shared obsession with building robots that perform under pressure.
        </p>
      </div>

      {/* Cards Section */}
      <div className="relative z-10 w-full">
        {teamData.map((member, index) => (
          <TeamCard
            key={member.id}
            member={member}
            index={index}
            totalCards={teamData.length}
          />
        ))}
      </div>
    </section>
  );
}
