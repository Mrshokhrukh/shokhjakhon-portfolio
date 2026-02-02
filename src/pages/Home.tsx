import React from 'react'
import ArchitectureCreed from '../components/common/ArchitectureCreed'
import Archives from '../components/common/Archives'
import BigManifestoSection from '../components/common/BigManifestoSection'
import CaseStudy from '../components/common/CaseStudy'
import Insights from '../components/common/Insights'
import Manifesto from '../components/common/Manifesto'
import DataManifest from '../components/DataManifest'
import ServicePriceSection from '../components/PriceSection'
import ServicesCommon from '../components/common/ServicesCommon'
import SkillsGalaxy from '../components/SkillsGalaxyCycle'
import SkillsGalaxyHoverableBubbles from '../components/SkillsGalaxyHoverableBubbles'
import SkillsGalaxyMatrix from '../components/common/SkillsMatrix'
import AboutCreator from '../components/AboutSection'
import Hero from '../components/Hero'
import StepsOneByOne from '../components/StepsOneByOneUI'
import WorksCarousel from '../components/WorksCarouselScrollBased'
import Contact from '../components/Contact'
import LogoMarquee from '../components/common/LogoMarquee'
import ProjectGallery from '../components/common/ProjectGallery'
import ProjectSpotlight from '../components/ProjectSpotlight'
import TimelineMissionTracker from '../components/common/TimelineMissionTracker'

const Home = () => {
  return (
    <div>
      <ArchitectureCreed />
      <Archives />
      <BigManifestoSection />
      <CaseStudy />
      <Insights />
      <Manifesto />
      <DataManifest />
      <ServicePriceSection />
      <ServicesCommon />
      <LogoMarquee />
      <TimelineMissionTracker />

      <ProjectGallery />
      <ProjectSpotlight />

      <WorksCarousel />
      <SkillsGalaxy />
      <SkillsGalaxyHoverableBubbles />
      <SkillsGalaxyMatrix />
      <AboutCreator />
      <Hero />
      <StepsOneByOne />
      <Contact />
    </div>
  )
}

export default Home