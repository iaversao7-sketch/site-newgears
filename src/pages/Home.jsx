import Navbar from '../components/home/Navbar'
import HeroBackground from '../components/home/HeroBackground'
import Hero from '../components/home/Hero'
import Team from '../components/home/Team'
import BrandBuildSection from '../components/home/finale/BrandBuildSection'
import HomeFinaleSection from '../components/home/finale/HomeFinaleSection'
import RobotSection from '../components/home/robot/RobotSection'
import SponsorsSection from '../components/home/sponsors/SponsorsSection'

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-neutral-950">
      {/* Hero layer uses absolute background */}
      <HeroBackground />
      
      {/* Content wrapper */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <Hero />
      </div>

      {/* The new Team Section continues downward */}
      <Team />
      <RobotSection />
      <SponsorsSection />
      <BrandBuildSection />
      <HomeFinaleSection />
    </main>
  )
}
