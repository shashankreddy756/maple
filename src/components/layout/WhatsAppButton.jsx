import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '../ui/Icon'
import { waLink } from '../../data/site'
import { track } from '../../lib/utils'

export default function WhatsAppButton({ staticMode = false }) {
  const [tip, setTip] = useState(false)
  useEffect(() => {
    if (staticMode) return undefined
    const t = setTimeout(() => setTip(true), 8000)
    const h = setTimeout(() => setTip(false), 16000)
    return () => {
      clearTimeout(t)
      clearTimeout(h)
    }
  }, [staticMode])

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex items-center gap-3">
      <AnimatePresence>
        {tip && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20 }}
            className="glass-solid hidden max-w-[220px] rounded-2xl px-4 py-3 text-sm shadow-md sm:block"
          >
            <button className="absolute -right-2 -top-2 rounded-full bg-white p-1 shadow" onClick={() => setTip(false)} aria-label="Dismiss">
              <Icon name="X" size={12} />
            </button>
            Hi! Want a free quote for your space?
          </motion.div>
        )}
      </AnimatePresence>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('whatsapp_click')}
        className={`relative grid h-14 w-14 place-items-center rounded-full bg-green-900 text-white${staticMode ? '' : ' shadow-xl'}`}
        aria-label="Chat with us on WhatsApp"
      >
        {!staticMode && <span className="absolute inset-0 animate-pulse-ring rounded-full bg-green-900" aria-hidden="true" />}
        <Icon name="MessageCircle" size={26} className="relative" />
      </a>
    </div>
  )
}
