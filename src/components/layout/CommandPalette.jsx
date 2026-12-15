import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '../ui/Icon'
import { NAV, waLink } from '../../data/site'
import { SERVICES } from '../../data/content'
import { scrollToId } from '../../lib/utils'
import { useAppStore } from '../../store/useAppStore'

export default function CommandPalette() {
  const { paletteOpen, setPaletteOpen, setActiveService } = useAppStore()
  const [q, setQ] = useState('')
  const input = useRef(null)

  const items = useMemo(
    () => [
      ...NAV.map((n) => ({ label: `Go to ${n.label}`, run: () => scrollToId(n.id) })),
      ...SERVICES.map((s) => ({ label: `Service: ${s.title}`, run: () => { scrollToId('services'); setActiveService(s) } })),
      { label: 'Chat on WhatsApp', run: () => window.open(waLink(), '_blank', 'noopener') },
    ],
    [setActiveService],
  )
  const results = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()))

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen(!useAppStore.getState().paletteOpen)
      }
      if (e.key === 'Escape') setPaletteOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setPaletteOpen])

  useEffect(() => {
    if (paletteOpen) {
      setQ('')
      setTimeout(() => input.current?.focus(), 50)
    }
  }, [paletteOpen])

  const run = (item) => {
    setPaletteOpen(false)
    setTimeout(item.run, 150)
  }

  return (
    <AnimatePresence>
      {paletteOpen && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-start justify-center bg-green-950/50 px-4 pt-[15vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setPaletteOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Quick search"
        >
          <motion.div
            initial={{ y: -20, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-green-900/10 px-5 py-4">
              <Icon name="Search" size={18} />
              <input
                ref={input}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && results[0] && run(results[0])}
                placeholder="Jump to a section or service..."
                className="w-full bg-transparent text-base outline-none placeholder:text-stone-600"
                aria-label="Search sections and services"
              />
              <kbd className="rounded bg-green-900/10 px-2 py-0.5 text-xs text-stone-600">Esc</kbd>
            </div>
            <ul className="max-h-72 overflow-auto p-2">
              {results.length === 0 && <li className="px-4 py-6 text-center text-sm text-stone-600">No results</li>}
              {results.map((r) => (
                <li key={r.label}>
                  <button onClick={() => run(r)} className="w-full rounded-xl px-4 py-3 text-left text-sm hover:bg-green-900/10 focus-visible:bg-green-900/10">
                    {r.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
