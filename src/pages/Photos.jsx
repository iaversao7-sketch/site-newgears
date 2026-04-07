import { motion } from 'framer-motion'

import quadrados from '../../assets/quadrados.png'
import astronautaImage from '../../assets/astronauta_image.jpg'
import cleanImage from '../../assets/clean_image.jpg'
import electronicsImage from '../../assets/eletronics.png'
import fotoCarvalho from '../../assets/foto_carvalho_gay.png'
import gripperImage from '../../assets/garra 3D.png'
import imageCard1 from '../../assets/imagem card 1.jpeg'
import imageCard2 from '../../assets/imagem card 2.jpeg'
import imageCard3 from '../../assets/imagem card 3.jpeg'
import wallEImage from '../../assets/imagem_robot_WALL.e.png'
import newSessionImage from '../../assets/new_session.jpeg'
import overviewImage from '../../assets/overview.png'
import rescueViewImage from '../../assets/visualização.png'
import s1Image from '../../assets/S1.png'
import s2Image from '../../assets/S2.jpeg'
import s3Image from '../../assets/S3.jpeg'
import Navbar from '../components/home/Navbar'
import HeroBackground from '../components/home/HeroBackground'
import { MasonryGrid } from '../components/photos/MasonryGrid'
import { RadialScrollGallery } from '../components/photos/RadialScrollGallery'

const MotionDiv = motion.div

const featuredPhotos = [
  {
    src: wallEImage,
    title: 'Robot Presence',
    caption: 'Main machine portrait and form.',
    tag: 'FEATURED 01',
  },
  {
    src: cleanImage,
    title: 'Workshop Light',
    caption: 'Bright build-table atmosphere.',
    tag: 'FEATURED 02',
  },
  {
    src: newSessionImage,
    title: 'Build Session',
    caption: 'Moments from testing and setup.',
    tag: 'FEATURED 03',
  },
  {
    src: astronautaImage,
    title: 'Creative Frame',
    caption: 'Experimental visual from the archive.',
    tag: 'FEATURED 04',
  },
  {
    src: fotoCarvalho,
    title: 'Team Snapshot',
    caption: 'People behind the machine.',
    tag: 'FEATURED 05',
  },
  {
    src: overviewImage,
    title: 'System View',
    caption: 'A broader look at the platform.',
    tag: 'FEATURED 06',
  },
]

const archivePhotos = [
  {
    src: imageCard1,
    title: 'Archive Detail',
    caption: 'Early composition and testing frame.',
    badge: 'PHOTO',
    aspectClass: 'aspect-[4/5]',
  },
  {
    src: imageCard2,
    title: 'Studio Pass',
    caption: 'Intermediate render and visual study.',
    badge: 'RENDER',
    aspectClass: 'aspect-[5/4]',
  },
  {
    src: imageCard3,
    title: 'Motion Cut',
    caption: 'A denser, high-contrast placeholder shot.',
    badge: 'BUILD',
    aspectClass: 'aspect-[4/6]',
  },
  {
    src: s1Image,
    title: 'Signal View',
    caption: 'Support frame from the current archive.',
    badge: 'FIELD',
    aspectClass: 'aspect-[4/3]',
  },
  {
    src: s2Image,
    title: 'Color Pass',
    caption: 'Another moment ready for final replacement.',
    badge: 'PHOTO',
    aspectClass: 'aspect-[3/4]',
  },
  {
    src: s3Image,
    title: 'Build Angle',
    caption: 'Wide placeholder from the bench line.',
    badge: 'TEAM',
    aspectClass: 'aspect-[5/4]',
  },
  {
    src: gripperImage,
    title: 'Mechanism Study',
    caption: 'Rescue hardware rendered in isolation.',
    badge: 'SYSTEM',
    aspectClass: 'aspect-[4/5]',
  },
  {
    src: rescueViewImage,
    title: 'Recognition Pass',
    caption: 'Perception snapshot from rescue logic.',
    badge: 'VISION',
    aspectClass: 'aspect-[5/3]',
  },
  {
    src: electronicsImage,
    title: 'Electronics View',
    caption: 'Support image from the technical stack.',
    badge: 'BOARD',
    aspectClass: 'aspect-[4/5]',
  },
  {
    src: wallEImage,
    title: 'Robot Frame',
    caption: 'Another robot-focused placeholder card.',
    badge: 'ROBOT',
    aspectClass: 'aspect-[4/6]',
  },
  {
    src: cleanImage,
    title: 'Bench Light',
    caption: 'Neutral frame to keep the wall balanced.',
    badge: 'PHOTO',
    aspectClass: 'aspect-[16/10]',
  },
  {
    src: newSessionImage,
    title: 'Session End',
    caption: 'A final image closing the grid rhythm.',
    badge: 'ARCHIVE',
    aspectClass: 'aspect-[4/5]',
  },
]

