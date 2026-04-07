import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import gradienteHome from '../../assets/gradiente_home.png'
import logoNew from '../../assets/logo-new-removebg-preview.png'
import heroTopBg from '../../assets/novo fundo_top.png'
import wallENameLogo from '../../assets/logo_walle_nome.png'
import resgateCam from '../../assets/resgate cam.png'
import robotSectionBg from '../../assets/robot_section_bg.png'
import systemFlowCard from '../../assets/card_system_notes-lado.png'
import seguirLinhaCam from '../../assets/seguir linha cam.png'
import visionRescueZoneView from '../../assets/boa_temporeal.png'
import visionGreenMarkerView from '../../assets/Boa (2)temporeal.png'
import visionFollowLineView from '../../assets/Boa3temporeal.png'
import visionLineFlowDiagram from '../../assets/Boa 4_diagrama.png'
import visionZoneFlowDiagram from '../../assets/Boa 5_diagrama.png'
import visionStackDiagram from '../../assets/Boa6_diagrama_mais_simples.jpeg'
import openCvLogo from '../../assets/OpenCV logo.png'
import raspberryPiLogo from '../../assets/Raspeberry PI logo.png'
import tensorflowLogo from '../../assets/Tensorflow Logo.png'
import ArduinoNanoViewer from '../components/robot-page/ArduinoNanoViewer'
import { GlassFilter } from '../components/liquid-glass'
import MobilityChassisViewer from '../components/robot-page/MobilityChassisViewer'
import RaspberryPiViewer from '../components/robot-page/RaspberryPiViewer'
import { RainbowButton } from '../components/ui/RainbowButton'
import { ShimmerButton } from '../components/ui/ShimmerButton'
import mobilityTireAsset from '../../assets/pneu.png'
import mobilityWheelAsset from '../../assets/roda.png'

const mobilityChassisModelUrl = new URL('../../assets/chassis.stl', import.meta.url).href
const rescueGripperAsset = new URL('../../assets/garra 3D.png', import.meta.url).href
const rescueVisualizationAsset = new URL(
  '../../assets/visualiza\u00e7\u00e3o.png',
  import.meta.url,
).href

const MotionParagraph = motion.p
const MotionImage = motion.img

const heroTextTransition = {
  duration: 0.88,
  ease: [0.22, 1, 0.36, 1],
}

const overviewPills = [
  'LED-stabilized line vision',
  'Pi 5 + Nano control split',
  '7x ToF + BNO055 sensing',
  'Wedge-assisted rescue system',
]

const overviewSpecs = [
  { value: '~60 FPS', label: 'Line processing' },
  { value: '85 ms', label: 'Line latency' },
  { value: '26 cm', label: 'Victim range' },
  { value: '>90%', label: 'Evacuation-zone accuracy' },
]

const overviewNotes = [
  'The lower vision stack is optimized for line stability, while the forward camera handles recognition and rescue-state decisions.',
  'Perception and actuation are intentionally split between Raspberry Pi 5 and Arduino Nano 33 BLE Rev2 to keep iteration fast and runtime behavior predictable under vibration.',
  'Custom traction, a pendulum rear axle, and wedge-based pickup logic were all designed to preserve control on uneven terrain.',
]

const electronicsLayers = [
  {
    label: 'Compute layer',
    value: 'Raspberry Pi 5 handles image processing, AI routines and system orchestration.',
  },
  {
    label: 'Real-time control layer',
    value: 'Arduino Nano 33 BLE Rev2 stays responsible for sensing cadence, actuation safety and stable low-level control.',
  },
  {
    label: 'Interfaces',
    value: 'Camera, sensor and power channels are kept modular to simplify debugging, maintenance and future subsystem swaps.',
  },
]

const mobilityPills = [
  'JX PDI 6221MG drive',
  'Custom tire profile',
  '2K silicone traction',
  'Pendulum rear axle',
]

const mobilityMicroSpecs = ['25 ±2 ShA° tire hardness', '1 drive unit / wheel']

const terrainBehaviorItems = [
  {
    label: 'Ramps',
    description: 'Maintains forward traction while keeping camera alignment stable.',
    glyph: 'ramp',
  },
  {
    label: 'Bumpers',
    description: 'Absorbs short vertical disturbance without losing chassis control.',
    glyph: 'bumper',
  },
  {
    label: 'Uneven surface',
    description: 'Rear axle movement helps preserve four-wheel ground contact.',
    glyph: 'terrain',
  },
]

const terrainFocusItems = ['Grip', 'Stability', 'Response']

const rescuePills = [
  'Wedge-assisted pickup',
  'Front-camera validation',
  'Left / right sorting logic',
  'Corner-specific unloading',
]

const rescueProcessSteps = ['Detect', 'Validate', 'Store', 'Unload']

const visionAiPills = [
  'LED-assisted lower camera',
  'Front fisheye classification',
  'HSV + contour tracking',
  'Pi 5 perception layer',
]

const visionProcessSteps = ['Detect', 'Segment', 'Classify', 'Switch']

const visionMediaOptions = [
  {
    id: 'follow-line',
    buttonLabel: 'FOLLOW LINE',
    imageSrc: visionFollowLineView,
    imageAlt: 'Processed follow-line view',
    caption:
      'Lower fisheye tracking uses HSV masks, contour filtering, and virtual-circle geometry to keep the line state readable at speed.',
  },
  {
    id: 'green-marker',
    buttonLabel: 'GREEN MARKER',
    imageSrc: visionGreenMarkerView,
    imageAlt: 'Processed green marker view',
    caption:
      'Marker frames isolate green transitions cleanly so state changes stay deterministic before the robot commits to the next branch.',
  },
  {
    id: 'rescue-zone',
    buttonLabel: 'RESCUE ZONE',
    imageSrc: visionRescueZoneView,
    imageAlt: 'Processed rescue-zone view',
    caption:
      'Front fisheye classification handles victim and rescue-zone interpretation when the task shifts from following to understanding.',
  },
]

const visionTechLogos = [
  {
    name: 'OpenCV',
    detail: 'HSV masks + contours',
    imageSrc: openCvLogo,
    imageAlt: 'OpenCV logo',
    frameClassName: 'h-[2.9rem] w-[2.9rem] p-1.5',
    imageClassName: 'scale-[1.02]',
  },
  {
    name: 'TensorFlow',
    detail: 'Keras classifier',
    imageSrc: tensorflowLogo,
    imageAlt: 'TensorFlow logo',
    frameClassName: 'h-[2.9rem] w-[2.9rem] p-1.5',
    imageClassName: 'scale-[1.02]',
  },
  {
    name: 'Raspberry Pi 5',
    detail: 'Single compute layer',
    imageSrc: raspberryPiLogo,
    imageAlt: 'Raspberry Pi logo',
    frameClassName: 'h-[2.9rem] w-[2.9rem] p-1.5',
    imageClassName: 'scale-[1.75]',
  },
]

