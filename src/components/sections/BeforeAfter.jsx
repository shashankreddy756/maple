import { useCallback, useRef, useState } from 'react'
import Reveal from '../ui/Reveal'
import { IMG } from '../../data/site'

export default function BeforeAfter() {
  const box = useRef(null)
  const [pos, setPos] = useState(50)
  const dragging = useRef(false)

  const update = useCallback((clientX) => {
    const r = box.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }, [])

  return (
    <section className="bg-cream py-8 text-forest sm:py-10 lg:py-12" aria-labelledby="ba-title">
      <div className="container-x">
        <Reveal className="mx-auto max-w-6xl text-center">
          <p className="eyebrow">Balcony makeover</p>
          <h2 id="ba-title" className="mt-2 text-[clamp(2rem,3.5vw,3.25rem)] font-semibold leading-[1.08]">
            From forgotten corner to favourite room.
          </h2>
          <p className="mt-2 text-sm text-stone-600 sm:text-base">Drag the handle to see the transformation.</p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-6 max-w-2xl sm:mt-8">
          <div
            ref={box}
            className="relative h-[36svh] min-h-[220px] max-h-[420px] select-none overflow-hidden rounded-3xl shadow-xl touch-none sm:h-[48svh] lg:h-[50svh]"
            onPointerDown={(e) => {
              dragging.current = true
              e.currentTarget.setPointerCapture(e.pointerId)
              update(e.clientX)
            }}
            onPointerMove={(e) => dragging.current && update(e.clientX)}
            onPointerUp={() => (dragging.current = false)}
            data-cursor="Drag"
          >
            <img src={IMG.after} alt="Balcony after the makeover, lush with plants" width="1400" height="875" className="absolute inset-0 h-full w-full object-cover" loading="lazy" draggable="false" />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <img src={IMG.before} alt="Balcony before the makeover, bare and empty" width="1400" height="875" className="h-full w-full object-cover grayscale-[40%]" loading="lazy" draggable="false" />
            </div>
            <span className="absolute left-4 top-4 rounded-full bg-green-950/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">Before</span>
            <span className="absolute right-4 top-4 rounded-full bg-amber-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">After</span>

            <div className="absolute inset-y-0 w-0.5 bg-stone-50" style={{ left: `${pos}%` }}>
              <div
                role="slider"
                tabIndex={0}
                aria-label="Before and after comparison"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(pos)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 4))
                  if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 4))
                }}
                className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-stone-50 text-green-900 shadow-xl"
              >
                <span aria-hidden="true" className="text-lg font-bold">↔</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
