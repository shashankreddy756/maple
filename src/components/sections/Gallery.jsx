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
    <section id="projects" className="section-pad bg-[#f8f8f4] text-green-950">
      <div className="container-x">
        <Reveal className="mb-10 flex flex-col justify-between gap-8 border-b border-green-900/15 pb-8 lg:mb-12 lg:flex-row lg:items-end lg:gap-12 lg:pb-10">
          <div className="max-w-2xl">
            <p className="eyebrow">Selected work</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl lg:text-5xl">Spaces we’ve brought to life.</h2>
          </div>
          <div role="tablist" aria-label="Filter projects" className="flex max-w-full gap-1 overflow-x-auto pb-1 lg:justify-end">
            {PROJECT_CATS.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={cn(
                  'relative shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition-colors sm:px-5',
                  cat === c ? 'text-white' : 'text-green-900/75 hover:bg-green-900/10 hover:text-green-950',
                )}
              >
                {cat === c && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-green-900" />}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <LayoutGroup>
          <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[128px] lg:grid-cols-12 lg:gap-5">
            <AnimatePresence mode="popLayout">
              {items.map((p, i) => (
                <motion.figure
                  layout
                  key={p.id}
                  initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
                  animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={cn('group relative overflow-hidden rounded-[1.5rem] bg-green-900 lg:col-span-4 lg:row-span-2', i === 0 && 'lg:col-span-7 lg:row-span-4', i === 1 && 'lg:col-span-5 lg:row-span-2', i === 2 && 'lg:col-span-5 lg:row-span-2')}
                >
                  <button onClick={() => setOpenIdx(i)} className="block h-full w-full text-left" data-cursor="View" aria-label={`Open ${p.title}`}>
                    <img
                      src={p.img}
                      alt={`${p.title}, ${p.cat} project`}
                      width="1000"
                      height={800}
                      loading="lazy"
                      className="h-full min-h-[300px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] lg:min-h-0"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-green-950/85 via-green-950/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-left text-white sm:p-6">
                      <span>
                        <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">{p.cat} <span className="px-1">/</span> 0{i + 1}</span>
                        <span className="font-serif text-2xl sm:text-3xl">{p.title}</span>
                      </span>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/50 text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-green-950" aria-hidden="true">
                        <Icon name="ArrowUpRight" size={18} />
                      </span>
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
            className="fixed inset-0 z-[85] flex items-center justify-center bg-green-950/95 p-4"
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
