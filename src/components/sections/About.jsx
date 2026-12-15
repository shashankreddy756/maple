import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { SITE } from '../../data/site'
import useCountUp from '../../hooks/useCountUp'

const STORY =
  'Maple Landscapes began with a simple belief: a plant is only beautiful when it is thriving. As a trained horticulturist, I design every space around light, climate and the way you live, so your garden grows more beautiful each season instead of fading after the photoshoot.'

function Word({ word, range, progress }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {word}
    </motion.span>
  )
}

function Credential({ value, suffix, label }) {
  const [ref, n] = useCountUp(value)
  return (
    <div ref={ref}>
      <p className="font-serif text-4xl font-semibold text-green-900">{n}{suffix}</p>
      <p className="mt-1 text-xs font-bold uppercase tracking-widest text-stone-600">{label}</p>
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] })
  const words = STORY.split(' ')

  return (
    <section id="about" ref={ref} className="section-pad relative overflow-hidden bg-white text-stone-700">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto max-w-md">
            <div className="absolute -left-6 -top-6 h-full w-full rounded-[3rem] border-2 border-amber-600/50" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem]">
              <div
                className="h-full w-full bg-green-900/5"
                role="img"
                aria-label={`${SITE.founder} photo placeholder`}
              />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">Meet the founder</p>
            <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold">{SITE.founder}</h2>
          </Reveal>
          <p className="mt-6 text-lg sm:text-xl leading-relaxed" aria-label={STORY}>
            {words.map((w, i) => (
              <Word key={i} word={w} range={[i / words.length, (i + 1) / words.length]} progress={scrollYProgress} />
            ))}
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-green-900/15 pt-8">
            <Credential value={3} suffix="+" label="Years" />
            <Credential value={30} suffix="+" label="Projects" />
            <Credential value={85} suffix="+" label="Plant species" />
          </div>

          <svg viewBox="0 0 220 60" className="mt-8 h-14 w-44 text-green-900" aria-hidden="true">
            <motion.path
              d="M5 40 C20 5 30 5 28 30 C26 50 40 20 55 28 C70 36 60 50 80 30 C95 15 100 40 120 28 C140 14 150 45 175 22 C190 8 200 30 215 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, ease: 'easeInOut' }}
            />
          </svg>
          <p className="-mt-2 text-sm text-stone-600">{SITE.founder}, Founder</p>
        </div>
      </div>
    </section>
  )
}
