import robotSectionBg from '../../../../assets/robot_section_bg.png';
import RobotBreakdown from './RobotBreakdown';
import RobotCTA from './RobotCTA';
import RobotIntro from './RobotIntro';
import { robotSectionContent } from './robotContent';
import RobotShowcase from './RobotShowcase';

export default function RobotSection() {
  return (
    <section id="robot" className="relative isolate overflow-hidden text-white">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(4, 6, 10, 0.38) 0%, rgba(4, 6, 10, 0.76) 22%, rgba(2, 4, 8, 0.92) 100%), url(${robotSectionBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(187,147,255,0.12),transparent_32%),radial-gradient(circle_at_top_right,rgba(111,220,255,0.12),transparent_28%),radial-gradient(circle_at_50%_38%,rgba(0,0,0,0.34),transparent_44%),linear-gradient(180deg,rgba(3,5,9,0)_0%,rgba(3,5,9,0.18)_25%,rgba(3,5,9,0.68)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-neutral-950 via-neutral-950/60 to-transparent" />

      <RobotIntro
        eyebrow={robotSectionContent.eyebrow}
        title={robotSectionContent.title}
        description={robotSectionContent.description}
      />
      <RobotShowcase showcase={robotSectionContent.showcase} />
      <RobotBreakdown items={robotSectionContent.systems} />
      <RobotCTA cta={robotSectionContent.cta} />
    </section>
  );
}
