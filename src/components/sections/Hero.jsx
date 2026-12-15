import { useCallback, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import MagneticButton from '../ui/MagneticButton'
import Icon from '../ui/Icon'
import { IMG } from '../../data/site'
import { scrollToId } from '../../lib/utils'
import { useAppStore } from '../../store/useAppStore'
import SiteVisitModal from './SiteVisitModal'

export default function Hero() {
  const loaded = useAppStore((s) => s.loaded)
  const [siteVisitOpen, setSiteVisitOpen] = useState(false)
  const closeSiteVisit = useCallback(() => setSiteVisitOpen(false), [])
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const imageX = useMotionValue(0)
  const imageY = useMotionValue(0)
  const springX = useSpring(imageX, { stiffness: 55, damping: 24, mass: 0.7 })
  const springY = useSpring(imageY, { stiffness: 55, damping: 24, mass: 0.7 })

  const handlePointerMove = (event) => {
    if (reduceMotion || window.matchMedia('(hover: none)').matches) return
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8
    imageX.set(x)
    imageY.set(y)
  }

  const resetPointer = () => {
    imageX.set(0)
    imageY.set(0)
  }

  return (
    <>
      <section
        id="home"
        ref={sectionRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        className="relative mt-[76px] min-h-[calc(100svh-76px)] overflow-hidden bg-cream text-forest-900"
      >
        <motion.div
          className="absolute -inset-4"
          style={{ x: reduceMotion ? 0 : springX, y: reduceMotion ? 0 : springY }}
          initial={reduceMotion ? false : { scale: 1.08, clipPath: 'inset(0 100% 0 0)' }}
          animate={loaded ? { scale: 1.015, clipPath: 'inset(0 0% 0 0)' } : {}}
          transition={{ delay: 0.15, duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <motion.img
            src={IMG.hero}
            alt=""
            width="2000"
            height="1333"
            className="h-full w-full object-cover object-[58%_center] md:object-center"
            animate={reduceMotion ? undefined : { scale: [1.015, 1.045, 1.015] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            fetchpriority="high"
          />
        </motion.div>
        <div className="absolute inset-0 z-[1] hidden bg-gradient-to-r from-cream via-cream/95 via-35% to-transparent to-65% md:block" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-cream via-cream/95 via-60% to-cream/10 md:hidden" />
        <div className="pointer-events-none absolute inset-y-0 -right-1/3 z-[2] hidden w-1/3 skew-x-[-16deg] md:block">
          {!reduceMotion && (
            <motion.div
              className="h-full w-full bg-gradient-to-r from-transparent via-white/15 to-transparent"
              animate={{ x: ['0%', '470%'] }}
              transition={{ delay: 1.4, duration: 2.2, repeat: Infinity, repeatDelay: 7, ease: 'easeInOut' }}
              aria-hidden="true"
            />
          )}
        </div>
        <div className="relative z-10 flex min-h-[calc(100svh-76px)] items-center px-6 py-14 sm:px-10 lg:px-14 xl:px-[4.5%]">
          {!reduceMotion && (
            <>
              <motion.span
                className="pointer-events-none absolute -left-16 top-20 h-36 w-36 rounded-full border border-green-900/[0.06]"
                animate={{ scale: [1, 1.12, 1], rotate: [0, 8, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              />
              <motion.span
                className="pointer-events-none absolute bottom-16 left-[42%] h-3 w-3 rounded-full bg-amber-600/40"
                animate={{ y: [0, -18, 0], opacity: [0.25, 0.7, 0.25] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              />
            </>
          )}
          <div className="w-full max-w-[38rem] md:w-[44%]">
            <motion.p
              className="eyebrow rounded-full border border-green-900/15 bg-white/70 px-4 py-2 !text-green-900"
              initial={{ opacity: 0, y: 14 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.7 }}
            >
              <Icon name="Leaf" size={14} /> Horticulture & Landscaping · Hyderabad
            </motion.p>

            <motion.h1
              className="mt-6 font-serif text-[clamp(3rem,6vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-green-950"
              initial={{ opacity: 0, y: 28, clipPath: 'inset(100% 0 0 0)' }}
              animate={loaded ? { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' } : {}}
              transition={{ delay: 0.22, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-forest-900">Bring nature</span>
              <br />
              <motion.span
                className="inline-block italic text-terracotta-600"
                initial={{ opacity: 0, x: -18 }}
                animate={loaded ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.48, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                home.
              </motion.span>
            </motion.h1>

            <motion.p
              className="mt-6 max-w-lg text-base leading-relaxed text-green-900/75 sm:text-lg"
              initial={{ opacity: 0, y: 18 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.42, duration: 0.7 }}
            >
              From balcony gardens to living green walls, Maple Landscapes creates thriving outdoor and indoor spaces, made for the way you live.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 18 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.58, duration: 0.7 }}
            >
              <MagneticButton as="button" onClick={() => setSiteVisitOpen(true)} className="!rounded-full !bg-green-900 !px-7 !py-4 !text-white hover:!bg-green-950">
                Get a Free Quote <Icon name="ArrowRight" size={18} />
              </MagneticButton>
              <MagneticButton as="button" variant="ghost" onClick={() => scrollToId('projects')} className="!rounded-full border-green-900/30 px-6 py-4 text-green-950 hover:!bg-green-900/5">
                Explore Our Work
              </MagneticButton>
            </motion.div>

            <motion.div
              className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-green-900/15 pt-5 text-sm text-green-900/75"
              initial={{ opacity: 0 }}
              animate={loaded ? { opacity: 1 } : {}}
              transition={{ delay: 0.78 }}
            >
              <span className="inline-flex items-center gap-2"><Icon name="Sprout" size={17} className="text-green-800" /> Thoughtfully designed</span>
              <span className="inline-flex items-center gap-2"><Icon name="MapPin" size={17} className="text-green-800" /> Hyderabad, India</span>
            </motion.div>
          </div>
        </div>
        <motion.button
          onClick={() => scrollToId('services')}
          className="absolute bottom-6 right-6 z-10 inline-flex items-center gap-3 rounded-full border border-white/70 bg-white/15 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-lg backdrop-blur-sm transition-transform hover:translate-y-[-2px] sm:bottom-9 sm:right-9"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          whileHover={reduceMotion ? undefined : { y: -4, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ delay: 1.05, duration: 0.6 }}
        >
          Discover our services <Icon name="ChevronDown" size={16} />
        </motion.button>
      </section>
      <SiteVisitModal isOpen={siteVisitOpen} onClose={closeSiteVisit} />
    </>
  )
}
