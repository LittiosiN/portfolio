export const THEMES = [
  'dracula',
  'nord',
  'tokyo-night',
  'gruvbox',
  'monokai',
  'solarized-dark',
  'solarized-light',
] as const

export type ThemeName = (typeof THEMES)[number]

export const THEME_SWATCH: Record<ThemeName, string> = {
  dracula: '#ff79c6',
  nord: '#88c0d0',
  'tokyo-night': '#7aa2f7',
  gruvbox: '#fabd2f',
  monokai: '#a6e22e',
  'solarized-dark': '#2aa198',
  'solarized-light': '#268bd2',
}

export const THEME_LABEL: Record<ThemeName, string> = {
  dracula: 'dracula',
  nord: 'nord',
  'tokyo-night': 'tokyo night',
  gruvbox: 'gruvbox',
  monokai: 'monokai',
  'solarized-dark': 'sol. dark',
  'solarized-light': 'sol. light',
}

const STORAGE_KEY = 'cv-theme'

export function isThemeName(value: string): value is ThemeName {
  return (THEMES as readonly string[]).includes(value)
}

export function loadStoredTheme(): ThemeName {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && isThemeName(saved)) return saved
  } catch {
    // localStorage puede no estar disponible (modo privado, etc.)
  }
  return 'dracula'
}

export function persistTheme(name: ThemeName) {
  try {
    localStorage.setItem(STORAGE_KEY, name)
  } catch {
    // no crítico si falla
  }
}

export function applyThemeToDocument(name: ThemeName) {
  const root = document.documentElement
  if (name === 'dracula') {
    root.removeAttribute('data-scheme')
  } else {
    root.setAttribute('data-scheme', name)
  }
}
