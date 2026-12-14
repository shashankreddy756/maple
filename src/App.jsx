import { lazy, Suspense } from 'react'
import useLenis from './hooks/useLenis'
import Preloader from './components/layout/Preloader'
import ScrollProgress from './components/layout/ScrollProgress'
import CustomCursor from './components/layout/CustomCursor'
import Navbar from './components/layout/Navbar'
import WhatsAppButton from './components/layout/WhatsAppButton'
import CommandPalette from './components/layout/CommandPalette'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Marquee from './components/sections/Marquee'
import LeafDivider from './components/ui/LeafDivider'

// Below-the-fold sections are code-split to keep the initial bundle lean.
const Services = lazy(() => import('./components/sections/Services'))
const Gallery = lazy(() => import('./components/sections/Gallery'))
const BeforeAfter = lazy(() => import('./components/sections/BeforeAfter'))
const WhyChoose = lazy(() => import('./components/sections/WhyChoose'))
const Process = lazy(() => import('./components/sections/Process'))
const PlantQuiz = lazy(() => import('./components/sections/PlantQuiz'))
const Estimator = lazy(() => import('./components/sections/Estimator'))
const Gifting = lazy(() => import('./components/sections/Gifting'))
const About = lazy(() => import('./components/sections/About'))
const Testimonials = lazy(() => import('./components/sections/Testimonials'))
const SocialFeed = lazy(() => import('./components/sections/SocialFeed'))
const FAQ = lazy(() => import('./components/sections/FAQ'))
const Contact = lazy(() => import('./components/sections/Contact'))

const Fallback = () => <div className="h-screen animate-pulse bg-brand/5" aria-hidden="true" />

export default function App() {
  useLenis()
  return (
    <>
      <a href="#services" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-white">
        Skip to content
      </a>
      <Preloader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Suspense fallback={<Fallback />}>
          <Services />
          <Gallery />
          <BeforeAfter />
          <WhyChoose />
          <Process />
          <PlantQuiz />
          <Estimator />
          <Gifting />
          <About />
          <Testimonials />
          <div className="text-forest dark:text-forest-900" aria-hidden="true">
            <LeafDivider fill="rgb(var(--bg))" className="-mt-px" />
          </div>
          <SocialFeed />
          <FAQ />
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
      <CommandPalette />
    </>
  )
}