function FeaturedGalleryCard({ photo, index, isActive }) {
  return (
    <article className="relative h-[240px] w-[164px] overflow-hidden rounded-[28px] border border-white/12 bg-[#090b10]/90 p-3 shadow-[0_24px_64px_rgba(0,0,0,0.4)] sm:h-[280px] sm:w-[192px] md:h-[320px] md:w-[220px]">
      <div className="pointer-events-none absolute inset-x-5 top-4 h-px bg-gradient-to-r from-transparent via-orange-300/65 to-transparent" />

      <div className="relative h-full w-full overflow-hidden rounded-[22px]">
        <img
          src={photo.src}
          alt={photo.title}
          className={`h-full w-full object-cover transition-transform duration-700 ${
            isActive ? 'scale-[1.06]' : 'scale-100'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/18 to-transparent" />
      </div>

      <div className="pointer-events-none absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
        <div className="max-w-[11rem]">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-orange-100/70">
            {photo.tag}
          </p>
          <h3 className="mt-2 font-sans text-lg font-semibold tracking-[-0.07em] text-white md:text-xl">
            {photo.title}
          </h3>
          <p className="mt-1 text-sm leading-5 text-white/60">{photo.caption}</p>
        </div>

        <span className="rounded-full border border-white/12 bg-black/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.28em] text-white/50">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
    </article>
  )
}

function ArchivePhotoCard({ photo, index }) {
  return (
    <figure className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.035] p-3 shadow-[0_18px_54px_rgba(0,0,0,0.28)]">
      <div className={`relative overflow-hidden rounded-[22px] ${photo.aspectClass}`}>
        <img
          src={photo.src}
          alt={photo.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

        <div className="absolute left-4 top-4 rounded-full border border-orange-300/20 bg-black/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.28em] text-orange-100/70 backdrop-blur-md">
          {photo.badge}
        </div>

        <figcaption className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
          <div className="max-w-[16rem]">
            <h3 className="font-sans text-[1.05rem] font-semibold tracking-[-0.07em] text-white">
              {photo.title}
            </h3>
            <p className="mt-1 text-sm leading-6 text-white/62">{photo.caption}</p>
          </div>

          <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
            {String(index + 1).padStart(2, '0')}
          </span>
        </figcaption>
      </div>
    </figure>
  )
}

export default function Photos() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-neutral-950">
      <HeroBackground />

      <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${quadrados})`,
            backgroundRepeat: 'repeat',
            backgroundSize: '240px auto',
          }}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_6%,rgba(255,122,0,0.14),transparent_24%),radial-gradient(circle_at_82%_4%,rgba(110,108,255,0.12),transparent_22%),linear-gradient(180deg,rgba(10,10,10,0.15),rgba(5,5,5,0.88)_34%,#040404_100%)]" />

      <Navbar />

      <section className="relative z-10 px-4 pt-32 md:pt-36">
        <div className="mx-auto max-w-7xl">
          <MotionDiv
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.035] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl md:p-10"
          >
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/16 to-transparent" />
              <div className="absolute -left-10 top-0 h-48 w-48 rounded-full bg-orange-500/10 blur-3xl" />
              <div className="absolute right-0 top-6 h-44 w-44 rounded-full bg-violet-500/10 blur-3xl" />
            </div>

            <div className="relative">
              <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-orange-100/72">
                PHOTO GALLERY
              </p>
              <h1 className="mt-6 max-w-4xl font-sans text-[clamp(3.5rem,8vw,6.8rem)] font-semibold leading-[0.9] tracking-[-0.07em] text-white">
                Our Gallery.
              </h1>
              <p className="mt-6 max-w-3xl text-sm leading-7 text-white/70 md:text-lg md:leading-8">
                A visual archive of the team, the robot, and the work behind New Gears. The first
                section highlights six featured frames in motion, then the page opens into a denser
                gallery wall ready for the final photo set you will send later.
              </p>
            </div>
          </MotionDiv>
        </div>
      </section>

      <section className="relative z-10 px-4 pb-14 pt-10 md:pt-14">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-white/42">
                FEATURED SELECTION
              </p>
              <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.07em] text-white md:text-4xl">
                Scroll Through The Main Frames.
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-7 text-white/58 md:text-base">
              Six hero images rotate in a radial strip so the page opens with motion and focus
              before the full gallery begins.
            </p>
          </div>

          <RadialScrollGallery
            scrollDuration={2800}
            visiblePercentage={47}
            baseRadius={560}
            mobileRadius={300}
            startTrigger="top top+=56"
          >
            {(hoveredIndex) =>
              featuredPhotos.map((photo, index) => (
                <FeaturedGalleryCard
                  key={photo.tag}
                  photo={photo}
                  index={index}
                  isActive={hoveredIndex === index}
                />
              ))
            }
          </RadialScrollGallery>
        </div>
      </section>

      <section className="relative z-10 px-4 pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl rounded-[36px] border border-white/10 bg-white/[0.035] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-xl md:p-8">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-orange-100/68">
                FULL GALLERY
              </p>
              <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.07em] text-white md:text-4xl">
                More Frames, More Context.
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-7 text-white/58 md:text-base">
              A lighter masonry wall keeps the page full, premium, and easy to expand once the
              final photo batch arrives.
            </p>
          </div>

          <MasonryGrid columns={3} gap={6}>
            {archivePhotos.map((photo, index) => (
              <ArchivePhotoCard key={`${photo.title}-${index}`} photo={photo} index={index} />
            ))}
          </MasonryGrid>
        </div>
      </section>
    </main>
  )
}
