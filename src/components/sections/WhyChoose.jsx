import { motion, useReducedMotion } from 'framer-motion'
import Icon from '../ui/Icon'
import Reveal, { Stagger, staggerItem } from '../ui/Reveal'
import { FEATURES } from '../../data/content'

export default function WhyChoose() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="section-pad mesh relative overflow-hidden">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Why Maple</p>
          <h2 className="mt-3 text-fluid-h2 font-semibold">Green spaces, done with real expertise.</h2>
        </Reveal>

        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <motion.div
              key={f.title}
              variants={staggerItem}
              whileHover={reduceMotion ? undefined : { y: -6 }}
              className="glass-solid group rounded-3xl p-7"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand/10 text-brand transition-transform duration-500 group-hover:rotate-[10deg] group-hover:scale-110">
                <Icon name={f.icon} size={26} />
              </span>
              <h3 className="mt-5 text-fluid-h3 font-semibold">{f.title}</h3>
              <p className="mt-2 text-muted">{f.text}</p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
