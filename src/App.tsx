import { useCallback, useState } from 'react'
import './App.css'
import { TopBar } from './components/TopBar'
import { NormalView } from './components/NormalView'
import { ConsoleView } from './components/console/ConsoleView'
import { useLanguage } from './language/useLanguage'
import { useTheme } from './theme/useTheme'

function App() {
  const { theme, setTheme } = useTheme()
  const { language, setLanguage } = useLanguage()
  const [consoleActive, setConsoleActive] = useState(false)

  const enterConsole = useCallback(() => setConsoleActive(true), [])
  const enterNormal = useCallback(() => setConsoleActive(false), [])
  const toggleConsole = useCallback(() => setConsoleActive((v) => !v), [])

  const downloadPdf = useCallback(() => {
    setConsoleActive(false)
    // el cambio de vista necesita un tick de render antes de abrir el diálogo de impresión
    setTimeout(() => window.print(), 50)
  }, [])

  return (
    <>
      <TopBar
        theme={theme}
        onThemeChange={setTheme}
        language={language}
        onLanguageChange={setLanguage}
        consoleActive={consoleActive}
        onToggleConsole={toggleConsole}
        onDownloadPdf={downloadPdf}
      />
      {consoleActive ? (
        <ConsoleView language={language} onThemeChange={setTheme} onExit={enterNormal} />
      ) : (
        <NormalView language={language} onEnterConsole={enterConsole} />
      )}
    </>
  )
}

export default App
