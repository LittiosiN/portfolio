export const LANGUAGES = ['es', 'en'] as const

export type Language = (typeof LANGUAGES)[number]

export const LANGUAGE_LABEL: Record<Language, string> = {
  es: 'ES',
  en: 'EN',
}

const STORAGE_KEY = 'cv-language'

export function isLanguage(value: string): value is Language {
  return (LANGUAGES as readonly string[]).includes(value)
}

export function loadStoredLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && isLanguage(saved)) return saved
  } catch {
    // localStorage puede no estar disponible (modo privado, etc.)
  }
  return 'es'
}

export function persistLanguage(lang: Language) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // no crítico si falla
  }
}
