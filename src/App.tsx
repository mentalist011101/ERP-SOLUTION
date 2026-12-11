import { MotionConfig } from 'motion/react'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Strip } from './components/Strip'
import { FeatureTabs } from './components/FeatureTabs'
import { MultiErp } from './components/MultiErp'
import { Audience, Cta, Faq, Footer, Process } from './components/Closing'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Strip />
        <FeatureTabs />
        <MultiErp />
        <Audience />
        <Process />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </MotionConfig>
  )
}
