import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useAppStore } from '../../store/useAppStore'

export default function Preloader() {
  const setLoaded = useAppStore((s) => s.setLoaded)
  const reduceMotion = useReducedMotion()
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
    if (reduceMotion) {
      setShow(false)
      setLoaded(true)
      try {
        sessionStorage.setItem('maple-seen', '1')
      } catch {}
      return
    }
    const t = setTimeout(() => {
      setShow(false)
      setLoaded(true)
      try {
        sessionStorage.setItem('maple-seen', '1')
      } catch {}
    }, 900)
    return () => clearTimeout(t)
  }, [show, setLoaded, reduceMotion])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-green-900 text-white"
          exit={reduceMotion ? { opacity: 0, transition: { duration: 0.01 } } : { clipPath: 'ellipse(0% 0% at 50% 0%)', transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
          initial={reduceMotion ? false : { clipPath: 'ellipse(150% 150% at 50% 0%)' }}
          role="status"
          aria-label="Loading Maple Landscapes"
        >
          <svg viewBox="0 0 120 140" className="h-28 w-24 text-green-200" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <motion.path
              d="M60 132 V60"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            />
            <motion.path
              d="M60 84 C30 82 18 62 20 40 C44 40 60 56 60 84 Z"
              className="text-green-200"
              fill="currentColor"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.65 }}
              transition={{ duration: 0.9, delay: 0.6 }}
            />
            <motion.path
              d="M60 66 C90 64 102 44 100 22 C76 22 60 38 60 66 Z"
              className="text-amber-600"
              fill="currentColor"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.75 }}
              transition={{ duration: 0.9, delay: 1 }}
              stroke="currentColor"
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
