import { useRef } from 'react'
import { isCoarsePointer, prefersReducedMotion } from '../../lib/utils'

export default function TiltCard({ children, className = '', max = 8, ...rest }) {
  const ref = useRef(null)

  const move = (e) => {
    if (isCoarsePointer() || prefersReducedMotion()) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateZ(0)`
  }
  const leave = () => {
    const el = ref.current
    if (el) el.style.transform = 'perspective(900px) rotateX(0) rotateY(0)'
  }

  return (
    <div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      className={`relative transition-transform duration-300 ease-out will-change-transform ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
