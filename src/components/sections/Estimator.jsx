import { useEffect, useRef, useState } from 'react'
import Reveal from '../ui/Reveal'
import MagneticButton from '../ui/MagneticButton'
import { PRICING } from '../../data/content'
import { scrollToId, cn } from '../../lib/utils'

const fmt = (n) => '₹' + n.toLocaleString('en-IN')

function useTween(target) {
  const [v, setV] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    const start = performance.now()
    const a = from.current
    let raf
    const step = (t) => {
      const p = Math.min((t - start) / 500, 1)
      const val = Math.round(a + (target - a) * (1 - Math.pow(1 - p, 3)))
      setV(val)
      from.current = val
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target])
  return v
}

export default function Estimator() {
  const [type, setType] = useState('Balcony')
  const [area, setArea] = useState(80)
  const [lo, hi] = PRICING[type]
  const low = useTween(Math.round((area * lo) / 100) * 100)
  const high = useTween(Math.round((area * hi) / 100) * 100)

  return (
    <section className="section-pad bg-cream-200/60 dark:bg-surface/40">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Budget estimator</p>
          <h2 className="mt-3 text-fluid-h2 font-semibold">Get an indicative price in seconds.</h2>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-12 max-w-3xl">
          <div className="glass-solid rounded-4xl p-6 shadow-soft sm:p-10">
            <fieldset>
              <legend className="text-sm font-bold uppercase tracking-widest text-muted">Service type</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {Object.keys(PRICING).map((k) => (
                  <button
                    key={k}
                    onClick={() => setType(k)}
                    aria-pressed={type === k}
                    className={cn('rounded-full border px-5 py-2.5 text-sm font-medium transition-colors', type === k ? 'border-accent bg-accent text-white' : 'border-line/20 hover:border-accent')}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-8">
              <label htmlFor="area" className="flex items-baseline justify-between text-sm font-bold uppercase tracking-widest text-muted">
                Area <span className="font-serif text-2xl normal-case tracking-normal text-fg">{area} sq ft</span>
              </label>
              <input
                id="area"
                type="range"
                min="20"
                max="1000"
                step="10"
                value={area}
                onChange={(e) => setArea(+e.target.value)}
                className="mt-4 w-full accent-[rgb(var(--accent))]"
              />
            </div>

            <div className="mt-8 rounded-3xl bg-forest p-6 text-center text-cream sm:p-8">
              <p className="text-xs uppercase tracking-widest text-sage">Indicative range</p>
              <p className="mt-2 font-serif text-3xl font-semibold sm:text-5xl" aria-live="polite">
                {fmt(low)} <span className="text-sage">–</span> {fmt(high)}
              </p>
              <p className="mt-3 text-sm text-cream/60">Estimate only. Final quote follows a site visit.</p>
            </div>

            <div className="mt-6 text-center">
              <MagneticButton as="button" onClick={() => scrollToId('contact')}>Get exact quote</MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
