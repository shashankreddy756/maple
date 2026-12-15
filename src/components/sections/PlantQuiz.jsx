import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import MagneticButton from '../ui/MagneticButton'
import { QUIZ } from '../../data/content'
import { waLink } from '../../data/site'
import { track } from '../../lib/utils'

const recommend = (a) => {
  const picks = []
  if (a.light === 'Low light') picks.push('Snake Plant', 'ZZ Plant', 'Peace Lily')
  else if (a.light === 'Direct sun') picks.push('Bougainvillea', 'Jade', 'Aloe Vera')
  else picks.push('Monstera', 'Fiddle Leaf Fig', 'Rubber Plant')
  const service =
    a.space === 'Balcony' ? 'Balcony Makeover'
    : a.space === 'Wall / entrance' ? 'Vertical Garden'
    : a.space === 'Office' ? 'Corporate Plant Styling'
    : 'Indoor Plant Styling'
  const tip = a.care === 'Very little' ? 'Choose hardy, self-watering setups.' : 'You can enjoy a richer, more varied palette.'
  return { picks: picks.slice(0, 3), service, tip }
}

export default function PlantQuiz() {
  const [step, setStep] = useState(0)
  const [ans, setAns] = useState({})
  const done = step >= QUIZ.length
  const q = QUIZ[step]
  const rec = done ? recommend(ans) : null

  const choose = (opt) => {
    const next = { ...ans, [q.id]: opt }
    setAns(next)
    setStep((s) => s + 1)
    if (step + 1 >= QUIZ.length) track('quiz_complete', next)
  }
  const reset = () => {
    setAns({})
    setStep(0)
  }

  const msg = rec
    ? `Hi Maple Landscapes! My plant picks: ${rec.picks.join(', ')}. Interested in: ${rec.service}. Light: ${ans.light}; budget: ${ans.budget}.`
    : ''

  return (
    <section className="section-pad">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Plant finder</p>
            <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold">Not sure what to grow? Take our 30-second quiz.</h2>
            <p className="mt-4 text-lg sm:text-xl text-stone-600">Answer four quick questions and we’ll suggest plants and a service that fit your space.</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-solid rounded-3xl p-6 shadow-md sm:p-9" aria-live="polite">
              {!done && (
                <div className="mb-6 flex gap-1.5" aria-label={`Question ${step + 1} of ${QUIZ.length}`}>
                  {QUIZ.map((_, i) => (
                    <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= step ? 'bg-amber-600' : 'bg-green-900/15'}`} />
                  ))}
                </div>
              )}
              <AnimatePresence mode="wait">
                {!done ? (
                  <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35 }}>
                    <h3 className="text-2xl font-semibold">{q.q}</h3>
                    <div className="mt-6 grid gap-3">
                      {q.opts.map((o) => (
                        <button
                          key={o}
                          onClick={() => choose(o)}
                          className="rounded-2xl border border-green-900/15 px-5 py-4 text-left font-medium transition-all hover:border-amber-600 hover:bg-amber-600/10 hover:pl-7"
                        >
                          {o}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div key="res" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-amber-600 text-stone-800">
                      <Icon name="Check" />
                    </span>
                    <h3 className="mt-4 text-2xl font-semibold">Your picks</h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {rec.picks.map((p) => (
                        <li key={p} className="rounded-full bg-green-900/10 px-4 py-2 text-sm font-bold">{p}</li>
                      ))}
                    </ul>
                    <p className="mt-4 text-stone-600">
                      Recommended service: <strong className="text-stone-800">{rec.service}</strong>. {rec.tip}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <MagneticButton href={waLink(msg)} target="_blank" rel="noopener noreferrer" onClick={() => track('quiz_whatsapp')}>
                        Send my picks on WhatsApp
                      </MagneticButton>
                      <button onClick={reset} className="rounded-full px-5 py-3 text-sm font-bold text-stone-600 hover:text-stone-800">Retake quiz</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
