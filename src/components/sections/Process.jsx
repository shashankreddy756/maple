import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import Reveal from '../ui/Reveal'
import { PROCESS } from '../../data/content'

export default function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const p = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  // plant grows from seedling to full plant as the line draws
  const scale = useTransform(p, [0, 1], [0.35, 1.25])
  const top = useTransform(p, [0, 1], ['0%', '100%'])

  return (
    <section id="process" className="section-pad relative bg-white">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold">Four simple steps to your garden.</h2>
        </Reveal>

        <div ref={ref} className="relative mx-auto mt-16 max-w-3xl">
          <div className="absolute bottom-0 left-5 top-0 w-0.5 bg-green-900/15 md:left-1/2 md:-translate-x-1/2" />
          <motion.div className="absolute left-5 top-0 w-0.5 origin-top bg-amber-600 md:left-1/2 md:-translate-x-1/2" style={{ scaleY: p, height: '100%' }} />
          <motion.div className="absolute left-5 z-10 -translate-x-1/2 md:left-1/2" style={{ top }} aria-hidden="true">
            <motion.svg viewBox="0 0 40 48" className="h-12 w-10 -translate-y-1/2 text-green-900" style={{ scale }}>
              <path d="M20 46 V22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <path d="M20 30 C8 30 4 20 5 12 C15 12 20 20 20 30 Z" fill="currentColor" opacity="0.85" />
              <path className="text-amber-600" d="M20 24 C32 24 36 14 35 6 C25 6 20 14 20 24 Z" fill="currentColor" />
            </motion.svg>
          </motion.div>

          <ol className="space-y-14">
            {PROCESS.map((s, i) => (
              <li key={s.title} className={`relative pl-16 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-14' : 'md:pr-14 md:text-right'}`}>
                <Reveal y={40}>
                  <span className="font-serif text-6xl font-semibold text-green-900/20">0{i + 1}</span>
                  <h3 className="-mt-3 text-2xl sm:text-3xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-stone-600">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
