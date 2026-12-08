import { useCallback, useState } from 'react'
import './App.css'
import { TopBar } from './components/TopBar'
import { NormalView } from './components/NormalView'
import { ConsoleView } from './components/console/ConsoleView'
import { useTheme } from './theme/useTheme'

function App() {
  const { theme, setTheme } = useTheme()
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
        consoleActive={consoleActive}
        onToggleConsole={toggleConsole}
        onDownloadPdf={downloadPdf}
      />
      {consoleActive ? (
        <ConsoleView onThemeChange={setTheme} onExit={enterNormal} />
      ) : (
        <NormalView onEnterConsole={enterConsole} />
      )}
    </>
  )
}

export default App
