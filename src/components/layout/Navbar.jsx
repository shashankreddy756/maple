import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '../ui/Icon'
import MagneticButton from '../ui/MagneticButton'
import { NAV } from '../../data/site'
import { scrollToId, cn } from '../../lib/utils'
import useActiveSection from '../../hooks/useActiveSection'

const IDS = NAV.map((n) => n.id)

export default function Navbar() {
  const active = useActiveSection(IDS)
  const [scrolled, setScrolled] = useState(() => window.scrollY > 40)
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(null)
  const menuToggleRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) window.__lenis?.stop()
    else window.__lenis?.start()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = open ? 'hidden' : previousOverflow
    return () => {
      document.body.style.overflow = previousOverflow
      if (open) window.__lenis?.start()
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const focusable = menuRef.current?.querySelectorAll('button:not([disabled]), a[href]')
    const first = focusable?.[0]
    const last = focusable?.[focusable.length - 1]
    first?.focus()

    const handleMenuKeys = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
      } else if (event.key === 'Tab' && first && last) {
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', handleMenuKeys)
    return () => {
      window.removeEventListener('keydown', handleMenuKeys)
      menuToggleRef.current?.focus()
    }
  }, [open])

  const go = (id) => {
    setOpen(false)
    if (window.location.pathname.startsWith('/services/')) {
      window.history.pushState({}, '', '/')
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
    setTimeout(() => scrollToId(id), 100)
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={cn(
            'border-b border-green-900/10 bg-white backdrop-blur-xl transition-shadow duration-300',
            scrolled ? 'shadow-md' : 'shadow-none',
          )}
        >
          <nav
            aria-label="Main"
            className={cn('mx-auto flex w-full max-w-[1480px] items-center justify-between px-5 transition-[height] duration-300 sm:px-8 lg:px-10', scrolled ? 'h-[68px]' : 'h-[76px]')}
          >
            <button onClick={() => go('home')} className="flex shrink-0 items-center gap-2.5 text-left" aria-label="Maple Landscapes home">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-green-900/15 bg-green-900 text-white shadow-sm transition-transform duration-300 hover:scale-105">
                <Icon name="Leaf" size={18} />
              </span>
              <span className="hidden font-serif text-[19px] font-semibold uppercase tracking-[0.13em] text-green-900 min-[390px]:inline sm:text-[21px]">
                Maple Landscapes
              </span>
            </button>

            <ul className="hidden items-center gap-1 xl:flex">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => go(n.id)}
                    className={cn(
                      'relative inline-flex min-h-11 items-center px-3 text-[13px] font-bold uppercase tracking-[0.18em] text-green-900/70 transition-colors duration-200 hover:text-green-900 focus-visible:text-green-900',
                    )}
                    aria-current={active === n.id ? 'location' : undefined}
                    onMouseEnter={() => setHovered(n.id)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(n.id)}
                    onBlur={() => setHovered(null)}
                  >
                    {n.label}
                    {(hovered === n.id || (!hovered && active === n.id)) && (
                      <motion.span
                        layoutId="navbar-underline"
                        className="absolute bottom-2 left-3 right-3 h-px bg-green-900"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <MagneticButton as="button" onClick={() => go('contact')} className="hidden !rounded-full !bg-green-900 !px-6 !py-3 !text-white shadow-md hover:!bg-green-950 sm:inline-flex">
                Get a Free Quote
              </MagneticButton>
              <button
                ref={menuToggleRef}
                className="grid h-10 w-10 place-items-center rounded-full text-green-900 transition-colors hover:bg-green-900/10 focus-visible:bg-green-900/10 xl:hidden"
                onClick={() => setOpen((o) => !o)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls="mobile-navigation"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={open ? 'x' : 'm'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }} className="block">
                    <Icon name={open ? 'X' : 'Menu'} />
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-40 flex flex-col justify-center overflow-y-auto bg-green-900 px-7 pb-10 pt-24 text-white xl:hidden sm:px-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ul className="mx-auto w-full max-w-lg divide-y divide-white/15">
              {NAV.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 + i * 0.035 }}>
                  <button onClick={() => go(n.id)} className="flex w-full items-center justify-between py-4 text-left font-serif text-3xl font-bold text-white transition-colors hover:text-green-200 focus-visible:text-green-200" aria-current={active === n.id ? 'location' : undefined}>
                    {n.label}
                    <Icon name="ArrowRight" size={19} className="opacity-60" />
                  </button>
                </motion.li>
              ))}
            </ul>
              <MagneticButton as="button" onClick={() => go('contact')} className="mx-auto mt-8 w-full max-w-lg !bg-stone-50 !text-green-900 hover:!bg-stone-100">
              Get a Free Quote
            </MagneticButton>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
