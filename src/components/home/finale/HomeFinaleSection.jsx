import ctaFinalImage from '../../../../assets/cta_final_image.png';
import imageCard1 from '../../../../assets/imagem card 1.jpeg';
import imageCard2 from '../../../../assets/imagem card 2.jpeg';
import imageCard3 from '../../../../assets/imagem card 3.jpeg';
import RobotArchitectureButton from '../robot/RobotArchitectureButton';

function ContactTextLink({ label, href }) {
  const Component = href ? 'a' : 'div';

  return (
    <Component
      href={href}
      className="group inline-flex items-center text-[0.8rem] font-medium tracking-[-0.02em] text-white/60 transition duration-300 hover:text-white"
      {...(href
        ? {
            target: href.startsWith('http') ? '_blank' : undefined,
            rel: href.startsWith('http') ? 'noreferrer' : undefined,
          }
        : {})}
    >
      <span className="border-b border-transparent pb-0.5 transition duration-300 group-hover:border-white/24">
        {label}
      </span>
    </Component>
  );
}

function MeaningCard({
  image,
  index,
  title,
  meaning,
  description,
  buttonLabel,
  href,
  onClick,
  children,
}) {
  return (
    <article className="group relative h-full">
      <div className="relative flex h-full flex-col overflow-hidden rounded-[1.7rem] border border-white/10 bg-[linear-gradient(180deg,rgba(13,16,24,0.94),rgba(7,9,15,0.96))] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.28)] transition duration-500 hover:-translate-y-1 hover:border-white/14 hover:shadow-[0_32px_74px_rgba(0,0,0,0.34)]">
        <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/16 to-transparent" />

        <div className="relative aspect-square overflow-hidden rounded-[1.28rem] border border-white/8 bg-white/5">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex flex-1 flex-col px-2 pb-1.5 pt-4">
          <span
            className="text-[0.66rem] uppercase tracking-[0.28em] text-white/36"
            style={{ fontFamily: '"Pixelify Sans", ui-monospace, monospace' }}
          >
            Signal {index}
          </span>
          <h3 className="mt-2 text-[1.12rem] font-semibold tracking-[-0.05em] text-white/94">
            {title}
          </h3>
          <p className="mt-1.5 text-sm font-medium tracking-[-0.02em] text-white/70">
            {meaning}
          </p>
          <p className="mt-2.5 text-sm leading-6 text-white/48">
            {description}
          </p>

          {children ? <div className="mt-3">{children}</div> : null}

          <div className="mt-auto border-t border-white/8 pt-4">
            <RobotArchitectureButton
              variant="mono"
              label={buttonLabel}
              href={href}
              onClick={onClick}
              fullWidth
            />
          </div>
        </div>
      </div>
    </article>
  );
}

function scrollToSection(id, robotView) {
  const element = document.getElementById(id);

  if (!element) {
    return;
  }

  if (robotView) {
    window.dispatchEvent(
      new CustomEvent('newgears:set-robot-view', {
        detail: robotView,
      }),
    );
  }

  const offsetTop = element.getBoundingClientRect().top + window.scrollY - 108;

  window.scrollTo({
    top: offsetTop,
    behavior: 'smooth',
  });
}

export default function HomeFinaleSection() {
  return (
    <section id="contact" className="relative z-10 -mt-20 overflow-hidden pb-24 text-white md:-mt-28">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(5,7,12,0.16) 0%, rgba(5,7,12,0.76) 28%, rgba(4,5,8,0.96) 100%), url(${ctaFinalImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 42%',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,171,106,0.22),transparent_26%),radial-gradient(circle_at_top_right,rgba(118,188,255,0.18),transparent_24%),radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.05),transparent_18%),linear-gradient(180deg,rgba(3,5,9,0)_0%,rgba(3,5,9,0.22)_24%,rgba(3,5,9,0.86)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#050608] via-[#050608]/70 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 md:pt-40">
        <div className="max-w-4xl">
          <span
            className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.045] px-4 py-1.5 text-[0.72rem] uppercase tracking-[0.3em] text-white/46 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
            style={{ fontFamily: '"Pixelify Sans", ui-monospace, monospace' }}
          >
            Headline
          </span>

          <h2 className="mt-7 max-w-4xl text-4xl font-semibold tracking-[-0.08em] text-white/96 sm:text-5xl lg:text-[5.1rem] lg:leading-[0.98]">
            The best way to predict the future is to invent it.
          </h2>

          <div className="mt-10 flex flex-col gap-2">
            <span
              className="text-[0.72rem] uppercase tracking-[0.3em] text-white/42"
              style={{ fontFamily: '"Pixelify Sans", ui-monospace, monospace' }}
            >
              Attribution
            </span>
            <p className="text-lg font-medium tracking-[-0.04em] text-white/82 md:text-[1.4rem]">
              &mdash; Alan Kay
            </p>
          </div>
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          <MeaningCard
            image={imageCard1}
            index="01"
            title="Robot Section"
            meaning="The complete robot experience."
            description="Revisit the showcase, the official still and the main robot presentation."
            buttonLabel="Explore Robot"
            href="/robot"
          />

          <MeaningCard
            image={imageCard2}
            index="02"
            title="Team Photos"
            meaning="The people behind the build."
            description="Open the team photo section and see the faces that complete New Gears."
            buttonLabel="See Team Photos"
            onClick={() => scrollToSection('team')}
          />

          <MeaningCard
            image={imageCard3}
            index="03"
            title="Social & Contact"
            meaning="Social channels and direct contact."
            description="Everything in one compact contact hub."
            buttonLabel="Contact / Partnership"
            onClick={() => scrollToSection('partner')}
          >
            <div className="space-y-2 text-[0.8rem]">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <ContactTextLink label="LinkedIn" href="https://www.linkedin.com/" />
                <span className="text-white/20">/</span>
                <ContactTextLink label="Instagram" href="https://www.instagram.com/" />
                <span className="text-white/20">/</span>
                <ContactTextLink label="TikTok" href="https://www.tiktok.com/" />
              </div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <ContactTextLink label="newgearsobr@gmail.com" href="mailto:newgearsobr@gmail.com" />
                <span className="text-white/20">/</span>
                <ContactTextLink label="19 99119-1555" href="tel:+5519991191555" />
              </div>
            </div>
          </MeaningCard>
        </div>
      </div>
    </section>
  );
}
