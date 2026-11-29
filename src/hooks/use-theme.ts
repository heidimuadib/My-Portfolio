import { useCallback, useEffect, useState } from 'react'
import { getInitialTheme, setTheme, type Theme } from '@/lib/theme'
import { readStorage, STORAGE_KEYS } from '@/lib/storage'

export function useTheme(): { theme: Theme; toggleTheme: () => Promise<void> } {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme)
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const sync = () => {
      const saved = readStorage(STORAGE_KEYS.theme)
      const next = saved === 'light' || saved === 'dark' ? saved : media.matches ? 'dark' : 'light'
      setThemeState(next)
      document.documentElement.dataset.theme = next
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#111110' : '#faf9f6')
    }
    media.addEventListener('change', sync)
    window.addEventListener('storage', sync)
    return () => { media.removeEventListener('change', sync); window.removeEventListener('storage', sync) }
  }, [])

  /** Resolves when the cross-fade has finished. */
  const toggleTheme = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setThemeState(next)
    return setTheme(next)
  }, [theme])

  return { theme, toggleTheme }
}
