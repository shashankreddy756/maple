import { AnimatePresence, motion } from 'framer-motion'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import TiltCard from '../ui/TiltCard'
import MagneticButton from '../ui/MagneticButton'
import { SERVICES } from '../../data/content'
import { useAppStore } from '../../store/useAppStore'
import { scrollToId } from '../../lib/utils'

function Card({ s, onOpen }) {
  return (
    <TiltCard className="group flex h-full w-full flex-col overflow-hidden rounded-4xl border border-forest/10 bg-surface shadow-soft transition-shadow duration-300 hover:shadow-lift dark:border-white/10">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={s.img}
          alt={`${s.title} by Maple Landscapes`}
          width="900"
          height="675"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 to-transparent" />
        <span className="absolute left-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-cream text-forest">
          <Icon name={s.icon} />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-fluid-h3 font-semibold">{s.title}</h3>
        <p className="mt-2 text-muted">{s.blurb}</p>
        <button
          onClick={() => onOpen(s)}
          className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-accent"
          aria-label={`Learn more about ${s.title}`}
          data-cursor="Open"
        >
          Learn more <Icon name="ArrowUpRight" size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </button>
      </div>
    </TiltCard>
  )
}

export default function Services() {
  const { activeService, setActiveService } = useAppStore()

  return (
    <section id="services" className="py-14 bg-cream-200/60 dark:bg-surface/40 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-screen-2xl px-5 sm:px-8 lg:px-10 2xl:px-12">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">What we do</p>
          <h2 className="mt-3 text-fluid-h2 font-semibold">
            Six ways we turn spaces into <span className="italic text-gradient">living places.</span>
          </h2>
        </Reveal>

        <div className="mt-8 grid auto-rows-fr gap-6 md:grid-cols-2 lg:grid-cols-3 xl:gap-8">
          {SERVICES.map((s) => (
            <Card key={s.id} s={s} onOpen={setActiveService} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeService && (
          <motion.div
            className="fixed inset-0 z-[80] flex justify-end bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveService(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeService.title}
          >
            <motion.aside
              className="h-full w-full max-w-md overflow-y-auto bg-surface p-7 shadow-lift sm:rounded-l-4xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setActiveService(null)} className="ml-auto grid h-10 w-10 place-items-center rounded-full bg-brand/10" aria-label="Close">
                <Icon name="X" size={18} />
              </button>
              <img src={activeService.img} alt={activeService.title} width="900" height="675" className="mt-4 aspect-[4/3] w-full rounded-3xl object-cover" />
              <h3 className="mt-6 text-3xl font-semibold">{activeService.title}</h3>
              <p className="mt-3 text-muted">{activeService.detail}</p>
              <MagneticButton
                as="button"
                className="mt-8 w-full"
                onClick={() => {
                  setActiveService(null)
                  setTimeout(() => scrollToId('contact'), 200)
                }}
              >
                Enquire about this service
              </MagneticButton>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
