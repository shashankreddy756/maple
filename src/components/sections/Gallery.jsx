import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { PROJECTS, PROJECT_CATS } from '../../data/content'
import { cn } from '../../lib/utils'

export default function Gallery() {
  const [cat, setCat] = useState('All')
  const [openIdx, setOpenIdx] = useState(null)
  const items = cat === 'All' ? PROJECTS : PROJECTS.filter((p) => p.cat === cat)

  const close = useCallback(() => setOpenIdx(null), [])
  const step = useCallback((d) => setOpenIdx((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length])

  useEffect(() => {
    if (openIdx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    window.__lenis?.stop()
    return () => {
      window.removeEventListener('keydown', onKey)
      window.__lenis?.start()
    }
  }, [openIdx, close, step])

  return (
    <section id="projects" className="section-pad">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="eyebrow">Selected work</p>
            <h2 className="mt-3 text-fluid-h2 font-semibold">Spaces we’ve brought to life.</h2>
          </div>
          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {PROJECT_CATS.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={cn(
                  'relative rounded-full px-5 py-2 text-sm font-medium transition-colors',
                  cat === c ? 'text-white' : 'text-fg hover:bg-brand/10',
                )}
              >
                {cat === c && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-forest dark:bg-sage/30" />}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <LayoutGroup>
          <motion.div layout className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
            <AnimatePresence mode="popLayout">
              {items.map((p, i) => (
                <motion.figure
                  layout
                  key={p.id}
                  initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
                  animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative break-inside-avoid overflow-hidden rounded-3xl"
                >
                  <button onClick={() => setOpenIdx(i)} className="block w-full" data-cursor="View" aria-label={`Open ${p.title}`}>
                    <img
                      src={p.img}
                      alt={`${p.title}, ${p.cat} project`}
                      width="800"
                      height={p.h === 'tall' ? 1000 : 640}
                      loading="lazy"
                      className={cn('w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110', p.h === 'tall' ? 'aspect-[4/5]' : 'aspect-[5/4]')}
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 translate-y-4 bg-gradient-to-t from-forest-900/85 to-transparent p-5 text-left text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      <p className="text-xs uppercase tracking-widest text-sage-200">{p.cat}</p>
                      <p className="font-serif text-xl">{p.title}</p>
                    </figcaption>
                  </button>
                </motion.figure>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <AnimatePresence>
        {openIdx !== null && items[openIdx] && (
          <motion.div
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={items[openIdx].title}
          >
            <motion.img
              key={items[openIdx].id}
              src={items[openIdx].img}
              alt={items[openIdx].title}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) step(1)
                else if (info.offset.x > 80) step(-1)
              }}
              onClick={(e) => e.stopPropagation()}
            />
            <button onClick={close} className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white" aria-label="Close">
              <Icon name="X" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); step(-1) }} className="absolute left-3 grid h-11 w-11 rotate-180 place-items-center rounded-full bg-white/15 text-white" aria-label="Previous">
              <Icon name="ArrowRight" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); step(1) }} className="absolute right-3 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white" aria-label="Next">
              <Icon name="ArrowRight" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
