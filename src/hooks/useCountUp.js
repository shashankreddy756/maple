import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/utils'

export default function useCountUp(target, duration = 1800) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      setVal(target)
      return
    }
    let raf
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        obs.disconnect()
        const start = performance.now()
        const step = (now) => {
          const p = Math.min((now - start) / duration, 1)
          setVal(Math.round(target * (1 - Math.pow(1 - p, 3))))
          if (p < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
      },
      { threshold: 0.4 },
    )
    obs.observe(el)
    return () => {
      obs.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [target, duration])
  return [ref, val]
}
