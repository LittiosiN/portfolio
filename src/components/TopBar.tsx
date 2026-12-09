import { LANGUAGES, LANGUAGE_LABEL, type Language } from '../language/language'
import { THEMES, THEME_LABEL, THEME_SWATCH, type ThemeName } from '../theme/themes'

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
  return (
    <div className="topbar no-print">
      <div className="dots">
        <span className="dot r" />
        <span className="dot y" />
        <span className="dot g" />
      </div>
      <span className="who">joaquin@portfolio</span>
      <div className="themebar">
        {LANGUAGES.map((lang) => (
          <button
            key={lang}
            className={`swatch${language === lang ? ' active' : ''}`}
            onClick={() => onLanguageChange(lang)}
          >
            {LANGUAGE_LABEL[lang]}
          </button>
        ))}
      </div>
      <span className="topbar-sep" />
      <div className="themebar">
        {THEMES.map((name) => (
          <button
            key={name}
            className={`swatch${theme === name ? ' active' : ''}`}
            onClick={() => onThemeChange(name)}
          >
            <i style={{ background: THEME_SWATCH[name] }} />
            {THEME_LABEL[name]}
          </button>
        ))}
      </div>
      <button className="btn" onClick={onDownloadPdf}>
        ⭳ descargar PDF
      </button>
      <button className="btn primary" onClick={onToggleConsole}>
        {consoleActive ? '◂ volver a vista normal' : '▸ modo consola'}
      </button>
    </div>
  )
}
