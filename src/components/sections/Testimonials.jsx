import { useCallback, useEffect, useMemo, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { motion, useReducedMotion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { TESTIMONIALS } from '../../data/content'
import { cn } from '../../lib/utils'

export default function Testimonials() {
  const reduceMotion = useReducedMotion()
  const plugins = useMemo(
    () => reduceMotion ? [] : [Autoplay({ delay: 2000, stopOnInteraction: false, stopOnMouseEnter: true })],
    [reduceMotion],
  )
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: 'center' }, plugins)
  const [idx, setIdx] = useState(0)

  const onSelect = useCallback(() => embla && setIdx(embla.selectedScrollSnap()), [embla])
  useEffect(() => {
    if (!embla) return
    embla.on('select', onSelect)
    onSelect()
    return () => embla.off('select', onSelect)
  }, [embla, onSelect])

  return (
    <section id="testimonials" className="section-pad bg-white text-stone-800">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Kind words</p>
          <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold">Loved by homes and workplaces.</h2>
        </Reveal>

        <div className="mt-14 overflow-hidden" ref={emblaRef} data-cursor="Drag">
          <div className="flex">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.name} className="min-w-0 shrink-0 basis-full px-3 md:basis-[60%]">
                <motion.blockquote
                  animate={reduceMotion ? undefined : { scale: idx === i ? 1 : 0.94, opacity: idx === i ? 1 : 0.5 }}
                  transition={{ duration: reduceMotion ? 0 : 0.5 }}
                  className="h-full rounded-3xl border border-stone-100 bg-stone-100 p-8 sm:p-10"
                >
                  <div className="flex gap-1 text-amber-600" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <motion.span key={s} initial={reduceMotion ? false : { scale: 0 }} animate={reduceMotion ? undefined : idx === i ? { scale: 1 } : { scale: 0.6 }} transition={{ delay: s * 0.08, type: 'spring' }}>
                        <Icon name="Star" size={20} fill="currentColor" />
                      </motion.span>
                    ))}
                  </div>
                  <p className="mt-5 font-serif text-xl leading-relaxed sm:text-2xl">“{t.text}”</p>
                  <footer className="mt-7 flex items-center gap-4">
                    <img src={t.img} alt={`${t.name}, ${t.role}`} width="56" height="56" loading="lazy" className="h-14 w-14 rounded-full object-cover" />
                    <div>
                      <p className="font-bold">{t.name}</p>
                  <p className="text-sm text-stone-600">{t.role}</p>
                    </div>
                  </footer>
                </motion.blockquote>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial navigation">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                role="tab"
                aria-selected={idx === i}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => embla?.scrollTo(i)}
                className={cn('h-2 rounded-full transition-all duration-500', idx === i ? 'w-10 bg-green-900' : 'w-2 bg-green-900/20')}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
