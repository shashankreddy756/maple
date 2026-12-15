import { motion, useReducedMotion } from 'framer-motion'
import Icon from '../ui/Icon'
import Reveal, { Stagger, staggerItem } from '../ui/Reveal'
import { FEATURES } from '../../data/content'

export default function WhyChoose() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-cream py-10 text-forest-900 sm:py-12 lg:py-14">
      <div className="container-x w-full">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="eyebrow !text-amber-700">Why Maple</p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl lg:text-5xl">Green spaces, done with real expertise.</h2>
        </Reveal>

        <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, index) => (
            <motion.div
              key={f.title}
              variants={staggerItem}
              whileHover={reduceMotion ? undefined : {
                y: -8,
                scale: 1.02,
                rotateX: -4,
                rotateY: index % 2 === 0 ? 5 : -5,
                transition: { type: 'spring', stiffness: 260, damping: 20 },
              }}
              style={{ transformPerspective: 900, transformStyle: 'preserve-3d' }}
              className="group rounded-3xl border border-green-900/10 bg-white p-5 text-green-950 shadow-md shadow-green-950/5 will-change-transform sm:p-6"
            >
              <span style={{ transform: 'translateZ(34px)' }} className="grid h-11 w-11 place-items-center rounded-2xl bg-green-100 text-green-900 transition-transform duration-500 group-hover:rotate-[10deg] group-hover:scale-110">
                <Icon name={f.icon} size={22} />
              </span>
              <h3 style={{ transform: 'translateZ(22px)' }} className="mt-4 text-xl font-semibold sm:text-2xl">{f.title}</h3>
              <p style={{ transform: 'translateZ(12px)' }} className="mt-1.5 text-sm leading-relaxed text-stone-600">{f.text}</p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
