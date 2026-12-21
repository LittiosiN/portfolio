import { useState } from 'react'
import { isLanguage, LANGUAGES, LANGUAGE_LABEL, type Language } from '../language/language'
import { isThemeName, THEMES, THEME_LABEL, THEME_SWATCH, type ThemeName } from '../theme/themes'

interface TopBarProps {
  theme: ThemeName
  onThemeChange: (name: ThemeName) => void
  language: Language
  onLanguageChange: (lang: Language) => void
  consoleActive: boolean
  onToggleConsole: () => void
  onDownloadPdf: () => void
}

export function TopBar({
  theme,
  onThemeChange,
  language,
  onLanguageChange,
  consoleActive,
  onToggleConsole,
  onDownloadPdf,
}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="topbar">
      <span className="who">joaquin@portfolio<span className="block-cursor" aria-hidden="true" /></span>

      <div className={`topbar-menu${menuOpen ? ' open' : ''}`}>
        <select
          className="select"
          value={language}
          onChange={(e) => {
            const value = e.target.value
            if (isLanguage(value)) onLanguageChange(value)
          }}
          aria-label="Idioma"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang} value={lang}>
              {LANGUAGE_LABEL[lang]}
            </option>
          ))}
        </select>

        <span className="topbar-sep" />

        <div className="theme-select">
          <i style={{ background: THEME_SWATCH[theme] }} />
          <select
            className="select"
            value={theme}
            onChange={(e) => {
              const value = e.target.value
              if (isThemeName(value)) onThemeChange(value)
            }}
            aria-label="Tema"
          >
            {THEMES.map((name) => (
              <option key={name} value={name}>
                {THEME_LABEL[name]}
              </option>
            ))}
          </select>
        </div>

        <button
          className="btn primary topbar-console-btn"
          onClick={() => {
            onToggleConsole()
            setMenuOpen(false)
          }}
        >
          {consoleActive ? '◂ volver a vista normal' : '▸ modo consola'}
        </button>
      </div>

      <button className="btn" onClick={onDownloadPdf}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12" />
          <path d="M6 11l6 6 6-6" />
          <path d="M5 21h14" />
        </svg>
        descargar PDF
      </button>

      <button
        className="btn topbar-menu-toggle"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Más opciones"
        aria-expanded={menuOpen}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </svg>
      </button>
    </div>
  )
}