const visionDiagramOptions = [
  {
    id: 'line-flow',
    buttonLabel: 'LINE FLOW',
    label: 'LINE + ZONE FLOW',
    tag: 'CURRENT LOGIC',
    imageSrc: visionLineFlowDiagram,
    imageAlt: 'Line following flowchart',
    caption:
      'Recovery, marker handling, and path transitions stay explicit so line-state decisions remain deterministic under pressure.',
    frameClassName: 'bg-white',
    imageClassName: 'object-contain scale-[1.08]',
  },
  {
    id: 'zone-flow',
    buttonLabel: 'ZONE FLOW',
    label: 'LINE + ZONE FLOW',
    tag: 'CURRENT LOGIC',
    imageSrc: visionZoneFlowDiagram,
    imageAlt: 'Evacuation zone flowchart',
    caption:
      'Zone entry, victim validation, deposit logic, and exit confirmation are preserved as a readable competition-safe sequence.',
    frameClassName: 'bg-white',
    imageClassName: 'object-contain scale-[1.08]',
  },
  {
    id: 'vision-stack',
    buttonLabel: 'VISION STACK',
    label: 'VISION STACK',
    tag: 'CURRENT',
    imageSrc: visionStackDiagram,
    imageAlt: 'Vision stack architecture diagram',
    caption:
      'The lower camera handles classical vision, the front camera handles classification, and Raspberry Pi 5 stays as the single decision layer for the section.',
    frameClassName:
      'bg-[radial-gradient(circle_at_top,rgba(115,223,255,0.08),transparent_32%),linear-gradient(180deg,rgba(9,12,18,0.96),rgba(6,8,12,1))]',
    imageClassName: 'object-contain scale-[1.06]',
  },
]

const visionMathEquations = [
  String.raw`M_c(u,v) = \mathbf{1}\!\left[\mathrm{HSV}(I(u,v)) \in \tau_c\right]`,
  String.raw`e_t = x_t - x_0, \qquad \Delta\theta_t = k\,e_t`,
  String.raw`\hat{y} = \arg\max_{c}\, f_{\phi}(z)`,
].map((latex) => ({
  latex,
  html: katex.renderToString(latex, {
    throwOnError: false,
    displayMode: false,
  }),
}))

