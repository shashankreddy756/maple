import { useState } from 'react'
import useMagnetic from '../../hooks/useMagnetic'
import { cn } from '../../lib/utils'

export default function MagneticButton({ as: Tag = 'a', variant = 'primary', className = '', children, onClick, ...rest }) {
  const ref = useMagnetic(0.3)
  const [ripples, setRipples] = useState([])

  const handle = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const id = Date.now()
    setRipples((p) => [...p, { id, x: e.clientX - r.left, y: e.clientY - r.top }])
    setTimeout(() => setRipples((p) => p.filter((x) => x.id !== id)), 650)
    onClick?.(e)
  }

  return (
    <Tag
      ref={ref}
      onClick={handle}
      className={cn('btn', variant === 'primary' ? 'btn-primary' : 'btn-ghost', className)}
      {...rest}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute rounded-full bg-white/40"
          style={{ left: r.x, top: r.y, width: 10, height: 10, transform: 'translate(-50%,-50%)', animation: 'ripple 0.65s ease-out forwards' }}
        />
      ))}
    </Tag>
  )
}
