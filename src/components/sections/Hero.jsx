import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SplitText from '../ui/SplitText'
import MagneticButton from '../ui/MagneticButton'
import Icon from '../ui/Icon'
import { LeafShape } from '../ui/LeafDivider'
import { IMG } from '../../data/site'
import { scrollToId } from '../../lib/utils'
import { useAppStore } from '../../store/useAppStore'
import useCountUp from '../../hooks/useCountUp'
import SiteVisitModal from './SiteVisitModal'

function Stat({ value, suffix = '+', label }) {
  const [ref, n] = useCountUp(value)
  return (
    <div ref={ref} className="text-left">
      <p className="font-serif text-3xl font-semibold sm:text-4xl">
        {n}
        {suffix}
      </p>
      <p className="mt-1 text-xs uppercase tracking-widest text-white/70">{label}</p>
    </div>
  )
}

const LEAVES = [
  { l: '8%', t: '22%', s: 56, d: '0s', c: 'text-sage/50' },
  { l: '82%', t: '18%', s: 80, d: '1.2s', c: 'text-accent/40' },
  { l: '70%', t: '66%', s: 44, d: '2.4s', c: 'text-sage/40' },
  { l: '18%', t: '72%', s: 64, d: '0.8s', c: 'text-cream/30' },
]

export default function Hero() {
  const ref = useRef(null)
  const loaded = useAppStore((s) => s.loaded)
  const [siteVisitOpen, setSiteVisitOpen] = useState(false)
  const closeSiteVisit = useCallback(() => setSiteVisitOpen(false), [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  // mouse-reactive parallax for floating leaves (cheap alternative to a WebGL scene)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(hover: none)').matches) return
    const move = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const yv = (e.clientY / window.innerHeight - 0.5) * 2
      el.style.setProperty('--mx', x.toFixed(3))
      el.style.setProperty('--my', yv.toFixed(3))
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
    <section id="home" ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden text-white">
      <motion.div className="absolute inset-0 -z-20" style={{ y }}>
        <img src={IMG.hero} alt="Lush layered garden with flowering plants" width="2000" height="1333" className="h-[120%] w-full object-cover" fetchPriority="high" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-900/70 via-forest-900/45 to-forest-900/85" />

      {LEAVES.map((lf, i) => (
        <LeafShape
          key={i}
          className={`pointer-events-none absolute -z-[5] animate-floaty ${lf.c}`}
          style={{
            left: lf.l,
            top: lf.t,
            width: lf.s,
            height: lf.s,
            animationDelay: lf.d,
            transform: `translate(calc(var(--mx,0) * ${(i + 1) * 12}px), calc(var(--my,0) * ${(i + 1) * 10}px))`,
          }}
        />
      ))}

      <motion.div className="container-x relative pb-24 pt-32" style={{ y: textY, opacity }}>
        <motion.p
          className="eyebrow !text-sage-200"
          initial={{ opacity: 0, y: 14 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
        >
          <Icon name="Leaf" size={14} /> Horticulture & Landscaping · Hyderabad
        </motion.p>

        <h1 className="mt-5 max-w-4xl text-fluid-hero font-semibold">
          <SplitText text="Bring Nature" trigger={loaded} delay={0.2} />
          <br />
          <SplitText text="Home." trigger={loaded} delay={0.45} className="italic text-gradient" />
        </h1>

        <motion.p
          className="mt-6 max-w-xl text-fluid-lead text-white/85"
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          Vertical gardens, balcony makeovers and landscapes designed by a horticulturist, so your space doesn’t just look green. It thrives.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <MagneticButton as="button" onClick={() => setSiteVisitOpen(true)}>
            Get a Free Quote <Icon name="ArrowRight" size={18} />
          </MagneticButton>
          <MagneticButton as="button" variant="ghost" onClick={() => scrollToId('projects')}>
            View Projects
          </MagneticButton>
        </motion.div>

        <motion.div
          className="mt-14 flex flex-wrap gap-x-12 gap-y-6 border-t border-white/20 pt-8"
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ delay: 1.4 }}
        >
          <Stat value={8} label="Years experience" />
          <Stat value={250} label="Projects completed" />
          <Stat value={200} label="Happy clients" />
        </motion.div>
      </motion.div>

      <button
        onClick={() => scrollToId('services')}
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-white/70"
        aria-label="Scroll to services"
      >
        Scroll
        <span className="h-10 w-px overflow-hidden bg-white/30">
          <span className="block h-1/2 w-full animate-[scrollLine_1.8s_ease-in-out_infinite] bg-white" />
        </span>
      </button>
    </section>
    <SiteVisitModal isOpen={siteVisitOpen} onClose={closeSiteVisit} />
    </>
  )
}
