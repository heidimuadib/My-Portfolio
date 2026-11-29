import { useCallback, useEffect, useState } from 'react'
import { getInitialTheme, setTheme, type Theme } from '@/lib/theme'

export function useTheme(): { theme: Theme; toggleTheme: () => Promise<void> } {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme)
  useEffect(() => {
    // Keeps other open tabs in step when the visitor flips the toggle in one of them.
    const sync = () => {
      const next = getInitialTheme()
      setThemeState(next)
      document.documentElement.dataset.theme = next
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#111110' : '#faf9f6')
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  /** Resolves when the cross-fade has finished. */
  const toggleTheme = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setThemeState(next)
    return setTheme(next)
  }, [theme])

  return { theme, toggleTheme }
}
