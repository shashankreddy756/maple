export const cn = (...c) => c.filter(Boolean).join(' ')

export const scrollToId = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  const lenis = window.__lenis
  if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isCoarsePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches

export const track = (event, data = {}) => {
  // Plausible / GA4 placeholder. Replace with: window.plausible?.(event, { props: data })
  if (import.meta.env.DEV) console.info('[track]', event, data)
  window.plausible?.(event, { props: data })
}
