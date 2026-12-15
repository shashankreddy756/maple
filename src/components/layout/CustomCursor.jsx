import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useAppStore } from '../../store/useAppStore'
import { isCoarsePointer, prefersReducedMotion } from '../../lib/utils'

// Soft follower circle. Native cursor is never hidden; this is purely additive.
export default function CustomCursor() {
  const dot = useRef(null)
  const cursor = useAppStore((s) => s.cursor)
  const setCursor = useAppStore((s) => s.setCursor)

  useEffect(() => {
    if (isCoarsePointer() || prefersReducedMotion()) return
    const el = dot.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' })
    const move = (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
    }
    const over = (e) => {
      const t = e.target.closest?.('a, button, [data-cursor]')
      if (!t) return setCursor({ label: '', hover: false })
      setCursor({ label: t.getAttribute('data-cursor') || '', hover: true })
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
    }
  }, [setCursor])

  return (
    <div
      ref={dot}
      className="cursor-dot pointer-events-none fixed left-0 top-0 z-[95] -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    >
      <div
        className={`flex items-center justify-center rounded-full bg-amber-600/80 text-[11px] font-bold uppercase tracking-wider text-white mix-blend-normal transition-all duration-300 ${
          cursor.label ? 'h-16 w-16' : cursor.hover ? 'h-10 w-10 opacity-60' : 'h-3 w-3'
        }`}
      >
        {cursor.label}
      </div>
    </div>
  )
}
