export const THEMES = [
  'dracula',
  'nord',
  'gruvbox',
  'monokai',
  'solarized-dark',
  'solarized-light',
  'github-light',
] as const

export type ThemeName = (typeof THEMES)[number]

export const THEME_SWATCH: Record<ThemeName, string> = {
  dracula: '#ff79c6',
  nord: '#88c0d0',
  gruvbox: '#fabd2f',
  monokai: '#a6e22e',
  'solarized-dark': '#2aa198',
  'solarized-light': '#268bd2',
  'github-light': '#0969da',
}

export const THEME_LABEL: Record<ThemeName, string> = {
  dracula: 'Dracula',
  nord: 'Nord',
  gruvbox: 'Gruvbox',
  monokai: 'Monokai',
  'solarized-dark': 'Solarized Dark',
  'solarized-light': 'Solarized Light',
  'github-light': 'GitHub Light',
}

const STORAGE_KEY = 'cv-theme'

export function isThemeName(value: string): value is ThemeName {
  return (THEMES as readonly string[]).includes(value)
}

function prefersLightOs(): boolean {
  try {
    return window.matchMedia('(prefers-color-scheme: light)').matches
  } catch {
    return false
  }
}

export function loadStoredTheme(): ThemeName {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && isThemeName(saved)) return saved
  } catch {
    // localStorage puede no estar disponible (modo privado, etc.)
  }
  // sin preferencia guardada: usar el modo claro/oscuro del sistema operativo
  return prefersLightOs() ? 'github-light' : 'nord'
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
