import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import { SERVICES } from '../../data/content'

const openServicePage = (service) => {
  window.history.pushState({}, '', `/services/${service.id}`)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo(0, 0)
}

function Card({ s }) {
  const reduceMotion = useReducedMotion()
  const targetRotateX = useMotionValue(0)
  const targetRotateY = useMotionValue(0)
  const rotateX = useSpring(targetRotateX, { stiffness: 180, damping: 24 })
  const rotateY = useSpring(targetRotateY, { stiffness: 180, damping: 24 })

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    targetRotateX.set((0.5 - y) * 10)
    targetRotateY.set((x - 0.5) * 10)
  }

  const resetTilt = () => {
    targetRotateX.set(0)
    targetRotateY.set(0)
  }

  return (
    <motion.article
      className={`group flex h-full w-full flex-col items-center rounded-[24px] bg-white px-2 pb-6 pt-4 text-center shadow-[0_10px_30px_rgba(31,74,58,0.08)] sm:px-4 ${reduceMotion ? '' : 'transition-shadow duration-500 hover:shadow-[0_18px_42px_rgba(31,74,58,0.14)]'}`}
      style={{ rotateX, rotateY, transformPerspective: 1000, transformStyle: 'preserve-3d' }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      whileHover={reduceMotion ? undefined : {
        y: -8,
        scale: 1.04,
        transition: { duration: 0.5, ease: 'easeOut' },
      }}
    >
      <motion.div
        className="relative mx-auto aspect-[4/3] w-full overflow-visible"
        style={{ translateZ: 24 }}
      >
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-[22px]">
          <img
            src={s.img}
            alt={`${s.title} by Maple Landscapes`}
            loading="lazy"
            className={`h-auto w-auto max-h-full max-w-full rounded-[22px] border border-[#1F4A3A]/20 object-contain ${reduceMotion ? '' : 'transition-transform duration-500 ease-out group-hover:scale-[1.04]'}`}
          />
        </div>
        <div className="absolute -bottom-5 left-1/2 z-10 -translate-x-1/2">
          <motion.span
            className="grid h-12 w-12 place-items-center rounded-full border-4 border-white bg-white text-[#1F4A3A] shadow-md"
            style={{ translateZ: 48 }}
          >
            <Icon name={s.icon} size={20} />
          </motion.span>
        </div>
      </motion.div>
      <motion.div
        className="flex flex-1 flex-col items-center px-1 pt-12 sm:px-3"
        style={{ translateZ: 18 }}
      >
        <h3 className="text-xl font-semibold leading-snug text-[#1F4A3A] sm:text-2xl">
          <button
            type="button"
            onClick={() => openServicePage(s)}
            className="transition-colors hover:text-[#1F4A3A]"
            aria-label={`Explore more about ${s.title}`}
          >
            {s.title}
          </button>
        </h3>
        <p className="mt-2 max-w-xs text-sm leading-5 text-stone-600">{s.blurb}</p>
        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={() => openServicePage(s)}
            className="inline-flex items-center gap-2 rounded-full bg-[#1F4A3A] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors duration-500 hover:bg-[#183D30] hover:shadow-md"
            aria-label={`Explore ${s.title} services`}
          >
            Explore More
          </button>
        </div>
      </motion.div>
    </motion.article>
  )
}

export default function Services() {
  return (
    <section aria-labelledby="services" className="bg-white py-16 sm:py-20 lg:py-24" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <div className="mx-auto w-full max-w-screen-2xl px-5 sm:px-8 lg:px-10 2xl:px-12">
        <Reveal className="mx-auto max-w-6xl text-center">
          <h2 id="services" className="scroll-mt-24 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#1F4A3A] sm:text-4xl lg:text-[54px] lg:leading-[1.1]">
            Transform Your <span className="text-[#1F4A3A]">Place</span> with Our <span className="text-[#1F4A3A]">Services</span>
          </h2>
          <p className="mx-auto mt-5 max-w-6xl text-sm leading-relaxed text-stone-600 sm:text-base">
            Transform your outdoor space with our expert gardening services! From custom landscaping to regular maintenance, we create beautiful, functional gardens that suit your style. Whether you're looking to enhance your lawn or install new plant beds!
          </p>
        </Reveal>

        <div className="mt-14 grid auto-rows-fr grid-cols-2 items-stretch gap-x-4 gap-y-8 sm:gap-x-6 lg:mt-14 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12">
          {SERVICES.map((s) => (
            <Card key={s.id} s={s} />
          ))}
        </div>
      </div>
    </section>
  )
}
