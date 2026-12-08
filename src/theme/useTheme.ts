import { useCallback, useEffect, useState } from 'react'
import { applyThemeToDocument, loadStoredTheme, persistTheme, type ThemeName } from './themes'

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeName>(() => loadStoredTheme())

  useEffect(() => {
    applyThemeToDocument(theme)
  }, [theme])

  const setTheme = useCallback((name: ThemeName) => {
    setThemeState(name)
    persistTheme(name)
  }, [])

  return { theme, setTheme }
}