function RobotTopbar() {
  return (
    <nav className="fixed left-1/2 top-3.5 z-50 w-full max-w-[62rem] -translate-x-1/2 px-4">
      <div className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-3.5 py-1 shadow-lg backdrop-blur-md">
        <a href="/" className="flex items-center gap-2">
          <img src={logoNew} alt="New Gears" className="h-7 w-7 object-contain" />
          <span
            className="hidden text-[0.88rem] font-semibold tracking-[-0.08em] text-white sm:block"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            NEW GEARS
          </span>
        </a>

        <div
          className="hidden items-center gap-1 rounded-full border border-white/8 bg-white/[0.025] p-1 md:flex"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          {[
            { href: '/', label: 'Home' },
            { href: '/photos', label: 'Photos' },
            { href: '/#sponsors', label: 'Sponsors' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-[0.64rem] uppercase tracking-[0.2em] text-white/54 transition hover:bg-white/[0.05] hover:text-white/84"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="#rescue"
            className="rounded-full bg-white px-3.5 py-1.5 text-[0.82rem] font-medium text-black transition hover:bg-neutral-200"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            Rescue System
          </a>
        </div>
      </div>
    </nav>
  )
}

function ArrowUpRightIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4.25 11.75L11.75 4.25M6 4.25H11.75V10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function RobotFinalCtaSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className="relative scroll-mt-56 overflow-hidden rounded-[2.05rem] border border-white/10 bg-[linear-gradient(180deg,rgba(11,14,21,0.94),rgba(7,9,14,0.99))] px-6 py-7 shadow-[0_24px_58px_rgba(0,0,0,0.3)] md:px-8 md:py-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(118,221,255,0.12),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(170,138,255,0.12),transparent_24%)]" />
      <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent" />

      <div className="relative grid gap-7 lg:grid-cols-[1.1fr_auto] lg:items-center">
        <div className="max-w-3xl">
          <h2
            className="text-[clamp(2rem,3.5vw,3.45rem)] font-semibold tracking-[-0.08em] text-white/96"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            See the system behind WALL-E.
          </h2>
          <p
            className="mt-4 max-w-[46rem] text-[0.98rem] leading-7 text-white/58"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            Explore the full build on GitHub or download the Technical Design Paper to review the
            architecture, perception stack, mechanics, and rescue logic in depth.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
          <ShimmerButton
            type="button"
            className="rounded-full px-7 py-3.5 text-[15px] font-medium tracking-[-0.02em]"
            shimmerColor="#96deff"
            shimmerDuration="3s"
            background="rgba(8, 10, 16, 0.96)"
            data-action="github"
          >
            Open GitHub
          </ShimmerButton>

          <RainbowButton
            type="button"
            className="h-auto rounded-[999px] px-7 py-3.5 text-[15px] font-medium tracking-[-0.02em]"
            data-action="tdp"
          >
            <span className="flex items-center gap-2">
              <span>Download TDP</span>
              <ArrowUpRightIcon className="h-[0.95rem] w-[0.95rem] text-[#0d1118]/88 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </RainbowButton>
        </div>
      </div>
    </motion.section>
  )
}

function OverviewSpec({ value, label }) {
  return (
    <div className="rounded-[1.2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,19,28,0.92),rgba(10,12,18,0.96))] px-4 py-3.5">
      <p
        className="text-[0.62rem] uppercase tracking-[0.24em] text-white/36"
        style={{ fontFamily: "'IBM Plex Mono', monospace" }}
      >
        {label}
      </p>
      <p
        className="mt-2.5 text-[1.42rem] font-semibold tracking-[-0.06em] text-white/94"
        style={{ fontFamily: "'Sora', sans-serif" }}
      >
        {value}
      </p>
    </div>
  )
}

function OverviewVisualStage() {
  return (
    <div className="relative">
      <div className="absolute inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_top,rgba(123,214,255,0.18),transparent_44%),radial-gradient(circle_at_bottom_right,rgba(164,135,255,0.16),transparent_30%)] blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.95rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,18,26,0.9),rgba(7,10,16,0.96))] px-4 pb-4 pt-5 shadow-[0_24px_52px_rgba(0,0,0,0.3)] md:px-5">
        <div className="pointer-events-none absolute inset-x-14 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        <div className="flex items-center justify-between">
          <p
            className="text-[0.6rem] uppercase tracking-[0.24em] text-white/34"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            SYSTEM OVERVIEW
          </p>
          <span
            className="rounded-full border border-white/10 px-2.5 py-1 text-[0.54rem] uppercase tracking-[0.22em] text-white/32"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            CURRENT BUILD
          </span>
        </div>

        <div className="relative mt-4 flex min-h-[14.5rem] items-center justify-center overflow-hidden rounded-[1.55rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(120,188,255,0.1),transparent_34%),linear-gradient(180deg,rgba(8,12,18,0.88),rgba(5,7,12,0.96))] md:min-h-[17rem]">
          <img
            src="/robot-assets/frankeistein-hero.png"
            alt="Current system render"
            className="relative z-10 w-full max-w-[17.5rem] object-contain drop-shadow-[0_24px_44px_rgba(0,0,0,0.42)] md:max-w-[20rem]"
          />
          <div className="pointer-events-none absolute inset-x-10 bottom-0 h-24 bg-[radial-gradient(circle_at_center,rgba(116,222,255,0.2),transparent_64%)] blur-2xl" />
          <div className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-white/10 bg-[rgba(7,10,16,0.82)] px-2.5 py-1 text-[0.5rem] uppercase tracking-[0.22em] text-white/40 backdrop-blur-md">
            Current system render
          </div>
        </div>
      </div>
    </div>
  )
}

function OverviewInfoCard({ label, tag, children }) {
  return (
    <div className="flex h-full flex-col rounded-[1.4rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,19,28,0.92),rgba(10,12,18,0.96))] p-4">
      <div className="flex items-center justify-between gap-3">
        <p
          className="text-[0.6rem] uppercase tracking-[0.24em] text-white/36"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          {label}
        </p>
        <span
          className="rounded-full border border-white/10 px-2.5 py-1 text-[0.54rem] uppercase tracking-[0.22em] text-white/30"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          {tag}
        </span>
      </div>
      {children}
    </div>
  )
}

function OverviewSystemNotesCard() {
  return (
    <OverviewInfoCard label="SYSTEM NOTES" tag="ARCHITECTURE">
      <ul
        className="mt-3 flex-1 space-y-2.5 text-[0.93rem] leading-[1.78rem] text-white/58"
        style={{ fontFamily: "'Sora', sans-serif" }}
      >
        {overviewNotes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </OverviewInfoCard>
  )
}

function OverviewFlowCard() {
  return (
    <OverviewInfoCard label="SYSTEM FLOW" tag="FLOW MAP">
      <div className="relative mt-3 flex min-h-[15.5rem] flex-1 items-center justify-center overflow-hidden rounded-[1.12rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(120,188,255,0.08),transparent_40%),linear-gradient(180deg,rgba(8,11,17,0.96),rgba(5,7,12,0.98))]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(116,222,255,0.08),transparent_68%)]" />
        <img
          src={systemFlowCard}
          alt="System flow diagram"
          className="relative h-full w-full scale-[1.18] object-contain object-center drop-shadow-[0_18px_40px_rgba(0,0,0,0.42)] md:scale-[1.24]"
        />
      </div>
    </OverviewInfoCard>
  )
}

function ElectronicsCameraCard({
  label,
  title,
  description,
  imageSrc,
  imageAlt,
  variant = 'cyan',
}) {
  const stageClass =
    variant === 'violet'
      ? 'bg-[radial-gradient(circle_at_top,rgba(166,136,255,0.16),transparent_52%),linear-gradient(180deg,rgba(10,13,20,0.94),rgba(6,8,12,0.98))]'
      : 'bg-[radial-gradient(circle_at_top,rgba(116,222,255,0.16),transparent_52%),linear-gradient(180deg,rgba(10,13,20,0.94),rgba(6,8,12,0.98))]'

  const badgeClass =
    variant === 'violet'
      ? 'border-violet-200/12 text-violet-100/48'
      : 'border-cyan-200/12 text-cyan-100/50'

  return (
    <div className="overflow-hidden rounded-[1.55rem] border border-white/10 bg-[linear-gradient(180deg,rgba(13,16,24,0.94),rgba(7,10,16,0.98))] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <div className="flex items-center justify-between gap-3">
        <p
          className="text-[0.66rem] uppercase tracking-[0.28em] text-white/36"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          {label}
        </p>
        <span
          className={`rounded-full border px-3 py-1 text-[0.58rem] uppercase tracking-[0.24em] ${badgeClass}`}
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          Photo ready
        </span>
      </div>

      <div className={`mt-4 overflow-hidden rounded-[1.2rem] border border-white/8 p-4 ${stageClass}`}>
        <div className="flex min-h-[12.25rem] items-center justify-center rounded-[1rem] border border-dashed border-white/10 bg-black/10 px-3">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="max-h-[11rem] w-full object-contain drop-shadow-[0_22px_38px_rgba(0,0,0,0.42)]"
          />
        </div>
      </div>

      <div className="mt-4">
        <p
          className="text-[0.88rem] font-medium tracking-[-0.03em] text-white/86"
          style={{ fontFamily: "'Sora', sans-serif" }}
        >
          {title}
        </p>
        <p
          className="mt-2 text-sm leading-7 text-white/56"
          style={{ fontFamily: "'Sora', sans-serif" }}
        >
          {description}
        </p>
      </div>
    </div>
  )
}

function MobilitySupportCard({
  label,
  title,
  imageSrc,
  imageAlt,
  tagText = 'SUPPORT',
  imageClassName = '',
}) {
  return (
    <div className="overflow-hidden rounded-[1.3rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,18,26,0.94),rgba(8,10,16,0.98))] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <div className="flex items-center justify-between gap-3 px-3.5 pb-2 pt-3.5">
        <p
          className="text-[0.6rem] uppercase tracking-[0.26em] text-white/36"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          {label}
        </p>
        <span
          className="rounded-full border border-[#d08a4d]/18 px-2.5 py-1 text-[0.52rem] uppercase tracking-[0.22em] text-[#d9a673]/58"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          {tagText}
        </span>
      </div>

      <div className="mx-3.5 mb-3.5 overflow-hidden rounded-[1rem] border border-white/8 bg-[radial-gradient(circle_at_top,rgba(199,134,72,0.07),transparent_28%),linear-gradient(180deg,rgba(9,12,18,0.96),rgba(6,8,12,1))]">
        <div className="flex h-[8.1rem] items-center justify-center p-3 sm:h-[8.45rem]">
          <img
            src={imageSrc}
            alt={imageAlt}
            className={`h-full w-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.34)] ${imageClassName}`}
          />
        </div>
      </div>

      <div className="px-3.5 pb-3.5">
        <p
          className="text-[0.84rem] font-medium tracking-[-0.04em] text-white/84"
          style={{ fontFamily: "'Sora', sans-serif" }}
        >
          {title}
        </p>
      </div>
    </div>
  )
}

function TerrainBehaviorGlyph({ glyph }) {
  const pathByGlyph = {
    ramp: 'M3 16 L14 16 L24 10 L37 10',
    bumper: 'M3 16 L15 16 L15 7 L25 7 L25 16 L37 16',
    terrain: 'M3 14 C8 9, 12 9, 17 14 S27 19, 32 14 S35 10, 37 11',
  }

  return (
    <div className="flex h-7 w-9 items-center justify-center rounded-[0.75rem] border border-white/10 bg-white/[0.03]">
      <svg
        viewBox="0 0 40 24"
        className="h-4 w-7"
        fill="none"
        aria-hidden="true"
      >
        <path
          d={pathByGlyph[glyph]}
          stroke="rgba(214, 228, 255, 0.52)"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

function TerrainBehaviorStrip() {
  return (
    <div className="overflow-hidden rounded-[1.3rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,18,26,0.94),rgba(8,10,16,0.98))] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <div className="px-3.5 pb-2.5 pt-3.5">
        <p
          className="text-[0.6rem] uppercase tracking-[0.26em] text-white/36"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          TERRAIN BEHAVIOR
        </p>
      </div>

      <div className="grid grid-cols-3 gap-px border-t border-white/8 bg-white/8">
        {terrainBehaviorItems.map((item) => (
          <div
            key={item.label}
            className="bg-[linear-gradient(180deg,rgba(10,14,21,0.98),rgba(7,9,14,1))] px-3 py-3.5"
          >
            <div className="flex items-center gap-2.5">
              <TerrainBehaviorGlyph glyph={item.glyph} />
              <p
                className="text-[0.58rem] uppercase tracking-[0.24em] text-white/40"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                {item.label}
              </p>
            </div>
            <p
              className="mt-3 max-w-[12rem] text-[0.76rem] leading-5 text-white/56"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function TerrainFocusGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {terrainFocusItems.map((item) => (
        <div
          key={item}
          className="flex h-[11.35rem] items-center justify-center rounded-[1.15rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,18,26,0.94),rgba(8,10,16,0.98))] px-3.5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
        >
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="h-px w-14 bg-[linear-gradient(90deg,rgba(217,166,115,0.48),rgba(255,255,255,0.04))]" />
            <p
              className="text-[1.08rem] font-medium tracking-[-0.05em] text-white/84"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              {item}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

function RescueMediaCard({
  label,
  tag,
  imageSrc,
  imageAlt,
  caption,
  className = '',
  stageHeightClass,
  stagePaddingClassName = 'p-3',
  imageClassName = '',
  imageFitClassName = 'object-contain',
}) {
  return (
    <div
      className={`flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,18,26,0.94),rgba(8,10,16,0.98))] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] ${className}`}
    >
      <div className="flex items-center justify-between gap-3 px-4 pb-2.5 pt-4">
        <p
          className="text-[0.6rem] uppercase tracking-[0.26em] text-white/36"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          {label}
        </p>
        <span
          className="rounded-full border border-[#d08a4d]/18 px-2.5 py-1 text-[0.52rem] uppercase tracking-[0.22em] text-[#d9a673]/58"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          {tag}
        </span>
      </div>

      <div
        className={`mx-4 overflow-hidden rounded-[1rem] border border-white/8 bg-[radial-gradient(circle_at_top,rgba(199,134,72,0.08),transparent_28%),linear-gradient(180deg,rgba(9,12,18,0.96),rgba(6,8,12,1))] ${caption ? '' : 'mb-4'}`}
      >
        <div className={`flex items-center justify-center ${stagePaddingClassName} ${stageHeightClass}`}>
          <img
            src={imageSrc}
            alt={imageAlt}
            className={`h-full w-full ${imageFitClassName} drop-shadow-[0_18px_36px_rgba(0,0,0,0.34)] ${imageClassName}`}
          />
        </div>
      </div>

      {caption ? (
        <p
          className="px-4 pb-4 pt-3 text-[0.78rem] leading-5 text-white/52"
          style={{ fontFamily: "'Sora', sans-serif" }}
        >
          {caption}
        </p>
      ) : null}
    </div>
  )
}

function RescueProcessStrip() {
  return (
    <div className="flex min-h-[7.2rem] items-center rounded-[1.35rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,18,26,0.94),rgba(8,10,16,0.98))] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <div className="grid w-full grid-cols-4 gap-1.5">
        {rescueProcessSteps.map((step, index) => (
          <div
            key={step}
            className="rounded-[0.95rem] border border-white/10 bg-white/[0.025] px-2 py-3 text-center"
          >
            <div className="mx-auto h-1.5 w-1.5 rounded-full bg-[#d9a673]/72" />
            <p
              className="mt-2 text-[0.6rem] tracking-[0.06em] text-white/56"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {step}
            </p>
            <p
              className="mt-2 text-[0.52rem] text-white/22"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {`0${index + 1}`}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function VisionTechChip({
  name,
  detail,
  imageSrc,
  imageAlt,
  frameClassName = 'h-10 w-10 p-2',
  imageClassName = '',
}) {
  return (
    <div className="flex items-center gap-3 rounded-[1rem] border border-white/10 bg-[linear-gradient(180deg,rgba(16,20,29,0.92),rgba(10,13,20,0.98))] px-3.5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
      <div
        className={`flex shrink-0 items-center justify-center rounded-[0.9rem] border border-white/8 bg-white/[0.04] ${frameClassName}`}
      >
        <img
          src={imageSrc}
          alt={imageAlt}
          className={`h-full w-full object-contain ${imageClassName}`}
        />
      </div>
      <div className="min-w-0">
        <p
          className="text-[0.8rem] font-medium tracking-[-0.05em] text-white/88"
          style={{ fontFamily: "'Sora', sans-serif" }}
        >
          {name}
        </p>
        <p
          className="mt-1 text-[0.58rem] uppercase tracking-[0.18em] text-white/36"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          {detail}
        </p>
      </div>
    </div>
  )
}

function VisionSupportCard({ label, tag, children, className = '' }) {
  return (
    <div
      className={`overflow-hidden rounded-[1.35rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,18,26,0.94),rgba(8,10,16,0.98))] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] ${className}`}
    >
      <div className="flex items-center justify-between gap-3 px-4 pb-2.5 pt-4">
        <p
          className="text-[0.6rem] uppercase tracking-[0.26em] text-white/36"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          {label}
        </p>
        {tag ? (
          <span
            className="rounded-full border border-cyan-200/10 px-2.5 py-1 text-[0.52rem] uppercase tracking-[0.22em] text-cyan-100/46"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            {tag}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  )
}

function PerceptionCoreBridge({ stateKey }) {
  return (
    <div className="mt-4 flex flex-1 flex-col justify-center overflow-hidden rounded-[1rem] border border-white/8 bg-[linear-gradient(180deg,rgba(12,16,24,0.98),rgba(8,11,18,1))] px-4 py-4">
      <div className="flex items-center justify-between gap-3">
        <p
          className="text-[0.58rem] uppercase tracking-[0.24em] text-cyan-100/42"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          PERCEPTION CORE
        </p>
        <div className="h-1.5 w-1.5 rounded-full bg-cyan-100/52" />
      </div>

      <div className="relative mt-3 flex flex-col items-center justify-center text-center">
        <div className="pointer-events-none absolute inset-x-6 top-[42%] h-px overflow-hidden bg-[linear-gradient(90deg,transparent,rgba(180,220,255,0.1),transparent)]">
          <motion.div
            className="h-full w-20 bg-[linear-gradient(90deg,transparent,rgba(170,224,255,0.42),rgba(188,170,255,0.24),transparent)] blur-[0.5px]"
            animate={{ x: ['-20%', '520%'] }}
            transition={{ duration: 4.8, ease: 'linear', repeat: Infinity }}
          />
        </div>

        <motion.div
          key={stateKey}
          initial={{ opacity: 0.74, scale: 0.965 }}
          animate={{ opacity: [0.82, 1, 0.84], scale: [1, 1.022, 1] }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <svg
            viewBox="0 0 184 92"
            className="h-[4.6rem] w-[11rem]"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="perception-core-stroke" x1="18" y1="20" x2="166" y2="72">
                <stop offset="0%" stopColor="rgba(183,231,255,0.82)" />
                <stop offset="58%" stopColor="rgba(146,206,255,0.92)" />
                <stop offset="100%" stopColor="rgba(184,163,255,0.74)" />
              </linearGradient>
            </defs>

            <path
              d="M22 61.5H58M126 61.5H162"
              stroke="url(#perception-core-stroke)"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.72"
            />
            <path
              d="M26 67C42 55 58 49 76 52C88 54 95 61 108 61C126 61 141 52 158 40"
              stroke="url(#perception-core-stroke)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.88"
            />
            <path
              d="M92 24V12M92 24L66 35M92 24L118 35"
              stroke="url(#perception-core-stroke)"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.8"
            />
            <circle cx="92" cy="11" r="3.5" fill="rgba(190,235,255,0.92)" />
            <circle cx="66" cy="36" r="2.9" fill="rgba(170,225,255,0.7)" />
            <circle cx="118" cy="36" r="2.9" fill="rgba(188,170,255,0.62)" />
            <rect
              x="70"
              y="36"
              width="44"
              height="29"
              rx="10"
              stroke="url(#perception-core-stroke)"
              strokeWidth="1.8"
              opacity="0.9"
            />
            <rect
              x="82.5"
              y="44"
              width="19"
              height="13"
              rx="4.5"
              stroke="rgba(198,238,255,0.86)"
              strokeWidth="1.5"
              opacity="0.86"
            />
            <path
              d="M46 28H37V37M138 28H147V37"
              stroke="rgba(197,236,255,0.55)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M46 75H37V66M138 75H147V66"
              stroke="rgba(188,170,255,0.42)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        <p
          className="mt-3 text-[0.78rem] leading-5 text-white/58"
          style={{ fontFamily: "'Sora', sans-serif" }}
        >
          OpenCV below. Classification ahead. Pi 5 in control.
        </p>

        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {['HSV', 'Classifier', 'Pi 5'].map((pill) => (
            <span
              key={pill}
              className="rounded-full border border-white/8 bg-white/[0.025] px-2.5 py-1 text-[0.56rem] uppercase tracking-[0.18em] text-white/42"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function VisionAiSection() {
  const [activeVisionView, setActiveVisionView] = useState('follow-line')
  const [activeVisionDiagram, setActiveVisionDiagram] = useState('vision-stack')
  const [isProcessedViewExpanded, setIsProcessedViewExpanded] = useState(false)
  const [isDiagramExpanded, setIsDiagramExpanded] = useState(false)
  const activeVisionItem =
    visionMediaOptions.find((item) => item.id === activeVisionView) ?? visionMediaOptions[0]
  const activeDiagramItem =
    visionDiagramOptions.find((item) => item.id === activeVisionDiagram) ?? visionDiagramOptions[0]

  return (
    <section
      id="vision-ai"
      data-robot-app="vision-ai"
      className="relative scroll-mt-56 rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,13,20,0.92),rgba(6,8,12,0.98))] p-6 shadow-[0_24px_58px_rgba(0,0,0,0.3)] md:p-6"
    >
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top_right,rgba(115,223,255,0.08),transparent_24%),radial-gradient(circle_at_18%_20%,rgba(167,137,255,0.08),transparent_24%)]" />

      <div className="relative grid gap-6 lg:grid-cols-[0.93fr_1.07fr] lg:items-stretch">
        <div className="flex h-full flex-col">
          <p
            className="text-[0.72rem] uppercase tracking-[0.28em] text-cyan-100/52"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            VISION + AI
          </p>
          <h2
            className="mt-3 max-w-2xl text-[clamp(2rem,3.55vw,3.25rem)] font-semibold tracking-[-0.08em] text-white/96"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            Classical vision, neural classification, and competition-safe perception.
          </h2>
          <p
            className="mt-4 max-w-[36rem] text-[0.94rem] leading-7 text-white/62"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            WALL-E uses a split perception pipeline across two camera roles. A centered lower
            fisheye camera, stabilized by dedicated LEDs, handles line following and marker reading
            through HSV masks, contour logic, and geometric tracking. A front fisheye camera runs
            neural classification on Raspberry Pi 5 for victim and rescue-zone decisions. The
            result is a hybrid stack that stays readable, fast, and recoverable under competition
            conditions.
          </p>

          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {visionAiPills.map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.16em] text-white/66"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                {pill}
              </span>
            ))}
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {visionTechLogos.map((item) => (
              <VisionTechChip
                key={item.name}
                name={item.name}
                detail={item.detail}
                imageSrc={item.imageSrc}
                imageAlt={item.imageAlt}
                frameClassName={item.frameClassName}
                imageClassName={item.imageClassName}
              />
            ))}
          </div>

          <div className="mt-5 grid flex-1 grid-rows-[auto_minmax(0,1fr)] gap-3">
            <div className="flex h-full min-h-[14.25rem] flex-col rounded-[1.35rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,18,26,0.94),rgba(8,10,16,0.98))] p-4">
              <div className="flex items-center justify-between gap-3">
                <p
                  className="text-[0.6rem] uppercase tracking-[0.24em] text-white/36"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  SYSTEM NOTES
                </p>
                <span
                  className="rounded-full border border-white/10 px-2.5 py-1 text-[0.52rem] uppercase tracking-[0.22em] text-white/30"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  PI 5 CONTROL
                </span>
              </div>
              <p
                className="mt-3 text-[0.88rem] leading-6 text-white/58"
                style={{ fontFamily: "'Sora', sans-serif" }}
              >
                The lower camera is optimized for line stability, while the front camera handles
                classification and rescue-state interpretation. OpenCV is used for fast geometric
                and color-based scene reading, while TensorFlow/Keras classification runs on
                Raspberry Pi 5 when the task shifts from tracking to understanding. Angled ToF
                input can help trigger earlier transitions when ramps or terrain changes reduce
                lower-camera reliability.
              </p>
            </div>

            <div className="rounded-[1.35rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,18,26,0.94),rgba(8,10,16,0.98))] p-4">
              <div className="flex items-center justify-between gap-3">
                <p
                  className="text-[0.6rem] uppercase tracking-[0.24em] text-white/36"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  PIPELINE MATH
                </p>
                <span
                  className="rounded-full border border-white/10 px-2.5 py-1 text-[0.52rem] uppercase tracking-[0.22em] text-white/30"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  OPENCV + CNN
                </span>
              </div>

              <div className="mt-3 flex min-h-[7.9rem] flex-1 rounded-[1rem] border border-white/8 bg-[linear-gradient(180deg,rgba(9,12,18,0.96),rgba(6,8,12,1))] p-4">
                <div className="space-y-2.5 text-[0.94rem] text-white/84 sm:text-[1rem]">
                  {visionMathEquations.map((equation) => (
                    <div
                      key={equation.latex}
                      className="overflow-x-auto text-left"
                      dangerouslySetInnerHTML={{ __html: equation.html }}
                    />
                  ))}
                </div>
              </div>

              <p
                className="mt-3 text-[0.8rem] leading-5 text-white/50"
                style={{ fontFamily: "'Sora', sans-serif" }}
              >
                Color masks isolate markers, steering follows line-offset error, and the classifier
                selects the most likely rescue-state class.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 lg:h-full lg:grid-rows-[minmax(0,1fr)_auto]">
          <VisionSupportCard label="PROCESSED VIEW" tag="PI 5">
            <div className="mx-4 overflow-hidden rounded-[1rem] border border-white/8 bg-[radial-gradient(circle_at_top,rgba(115,223,255,0.08),transparent_32%),linear-gradient(180deg,rgba(9,12,18,0.96),rgba(6,8,12,1))]">
              <div className="relative flex h-[14rem] items-center justify-center p-3 sm:h-[15rem] lg:h-[17rem]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeVisionItem.id}
                    src={activeVisionItem.imageSrc}
                    alt={activeVisionItem.imageAlt}
                    initial={{ opacity: 0, y: 8, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.985 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-contain"
                  />
                </AnimatePresence>
              </div>
            </div>

            <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
              <div className="flex flex-wrap items-center gap-2">
                {visionMediaOptions.map((item) => {
                  const isActive = item.id === activeVisionItem.id

                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveVisionView(item.id)}
                      className={`rounded-full border px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.18em] transition-all ${
                        isActive
                          ? 'border-cyan-200/18 bg-cyan-300/[0.08] text-cyan-50/90'
                          : 'border-white/10 bg-white/[0.03] text-white/44 hover:border-white/16 hover:text-white/72'
                      }`}
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {item.buttonLabel}
                    </button>
                  )
                })}

                <button
                  type="button"
                  onClick={() => setIsProcessedViewExpanded(true)}
                  className="ml-auto rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.18em] text-white/58 transition hover:border-white/18 hover:text-white/88"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  VIEW LARGER
                </button>
              </div>

              <p
                className="mt-3 text-[0.82rem] leading-5 text-white/52"
                style={{ fontFamily: "'Sora', sans-serif" }}
              >
                {activeVisionItem.caption}
              </p>

              <PerceptionCoreBridge stateKey={activeVisionView} />
            </div>
          </VisionSupportCard>

          <VisionSupportCard label={activeDiagramItem.label} tag={activeDiagramItem.tag} className="flex h-full flex-col">
            <div
              className={`mx-4 overflow-hidden rounded-[1rem] border border-white/8 ${activeDiagramItem.frameClassName}`}
            >
              <div className="relative flex h-[16rem] items-center justify-center overflow-hidden p-2 sm:h-[17.5rem] lg:h-[22rem] xl:h-[24rem]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeDiagramItem.id}
                    src={activeDiagramItem.imageSrc}
                    alt={activeDiagramItem.imageAlt}
                    initial={{ opacity: 0, y: 8, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.985 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full w-full ${activeDiagramItem.imageClassName}`}
                  />
                </AnimatePresence>
              </div>
            </div>

            <div className="px-4 pb-4 pt-3">
              <div className="flex flex-wrap items-center gap-2">
                {visionDiagramOptions.map((item) => {
                  const isActive = item.id === activeDiagramItem.id

                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveVisionDiagram(item.id)}
                      className={`rounded-full border px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.18em] transition-all ${
                        isActive
                          ? 'border-cyan-200/18 bg-cyan-300/[0.08] text-cyan-50/90'
                          : 'border-white/10 bg-white/[0.03] text-white/44 hover:border-white/16 hover:text-white/72'
                      }`}
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {item.buttonLabel}
                    </button>
                  )
                })}

                <button
                  type="button"
                  onClick={() => setIsDiagramExpanded(true)}
                  className="ml-auto rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.18em] text-white/58 transition hover:border-white/18 hover:text-white/88"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  VIEW LARGER
                </button>
              </div>

              <p
                className="mt-3 text-[0.82rem] leading-5 text-white/52"
                style={{ fontFamily: "'Sora', sans-serif" }}
              >
                {activeDiagramItem.caption}
              </p>
            </div>
          </VisionSupportCard>

          <div className="rounded-[1.35rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,18,26,0.94),rgba(8,10,16,0.98))] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
            <div className="grid grid-cols-4 gap-1.5">
              {visionProcessSteps.map((step, index) => (
                <div
                  key={step}
                  className="rounded-[0.95rem] border border-white/10 bg-white/[0.025] px-2 py-3 text-center"
                >
                  <div className="mx-auto h-1.5 w-1.5 rounded-full bg-cyan-200/70" />
                  <p
                    className="mt-2 text-[0.58rem] tracking-[0.06em] text-white/56"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    {step}
                  </p>
                  <p
                    className="mt-2 text-[0.52rem] text-white/22"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    {`0${index + 1}`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isProcessedViewExpanded ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/82 px-4 py-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.985 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full max-h-[92vh] w-full max-w-[86rem] flex-col overflow-hidden rounded-[1.7rem] border border-white/10 bg-[linear-gradient(180deg,rgba(12,15,23,0.98),rgba(7,9,14,1))] shadow-[0_32px_80px_rgba(0,0,0,0.44)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/8 px-5 py-4">
                <div>
                  <p
                    className="text-[0.62rem] uppercase tracking-[0.24em] text-white/36"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    PROCESSED VIEW
                  </p>
                  <p
                    className="mt-2 text-[1rem] font-medium tracking-[-0.05em] text-white/88"
                    style={{ fontFamily: "'Sora', sans-serif" }}
                  >
                    Expanded processed reference
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsProcessedViewExpanded(false)}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.18em] text-white/62 transition hover:border-white/18 hover:text-white/88"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  CLOSE
                </button>
              </div>

              <div className="flex-1 overflow-auto p-4 sm:p-5">
                <div className="flex min-h-full items-center justify-center overflow-auto rounded-[1.2rem] border border-white/8 bg-[radial-gradient(circle_at_top,rgba(115,223,255,0.08),transparent_32%),linear-gradient(180deg,rgba(9,12,18,0.96),rgba(6,8,12,1))] p-4">
                  <img
                    src={activeVisionItem.imageSrc}
                    alt={activeVisionItem.imageAlt}
                    className="block h-auto w-full min-w-[70rem] max-w-none rounded-[0.85rem]"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}

        {isDiagramExpanded ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/82 px-4 py-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.985 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full max-h-[92vh] w-full max-w-[86rem] flex-col overflow-hidden rounded-[1.7rem] border border-white/10 bg-[linear-gradient(180deg,rgba(12,15,23,0.98),rgba(7,9,14,1))] shadow-[0_32px_80px_rgba(0,0,0,0.44)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/8 px-5 py-4">
                <div>
                  <p
                    className="text-[0.62rem] uppercase tracking-[0.24em] text-white/36"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    {activeDiagramItem.label}
                  </p>
                  <p
                    className="mt-2 text-[1rem] font-medium tracking-[-0.05em] text-white/88"
                    style={{ fontFamily: "'Sora', sans-serif" }}
                  >
                    Expanded technical reference
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsDiagramExpanded(false)}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.18em] text-white/62 transition hover:border-white/18 hover:text-white/88"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  CLOSE
                </button>
              </div>

              <div className="flex-1 overflow-auto p-4 sm:p-5">
                <div
                  className={`flex min-h-full min-w-full items-center justify-center rounded-[1.2rem] border border-white/8 p-3 sm:p-4 ${activeDiagramItem.frameClassName}`}
                >
                  <img
                    src={activeDiagramItem.imageSrc}
                    alt={activeDiagramItem.imageAlt}
                    className="block h-auto w-auto max-w-none min-w-full rounded-[0.85rem]"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}

function PlaceholderPanel({
  id,
  label,
  title,
  description,
  stageTitle,
  stageNote,
  reserve,
}) {
  return (
    <section
      id={id}
      data-robot-app={id}
      className="relative min-h-[78vh] scroll-mt-56 rounded-[2.2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,13,20,0.92),rgba(6,8,12,0.98))] p-8 shadow-[0_28px_72px_rgba(0,0,0,0.32)] md:p-10"
    >
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p
            className="text-[0.72rem] uppercase tracking-[0.28em] text-cyan-100/52"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            {label}
          </p>
          <h2
            className="mt-4 max-w-xl text-[clamp(2.25rem,4.1vw,4.4rem)] font-semibold tracking-[-0.07em] text-white/96"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            {title}
          </h2>
          <p
            className="mt-5 max-w-xl text-[1.02rem] leading-8 text-white/60"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            {description}
          </p>
        </div>

        <div className="grid gap-4">
          <div className="rounded-[1.9rem] border border-white/10 bg-[linear-gradient(180deg,rgba(13,16,24,0.94),rgba(7,10,16,0.98))] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
            <div className="flex items-center justify-between gap-4">
              <p
                className="text-[0.66rem] uppercase tracking-[0.28em] text-white/36"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                {stageTitle}
              </p>
              <span
                className="rounded-full border border-white/10 px-3 py-1 text-[0.62rem] uppercase tracking-[0.24em] text-white/32"
                style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              >
                Reserved
              </span>
            </div>

            <div className="mt-6 flex min-h-[16rem] items-center justify-center rounded-[1.4rem] border border-dashed border-white/12 bg-[radial-gradient(circle_at_top,rgba(120,188,255,0.08),transparent_34%),linear-gradient(180deg,rgba(8,11,17,0.92),rgba(5,7,12,0.96))] px-8 text-center">
              <div>
                <p
                  className="text-[0.68rem] uppercase tracking-[0.28em] text-white/38"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  {reserve}
                </p>
                <p
                  className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/52"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  {stageNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Robot() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#040608] text-white">
      <GlassFilter />
      <RobotTopbar />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(3,5,9,0.76) 0%, rgba(3,5,9,0.88) 22%, rgba(3,5,9,0.98) 100%), url(${robotSectionBg}), url(${gradienteHome})`,
          backgroundSize: 'cover, cover, cover',
          backgroundPosition: 'center, center, center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(117,222,255,0.16),transparent_26%),radial-gradient(circle_at_top_right,rgba(166,136,255,0.15),transparent_22%),radial-gradient(circle_at_50%_28%,rgba(255,255,255,0.04),transparent_18%),linear-gradient(180deg,rgba(3,5,9,0.18)_0%,rgba(3,5,9,0.56)_30%,rgba(3,5,9,0.92)_100%)]" />

      <section className="relative left-1/2 z-10 w-screen -translate-x-1/2 overflow-hidden">
        <div className="relative flex min-h-[100svh] items-center justify-center px-6 sm:px-10 lg:px-14">
          <img
            src={heroTopBg}
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full scale-[1.02] object-cover object-center saturate-[1.02]"
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,7,12,0.12)_0%,rgba(4,7,12,0.03)_14%,rgba(4,7,12,0.02)_38%,rgba(4,7,12,0.09)_62%,rgba(4,7,12,0.44)_100%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.11),transparent_12%),radial-gradient(circle_at_17%_42%,rgba(255,154,99,0.1),transparent_24%),radial-gradient(circle_at_83%_34%,rgba(123,132,255,0.1),transparent_25%)]" />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <img
              src={heroTopBg}
              alt=""
              className="h-full w-full object-contain object-center"
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#040608] via-[#040608]/16 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent via-[#06080d]/12 to-[#06080d]/72" />

          <div className="relative z-10 flex min-h-[100svh] w-full flex-col items-center justify-center px-4 pb-24 pt-28 text-center sm:pb-28 sm:pt-32 lg:pb-32 lg:pt-36">
            <div className="-translate-y-[5vh]">
              <MotionParagraph
                initial={{ opacity: 0, y: 26, scale: 0.985, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={heroTextTransition}
                className="text-[clamp(4.2rem,7vw,7.4rem)] font-semibold leading-none tracking-[-0.07em] text-white"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Meet
              </MotionParagraph>
              <MotionImage
                initial={{ opacity: 0, y: 30, scale: 0.96, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{ ...heroTextTransition, delay: 0.12 }}
                src={wallENameLogo}
                alt="WALL E"
                className="mx-auto mt-2 w-full max-w-[20rem] object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.34)] sm:mt-2.5 sm:max-w-[24rem] lg:mt-3 lg:max-w-[28rem]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-40 sm:pb-44">
        <div className="space-y-8 pt-4">
          <section
            id="overview"
            data-robot-app="overview"
            className="relative scroll-mt-56 rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,13,20,0.92),rgba(6,8,12,0.98))] p-6 shadow-[0_24px_58px_rgba(0,0,0,0.3)] md:p-7"
          >
            <div className="grid gap-5 xl:grid-cols-[0.86fr_1.14fr] xl:items-start">
              <div>
                <p
                  className="text-[0.72rem] uppercase tracking-[0.28em] text-cyan-100/52"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  OVERVIEW
                </p>
                <h2
                  className="mt-3 max-w-xl text-[clamp(2.2rem,4.1vw,4.25rem)] font-semibold tracking-[-0.08em] text-white/96"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  Overview.
                </h2>
                <p
                  className="mt-4 max-w-2xl text-[0.98rem] leading-7 text-white/72"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  A Rescue Line robot built around lighting-independent vision, split
                  compute-control architecture, and terrain-stable mechanics.
                </p>
                <p
                  className="mt-5 max-w-2xl text-[0.9rem] leading-6 text-white/58"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  WALL-E was designed as a tightly integrated Rescue Line system: a
                  centered downward-facing camera with dedicated LEDs keeps line tracking stable
                  across changing light, while a front camera and on-board neural inference on
                  Raspberry Pi 5 handle victim recognition and evacuation-zone decisions. A separate
                  Arduino Nano 33 BLE Rev2 manages real-time sensing and actuation, allowing
                  perception, control, and rescue behavior to stay fast, modular, and
                  competition-safe.
                </p>

                <div className="mt-6 grid gap-2 sm:grid-cols-2">
                  {overviewPills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.16em] text-white/66"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <OverviewVisualStage />
                <div className="grid gap-3 sm:grid-cols-2">
                  {overviewSpecs.map((spec) => (
                    <OverviewSpec key={spec.label} value={spec.value} label={spec.label} />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-3 xl:grid-cols-2 xl:items-stretch">
              <OverviewSystemNotesCard />
              <OverviewFlowCard />
            </div>
          </section>

          <section
            id="electronics"
            data-robot-app="electronics"
            className="relative min-h-[82vh] scroll-mt-56 rounded-[2.4rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,13,20,0.92),rgba(6,8,12,0.98))] p-8 shadow-[0_28px_72px_rgba(0,0,0,0.32)] md:p-10"
          >
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] xl:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div>
                <p
                  className="text-[0.72rem] uppercase tracking-[0.28em] text-cyan-100/52"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  ELECTRONICS
                </p>
                <h2
                  className="mt-4 max-w-xl text-[clamp(2.4rem,4.6vw,4.8rem)] font-semibold tracking-[-0.08em] text-white/96"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  Compute, control, and power.
                </h2>
                <p
                  className="mt-6 max-w-2xl text-[1.02rem] leading-8 text-white/58"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  The electronics stack is built around a Raspberry Pi 5 for image processing and AI,
                  coordinated with a real-time microcontroller layer for sensing, actuation, and
                  competition-safe control.
                </p>

                <div className="mt-7 grid gap-3">
                  {electronicsLayers.map((layer) => (
                    <div
                      key={layer.label}
                      className="rounded-[1.35rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,18,26,0.92),rgba(9,12,18,0.96))] px-4 py-4"
                    >
                      <p
                        className="text-[0.63rem] uppercase tracking-[0.28em] text-white/36"
                        style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                      >
                        {layer.label}
                      </p>
                      <p
                        className="mt-2.5 text-[0.95rem] leading-7 text-white/58"
                        style={{ fontFamily: "'Sora', sans-serif" }}
                      >
                        {layer.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4">
                <div className="grid gap-4 xl:grid-cols-2">
                  <div className="grid gap-3">
                    <div className="flex items-center justify-between gap-4 px-1">
                      <p
                        className="text-[0.66rem] uppercase tracking-[0.28em] text-white/36"
                        style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                      >
                        Compute board
                      </p>
                      <span
                        className="rounded-full border border-cyan-200/12 px-3 py-1 text-[0.58rem] uppercase tracking-[0.24em] text-cyan-100/48"
                        style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                      >
                        Live 3D
                      </span>
                    </div>
                    <RaspberryPiViewer />
                  </div>

                  <div className="grid gap-3">
                    <div className="flex items-center justify-between gap-4 px-1">
                      <p
                        className="text-[0.66rem] uppercase tracking-[0.28em] text-white/36"
                        style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                      >
                        Control board
                      </p>
                      <span
                        className="rounded-full border border-violet-200/12 px-3 py-1 text-[0.58rem] uppercase tracking-[0.24em] text-violet-100/46"
                        style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                      >
                        Live 3D
                      </span>
                    </div>
                    <ArduinoNanoViewer />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <ElectronicsCameraCard
                    label="Vision input A"
                    title="Line-following camera"
                    description="Dedicated visual slot for the line-tracking feed and its future routing notes."
                    imageSrc={seguirLinhaCam}
                    imageAlt="Line-following camera module"
                  />
                  <ElectronicsCameraCard
                    label="Vision input B"
                    title="Rescue camera"
                    description="Dedicated visual slot for the rescue-focused feed and victim-detection framing."
                    imageSrc={resgateCam}
                    imageAlt="Rescue camera module"
                    variant="violet"
                  />
                </div>

                <div className="rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(13,16,24,0.94),rgba(7,10,16,0.98))] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p
                      className="text-[0.66rem] uppercase tracking-[0.28em] text-white/36"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      Sensor + power interfaces
                    </p>
                    <span
                      className="rounded-full border border-white/10 px-3 py-1 text-[0.58rem] uppercase tracking-[0.24em] text-white/30"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      Expandable overlay layer
                    </span>
                  </div>
                  <p
                    className="mt-3 max-w-3xl text-sm leading-7 text-white/58"
                    style={{ fontFamily: "'Sora', sans-serif" }}
                  >
                    ToF, IMU, power and signal mapping will expand here as the electronics panel gains
                    annotated overlays, cable routing and board-to-board integration notes.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {['7x ToF', 'BNO055 IMU', 'Power rails', 'Signal routing'].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.24em] text-white/46"
                        style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <VisionAiSection />

          <section
            id="mobility"
            data-robot-app="mobility"
            className="relative scroll-mt-56 rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,13,20,0.92),rgba(6,8,12,0.98))] p-6 shadow-[0_24px_58px_rgba(0,0,0,0.3)] md:p-6"
          >
            <div className="grid gap-6 lg:grid-cols-[0.94fr_1.06fr] lg:items-start">
              <div>
                <p
                  className="text-[0.72rem] uppercase tracking-[0.28em] text-cyan-100/52"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  MOBILITY
                </p>
                <h2
                  className="mt-3 max-w-xl text-[clamp(2rem,3.6vw,3.35rem)] font-semibold tracking-[-0.08em] text-white/96"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  Traction, balance, and terrain response.
                </h2>
                <p
                  className="mt-4 max-w-[35rem] text-[0.94rem] leading-7 text-white/62"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  WALL-E was built to stay controllable on ramps, bumpers, and uneven Rescue Line
                  terrain. The mobility system combines custom-cast silicone tires, a freely moving
                  rear axle, and a compact drivetrain so the chassis can keep grip, stay settled,
                  and recover cleanly when the floor stops being predictable.
                </p>

                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  {mobilityPills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.16em] text-white/66"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex min-h-[19.2rem] flex-col rounded-[1.35rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,18,26,0.94),rgba(8,10,16,0.98))] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p
                      className="text-[0.6rem] uppercase tracking-[0.24em] text-white/36"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      SYSTEM NOTES
                    </p>
                    <span
                      className="rounded-full border border-white/10 px-2.5 py-1 text-[0.54rem] uppercase tracking-[0.22em] text-white/30"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      DRIVETRAIN
                    </span>
                  </div>
                  <div className="mt-3 flex-1 space-y-4">
                    <p
                      className="text-[0.88rem] leading-6 text-white/58"
                      style={{ fontFamily: "'Sora', sans-serif" }}
                    >
                      Each wheel is driven independently to keep turning precise and the robot compact
                      in tight transitions. The self-cast tires were tuned for grip without
                      sacrificing control, while the suspended rear axle helps preserve four-wheel
                      contact across uneven surfaces.
                    </p>
                    <p
                      className="text-[0.88rem] leading-6 text-white/58"
                      style={{ fontFamily: "'Sora', sans-serif" }}
                    >
                      The chassis was planned as a stable modular base so the drivetrain, sensors,
                      and upper assemblies could stay aligned under repeated terrain changes. That
                      mechanical consistency matters because camera position, axle travel, and wheel
                      contact all affect how reliably the robot tracks, corrects, and recovers.
                    </p>
                    <p
                      className="text-[0.88rem] leading-6 text-white/58"
                      style={{ fontFamily: "'Sora', sans-serif" }}
                    >
                      This subsystem was also developed with iteration in mind: traction, axle
                      movement, and packaging were refined together so terrain handling would improve
                      without making the robot harder to assemble, maintain, or test under
                      competition conditions.
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {mobilityMicroSpecs.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full border border-[#d08a4d]/18 bg-[#d08a4d]/[0.05] px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.2em] text-[#d9a673]/68"
                        style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-3">
                <div className="flex items-center justify-between gap-4 px-1">
                  <p
                    className="text-[0.66rem] uppercase tracking-[0.28em] text-white/36"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    CURRENT CHASSIS STUDY
                  </p>
                  <span
                    className="rounded-full border border-[#d08a4d]/18 px-3 py-1 text-[0.58rem] uppercase tracking-[0.24em] text-[#d9a673]/58"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    Interactive STL
                  </span>
                </div>

                <MobilityChassisViewer
                  modelUrl={mobilityChassisModelUrl}
                  loadingTitle="Preparing chassis study"
                  loadingText="Loading the current chassis STL."
                  errorText="The chassis STL could not be rendered, but the layout remains ready."
                  bottomBadge={null}
                  canvasHeightClass="h-[15rem] sm:h-[15.75rem]"
                  targetRadius={6.25}
                  cameraPosition={[0, 2.05, 16.1]}
                  controlTarget={[0, 0.78, 0]}
                  minDistance={8}
                  maxDistance={22}
                />

                <div className="grid gap-3 sm:grid-cols-[0.96fr_1.04fr]">
                  <MobilitySupportCard
                    label="TIRE ASSET"
                    title="Tire"
                    imageSrc={mobilityTireAsset}
                    imageAlt="Custom silicone tire asset"
                    tagText="SUPPORT"
                    imageClassName="scale-[1.08]"
                  />
                  <MobilitySupportCard
                    label="WHEEL ASSET"
                    title="Wheel"
                    imageSrc={mobilityWheelAsset}
                    imageAlt="Drive wheel asset"
                    tagText="SUPPORT"
                    imageClassName="scale-[1.12]"
                  />
                </div>

                <TerrainBehaviorStrip />
                <TerrainFocusGrid />
              </div>
            </div>
          </section>

          <section
            id="rescue"
            data-robot-app="rescue"
            className="relative scroll-mt-56 rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,13,20,0.92),rgba(6,8,12,0.98))] p-6 shadow-[0_24px_58px_rgba(0,0,0,0.3)] md:p-6"
          >
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <div>
                <p
                  className="text-[0.72rem] uppercase tracking-[0.28em] text-cyan-100/52"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  RESCUE SYSTEM
                </p>
                <h2
                  className="mt-3 max-w-xl text-[clamp(2rem,3.6vw,3.35rem)] font-semibold tracking-[-0.08em] text-white/96"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  Pickup, validate, sort, deliver.
                </h2>
                <p
                  className="mt-4 max-w-[35rem] text-[0.94rem] leading-7 text-white/62"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  WALL-E’s rescue subsystem was built to collect victims from multiple pickup
                  angles, confirm their class after capture, and place them into the correct
                  storage path before unloading. The mechanism combines a front gripper, a
                  wedge-assisted pickup surface, camera-based validation, and a simple left-right
                  sorting logic designed to stay reliable under match pressure.
                </p>

                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  {rescuePills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.16em] text-white/66"
                      style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex min-h-[15.8rem] flex-col rounded-[1.35rem] border border-white/10 bg-[linear-gradient(180deg,rgba(14,18,26,0.94),rgba(8,10,16,0.98))] p-4">
                  <p
                    className="text-[0.6rem] uppercase tracking-[0.24em] text-white/36"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    SYSTEM NOTES
                  </p>
                  <p
                    className="mt-3 flex-1 text-[0.88rem] leading-6 text-white/58"
                    style={{ fontFamily: "'Sora', sans-serif" }}
                  >
                    The gripper was intentionally kept open and mechanically simple so balls can be
                    collected from different positions without adding a separate sorting machine.
                    After pickup, the front camera validates the victim class again, then the system
                    routes storage and unloading to the correct side. This reduces handling errors
                    while keeping the mechanism compact and maintainable.
                  </p>
                </div>
              </div>

              <div className="grid gap-3">
                <RescueMediaCard
                  label="GRIPPER ASSEMBLY"
                  tag="CURRENT"
                  imageSrc={rescueGripperAsset}
                  imageAlt="Current rescue gripper assembly render"
                  stageHeightClass="h-[13rem] sm:h-[13.5rem]"
                  imageFitClassName="object-contain"
                  imageClassName="scale-[1.02]"
                />

                <RescueMediaCard
                  label="ZONE RECOGNITION"
                  tag="LIVE STATE"
                  imageSrc={rescueVisualizationAsset}
                  imageAlt="Live rescue-state recognition screenshot"
                  caption="Live rescue-state recognition"
                  stageHeightClass="h-[12.2rem] sm:h-[12.7rem]"
                  stagePaddingClassName="p-1.5"
                  imageFitClassName="object-cover"
                  imageClassName="scale-[1.14] object-center"
                />

                <RescueProcessStrip />
              </div>
            </div>
          </section>

          <RobotFinalCtaSection />
        </div>
      </section>
    </main>
  )
}
