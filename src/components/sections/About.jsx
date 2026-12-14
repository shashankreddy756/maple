import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { IMG, SITE } from '../../data/site'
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
      <p className="font-serif text-4xl font-semibold text-brand">{n}{suffix}</p>
      <p className="mt-1 text-xs font-bold uppercase tracking-widest text-muted">{label}</p>
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])
  const words = STORY.split(' ')

  return (
    <section id="about" ref={ref} className="section-pad overflow-hidden">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto max-w-md">
            <div className="absolute -left-6 -top-6 h-full w-full rounded-[3rem] border-2 border-accent/50" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem]">
              <motion.img
                src={IMG.about}
                alt={`${SITE.founder}, founder and horticulturist at Maple Landscapes (placeholder photo)`}
                width="900"
                height="1125"
                loading="lazy"
                className="h-[116%] w-full object-cover"
                style={{ y: imgY }}
              />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">Meet the founder</p>
            <h2 className="mt-3 text-fluid-h2 font-semibold">{SITE.founder}</h2>
          </Reveal>
          <p className="mt-6 text-fluid-lead leading-relaxed" aria-label={STORY}>
            {words.map((w, i) => (
              <Word key={i} word={w} range={[i / words.length, (i + 1) / words.length]} progress={scrollYProgress} />
            ))}
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-line/15 pt-8">
            <Credential value={8} suffix="+" label="Years" />
            <Credential value={250} suffix="+" label="Projects" />
            <Credential value={60} suffix="+" label="Plant species" />
          </div>

          <svg viewBox="0 0 220 60" className="mt-8 h-14 w-44 text-brand" aria-hidden="true">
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
          <p className="-mt-2 text-sm text-muted">{SITE.founder}, Founder</p>
        </div>
      </div>
    </section>
  )
}
