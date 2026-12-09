import { useCallback, useState } from 'react'
import { loadStoredLanguage, persistLanguage, type Language } from './language'

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(() => loadStoredLanguage())

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
    persistLanguage(lang)
  }, [])

  return { language, setLanguage }
}
