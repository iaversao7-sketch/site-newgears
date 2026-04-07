import robotModelSrc from '../../../../assets/robot.glb';
import robotStageBackground from '../../../../assets/robot_section_bg.png';

const robot3DWithBackground = '/robot-assets/home-robot-preview.png';
const robot3DWithoutBackground = '/robot-assets/home-robot-render.png';
const robot3DVideo = '/robot-assets/home-robot-motion.mp4';

export const robotSectionContent = {
  eyebrow: 'OUR ROBOT',
  title: 'Built for competition. Engineered for precision.',
  description:
    'New Gears develops competition-ready robotics systems designed for control, speed, reliability, and performance under pressure.',
  showcase: {
    label: 'Competition Platform',
    title: 'A complete machine built to stay readable, fast, and dependable in motion.',
    description:
      'Our robot is treated as an integrated system where mechanics, electronics, and control logic are designed together so every subsystem supports confident performance on the field.',
    imageSrc: '',
    imageAlt: 'New Gears competition robot',
    imageCaption: 'Interactive stage prepared with the current 3D render and animated motion study.',
    stageBackdropSrc: robotStageBackground,
    renderSrc: robot3DWithoutBackground,
    renderAlt: 'New Gears 3D robot render',
    modelSrc: robotModelSrc,
    previewSrc: robot3DWithBackground,
    previewAlt: 'New Gears 3D robot preview',
    videoSrc: robot3DVideo,
    videoPosterSrc: robot3DWithBackground,
    architectureCard: {
      headline: 'See how every\nsubsystem works\nas one machine.',
      buttonLabel: 'Full Architecture',
      href: '/robot',
    },
    stageViews: [
      {
        id: 'photo',
        label: 'Photo',
        eyebrow: 'Official robot photo',
        title: 'Official robot photo',
        description:
          'Official still of the current robot used as the clearest static reference for presentation and review.',
        meta: 'Official still',
        mediaBadge: 'Official robot photo',
        mediaDescription:
          'Use the official photo for the clearest static read, then watch the video to understand motion, posture, and mechanism behavior.',
        mediaNote:
          'The still is official. For movement, proportions in action, and a more complete read of the machine, use the video reference below.',
      },
      {
        id: 'viewer',
        label: '3D Viewer',
        eyebrow: 'Interactive AI viewer',
        title: 'Interactive 3D viewer',
        description:
          'Explore the robot model in a manipulable 3D view with orbit and zoom for a broader angle-by-angle inspection.',
        meta: 'AI reference',
        mediaBadge: 'Interactive 3D viewer',
        mediaDescription:
          'AI can introduce geometry and proportion mistakes, so the motion video remains the more reliable reference.',
        mediaNote:
          'Use the 3D viewer for angle exploration, but rely on the video when you need the most trustworthy motion reference.',
      },
    ],
    videoButtonLabel: 'Watch 3D Motion',
    videoIntroLabel: '3D motion study',
    videoIntroText: 'Preparing the 3D playback before the motion sequence begins.',
    videoOutroTitle: 'Playback complete.',
    videoOutroDescription:
      'Replay the robot motion study or close the viewer and continue exploring the architecture.',
  },
  systems: [
    {
      id: '01',
      title: 'Mobility',
      description:
        'Stable and efficient movement calibrated for traction, acceleration, and composure during fast transitions.',
    },
    {
      id: '02',
      title: 'Sensing',
      description:
        'Perception layers prepared to read field context, robot state, and dynamic conditions with clarity.',
    },
    {
      id: '03',
      title: 'Manipulation',
      description:
        'Purpose-built mechanisms designed for repeatable action, clean control, and dependable cycle execution.',
    },
    {
      id: '04',
      title: 'Intelligence',
      description:
        'Decision-making and control logic structured to transform data into confident responses under pressure.',
    },
  ],
  cta: {
    label: 'See Full Architecture',
    href: '/robot',
    description:
      'A closer look at the platform architecture, subsystem logic, and the engineering decisions behind it.',
  },
};
