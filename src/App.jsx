import { lazy, Suspense, useEffect, useState } from 'react'
import useLenis from './hooks/useLenis'
import Preloader from './components/layout/Preloader'
import ScrollProgress from './components/layout/ScrollProgress'
import Navbar from './components/layout/Navbar'
import WhatsAppButton from './components/layout/WhatsAppButton'
import CommandPalette from './components/layout/CommandPalette'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Marquee from './components/sections/Marquee'
import ServiceDetail from './components/sections/ServiceDetail'
import LeafDivider from './components/ui/LeafDivider'

// Below-the-fold sections are code-split to keep the initial bundle lean.
const Services = lazy(() => import('./components/sections/Services'))
const Gallery = lazy(() => import('./components/sections/Gallery'))
const BeforeAfter = lazy(() => import('./components/sections/BeforeAfter'))
const WhyChoose = lazy(() => import('./components/sections/WhyChoose'))
const Process = lazy(() => import('./components/sections/Process'))
const About = lazy(() => import('./components/sections/About'))
const Testimonials = lazy(() => import('./components/sections/Testimonials'))
const SocialFeed = lazy(() => import('./components/sections/SocialFeed'))
const FAQ = lazy(() => import('./components/sections/FAQ'))
const Contact = lazy(() => import('./components/sections/Contact'))

const Fallback = () => <div className="h-screen animate-pulse bg-green-900/5" aria-hidden="true" />

export default function App() {
  const [pathname, setPathname] = useState(window.location.pathname)
  const serviceId = pathname.match(/^\/services\/([^/]+)\/?$/)?.[1]
  useLenis(!serviceId)

  useEffect(() => {
    const syncPath = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', syncPath)
    return () => window.removeEventListener('popstate', syncPath)
  }, [])

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-green-900 focus:px-5 focus:py-3 focus:text-white">
        Skip to content
      </a>
      {!serviceId && <Preloader />}
      {!serviceId && <ScrollProgress />}
      <Navbar />
      <main id="main-content" tabIndex="-1">
        {serviceId ? (
          <ServiceDetail id={serviceId} />
        ) : (
          <>
            <Hero />
            <Marquee />
            <Suspense fallback={<Fallback />}>
              <Services />
              <Gallery />
              <BeforeAfter />
              <WhyChoose />
              <Process />
              <About />
              <Testimonials />
              <div className="text-green-950" aria-hidden="true">
                <LeafDivider fill="currentColor" className="-mt-px" />
              </div>
              <SocialFeed />
              <FAQ />
              <Contact />
            </Suspense>
          </>
        )}
      </main>
      <Footer staticMode={Boolean(serviceId)} />
      <WhatsAppButton staticMode={serviceId === 'vertical'} />
      <CommandPalette />
    </>
  )
}
