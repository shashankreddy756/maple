import { useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Icon from '../ui/Icon'
import { NAV, SITE } from '../../data/site'
import { SERVICES } from '../../data/content'
import { scrollToId, track } from '../../lib/utils'

export default function Footer() {
  const [done, setDone] = useState(false)
  const { scrollYProgress } = useScroll()
  const dash = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <footer className="relative overflow-hidden bg-forest-900 text-cream">
      <div className="container-x pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl sm:text-4xl">Let’s grow something beautiful.</h2>
            <p className="mt-4 max-w-md text-cream/70">Seasonal plant care tips and project updates, once a month. No spam.</p>
            <form
              className="mt-6 flex max-w-md gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                setDone(true)
                track('newsletter_signup')
              }}
            >
              <label htmlFor="nl" className="sr-only">Email address</label>
              <input
                id="nl"
                type="email"
                required
                placeholder="you@email.com"
                className="w-full rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm outline-none placeholder:text-cream/40 focus:border-sage"
              />
              <button className="btn btn-primary shrink-0" aria-label="Subscribe">
                {done ? <Icon name="Check" size={18} /> : <Icon name="Send" size={18} />}
              </button>
            </form>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 lg:col-span-7 lg:grid-cols-3">
            <div>
              <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-sage">Explore</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
                {NAV.map((n) => (
                  <li key={n.id}>
                    <button onClick={() => scrollToId(n.id)} className="link-sweep">{n.label}</button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-sage">Services</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <button onClick={() => scrollToId('services')} className="link-sweep">{s.title}</button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-sage">Contact</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
                <li><a href={SITE.phoneHref} className="link-sweep">{SITE.phone}</a></li>
                <li><a href={`mailto:${SITE.email}`} className="link-sweep">{SITE.email}</a></li>
                <li>{SITE.address}</li>
                <li>
                  <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 link-sweep">
                    <Icon name="Instagram" size={16} /> Instagram
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <motion.p
          className="mt-16 select-none text-center font-serif font-semibold leading-none text-white/[0.06]"
          style={{ fontSize: 'clamp(3rem, 14vw, 14rem)' }}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          aria-hidden="true"
        >
          Maple Landscapes
        </motion.p>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. Crafted by {SITE.founder}.</p>
          <button
            onClick={() => (window.__lenis ? window.__lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: 'smooth' }))}
            className="relative grid h-12 w-12 place-items-center rounded-full"
            aria-label="Back to top"
          >
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="21" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
              <motion.circle cx="24" cy="24" r="21" fill="none" stroke="#C8643B" strokeWidth="2" strokeLinecap="round" style={{ pathLength: dash }} />
            </svg>
            <Icon name="ArrowUp" size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
