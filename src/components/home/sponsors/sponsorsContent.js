import studioLogo from '../../../../assets/logo_studio.png';
import versisLogo from '../../../../assets/logo_versis.png';
import companyLogo from '../../../../assets/Logo Empresa.png';
import posterPartnerships from '../../../../assets/S1.png';
import posterEngineers from '../../../../assets/S2.jpeg';
import posterVisibleWork from '../../../../assets/S3.jpeg';

export const sponsorsContent = {
  hero: {
    eyebrow: 'SPONSORS',
    title: 'Back the Mission.',
    description:
      'New Gears is building high-performance robotics through engineering, discipline, and competition. We work with partners who believe in ambitious technical talent and long-term impact.',
    primaryCta: 'Partner With Us',
    secondaryCta: 'Request Sponsorship Deck',
  },
  partnersSection: {
    eyebrow: 'CURRENT PARTNERS',
    title: 'Trusted by partners who back real engineering.',
    description:
      'Our current relationships reflect trust, alignment, and a shared belief in sustained technical work.',
    note: 'Open to future partnerships.',
    logos: [
      {
        name: 'Estudio Sapo',
        logo: studioLogo,
        alt: 'Estudio Sapo logo',
      },
      {
        name: 'Versis',
        logo: versisLogo,
        alt: 'Versis logo',
      },
      {
        name: 'Partner Company',
        logo: companyLogo,
        alt: 'Partner company logo',
      },
    ],
  },
  editorial: {
    eyebrow: 'SPONSORS',
    title: 'Why partners back New Gears.',
    description: 'Three reasons organizations choose to support our work.',
    cards: [
      {
        title: 'Partnerships shaped around alignment, not tiers.',
        image: posterPartnerships,
        alt: 'Poster reading Partnerships shaped around alignment, not tiers.',
      },
      {
        title: 'Back the next generation of engineers.',
        image: posterEngineers,
        alt: 'Poster reading Back the next generation of engineers.',
      },
      {
        title: 'Support work people can actually see.',
        image: posterVisibleWork,
        alt: 'Poster reading Support work people can actually see.',
      },
    ],
    primaryCta: 'Request Sponsorship Deck',
  },
  finalCta: {
    title: "Let's build something meaningful.",
    description:
      'We partner with organizations that believe in engineering, education, and future-facing innovation.',
    primaryCta: 'Start a Partnership',
    secondaryCta: 'Contact New Gears',
  },
};
