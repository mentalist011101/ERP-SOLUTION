import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Strip } from './components/Strip'
import { Features, MidCta } from './components/Features'
import { Architecture } from './components/Architecture'
import { Audience, Faq, FinalCta, Footer, Steps } from './components/Closing'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Strip />
        <Features />
        <MidCta />
        <div className="h-20 md:h-28" />
        <Architecture />
        <Audience />
        <Steps />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
