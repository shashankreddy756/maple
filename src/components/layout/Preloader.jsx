import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAppStore } from '../../store/useAppStore'

export default function Preloader() {
  const setLoaded = useAppStore((s) => s.setLoaded)
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem('maple-seen')
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!show) {
      setLoaded(true)
      return
    }
    const t = setTimeout(() => {
      setShow(false)
      setLoaded(true)
      try {
        sessionStorage.setItem('maple-seen', '1')
      } catch {}
    }, 2200)
    return () => clearTimeout(t)
  }, [show, setLoaded])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-forest text-cream"
          exit={{ clipPath: 'ellipse(0% 0% at 50% 0%)', transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
          initial={{ clipPath: 'ellipse(150% 150% at 50% 0%)' }}
          role="status"
          aria-label="Loading Maple Landscapes"
        >
          <svg viewBox="0 0 120 140" className="h-28 w-24" fill="none" stroke="#8FA98A" strokeWidth="3" strokeLinecap="round">
            <motion.path
              d="M60 132 V60"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            />
            <motion.path
              d="M60 84 C30 82 18 62 20 40 C44 40 60 56 60 84 Z"
              initial={{ pathLength: 0, fill: 'rgba(143,169,138,0)' }}
              animate={{ pathLength: 1, fill: 'rgba(143,169,138,0.5)' }}
              transition={{ duration: 0.9, delay: 0.6 }}
            />
            <motion.path
              d="M60 66 C90 64 102 44 100 22 C76 22 60 38 60 66 Z"
              initial={{ pathLength: 0, fill: 'rgba(200,100,59,0)' }}
              animate={{ pathLength: 1, fill: 'rgba(200,100,59,0.6)' }}
              transition={{ duration: 0.9, delay: 1 }}
              stroke="#C8643B"
            />
          </svg>
          <motion.p
            className="mt-5 font-serif text-3xl tracking-wide"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
          >
            Maple Landscapes
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
