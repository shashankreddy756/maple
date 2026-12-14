import { create } from 'zustand'

const initialTheme = () => {
  try {
    const t = localStorage.getItem('maple-theme')
    if (t) return t
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export const useAppStore = create((set, get) => ({
  theme: initialTheme(),
  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem('maple-theme', next)
    } catch {}
    document.documentElement.setAttribute('data-theme', next)
    set({ theme: next })
  },
  loaded: false,
  setLoaded: (loaded) => set({ loaded }),
  cursor: { label: '', hover: false },
  setCursor: (cursor) => set({ cursor }),
  activeService: null,
  setActiveService: (activeService) => set({ activeService }),
  paletteOpen: false,
  setPaletteOpen: (paletteOpen) => set({ paletteOpen }),
}))
