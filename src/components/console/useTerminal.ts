import { useCallback, useMemo, useRef, useState } from 'react'
import { buildFS, buildProyectos } from '../../data/consoleFs'
import type { Language } from '../../language/language'
import { THEMES, isThemeName, type ThemeName } from '../../theme/themes'

export interface TerminalLine {
  id: number
  kind: 'prompt' | 'output'
  content: string // HTML de salida, o texto plano del comando tipeado (ya escapado si es prompt)
  variant?: 'ok' | 'warn' | 'bad'
}

const AUTOCOMPLETE_LIST = [
  'help',
  'whoami',
  'ls',
  'ls proyectos/',
  'cat experiencia.md',
  'cat experiencia-temprana.md',
  'cat formacion.md',
  'cat ia-workflow.md',
  'cat liderazgo.md',
  'cat contacto.txt',
  'cat proyectos/newsroom-stack',
  'cat proyectos/wmca',
  'theme dracula',
  'theme nord',
  'clear',
  'exit',
]

const HELP_HTML = `<span class="h1">Comandos disponibles</span>`

const HELP_GRID = [
  ['help', 'esta ayuda'],
  ['whoami', 'quién soy'],
  ['ls', 'listar archivos del directorio actual'],
  ['ls proyectos/', 'listar proyectos técnicos'],
  ['cat &lt;archivo&gt;', 'mostrar contenido (ej: cat experiencia.md)'],
  ['cat proyectos/&lt;nombre&gt;', 'detalle de un proyecto'],
  ['theme &lt;nombre&gt;', 'cambiar tema'],
  ['clear', 'limpiar la pantalla'],
  ['exit', 'volver a la vista normal'],
]

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export function useTerminal(language: Language, onThemeChange: (name: ThemeName) => void, onExit: () => void) {
  const [lines, setLines] = useState<TerminalLine[]>([])
  const idRef = useRef(0)
  const nextId = () => ++idRef.current

  const history = useRef<string[]>([])
  const historyIdx = useRef(0)

  const FS = useMemo(() => buildFS(language), [language])
  const PROYECTOS = useMemo(() => buildProyectos(language), [language])

  const push = useCallback((content: string, kind: TerminalLine['kind'] = 'output', variant?: TerminalLine['variant']) => {
    setLines((prev) => [...prev, { id: nextId(), kind, content, variant }])
  }, [])

  const banner = useCallback(() => {
    push('<span class="h1">┌──────────────────────────────────────────────┐</span>')
    push('<span class="h1">│  joaquin@portfolio</span> <span class="dim">— CV interactivo</span>              <span class="h1">│</span>')
    push('<span class="h1">└──────────────────────────────────────────────┘</span>')
    push('Escribí <span class="ok">help</span> para ver los comandos disponibles.')
    push('')
  }, [push])

  const clear = useCallback(() => setLines([]), [])

  const runHelp = useCallback(() => {
    push(HELP_HTML)
    const grid = HELP_GRID.map(([k, v]) => `<span class="k h2" style="color:var(--accent)">${k}</span><span>${v}</span>`).join('')
    push(`<div class="helpgrid line">${grid}</div>`)
  }, [push])

  const runLs = useCallback(
    (path: string) => {
      if (path === 'proyectos/' || path === 'proyectos') {
        push(Object.keys(PROYECTOS).map((k) => `<span class="h2">${k}</span>`).join('   '))
        return
      }
      push(Object.keys(FS).map((k) => `<span class="ok">${k}</span>`).join('   ') + '   <span class="h2">proyectos/</span>')
    },
    [push, FS, PROYECTOS],
  )

  const runCat = useCallback(
    (arg: string) => {
      if (!arg) {
        push('cat: falta el nombre de archivo', 'output', 'warn')
        return
      }
      if (arg.startsWith('proyectos/')) {
        const key = arg.slice('proyectos/'.length)
        if (PROYECTOS[key]) push(PROYECTOS[key])
        else push(`cat: proyectos/${key}: no existe. Probá: ls proyectos/`, 'output', 'bad')
        return
      }
      if (FS[arg]) {
        push(FS[arg])
        return
      }
      push(`cat: ${arg}: no existe. Probá: ls`, 'output', 'bad')
    },
    [push, FS, PROYECTOS],
  )

  const runTheme = useCallback(
    (arg: string) => {
      if (!arg) {
        push(`uso: theme &lt;${THEMES.join('|')}&gt;`, 'output', 'warn')
        return
      }
      if (isThemeName(arg)) {
        onThemeChange(arg)
        push(`tema aplicado: ${arg}`, 'output', 'ok')
      } else {
        push(`theme: '${arg}' no reconocido. Opciones: ${THEMES.join(', ')}`, 'output', 'bad')
      }
    },
    [push, onThemeChange],
  )

  const runCommand = useCallback(
    (raw: string) => {
      const cmd = raw.trim()
      push(escapeHtml(raw), 'prompt')
      if (cmd === '') return

      const [base, ...rest] = cmd.split(/\s+/)
      const arg = rest.join(' ')

      switch (base) {
        case 'help':
          runHelp()
          break
        case 'whoami':
          push(FS['whoami.txt'])
          break
        case 'clear':
          clear()
          return
        case 'ls':
          runLs(arg)
          break
        case 'cat':
          runCat(arg)
          break
        case 'exit':
          onExit()
          return
        case 'theme':
          runTheme(arg)
          break
        case 'contacto':
          push(FS['contacto.txt'])
          break
        default:
          push(`comando no encontrado: ${base}. Probá <span class="ok">help</span>`, 'output', 'bad')
      }
    },
    [push, clear, runHelp, runLs, runCat, runTheme, onExit, FS],
  )

  const submit = useCallback(
    (value: string) => {
      runCommand(value)
      if (value.trim()) {
        history.current.push(value)
      }
      historyIdx.current = history.current.length
    },
    [runCommand],
  )

  const historyUp = useCallback((current: string): string => {
    if (historyIdx.current > 0) {
      historyIdx.current -= 1
      return history.current[historyIdx.current] ?? ''
    }
    return current
  }, [])

  const historyDown = useCallback((current: string): string => {
    if (historyIdx.current < history.current.length) {
      historyIdx.current += 1
      return history.current[historyIdx.current] ?? ''
    }
    return current
  }, [])

  const autocomplete = useCallback((value: string): string => {
    const match = AUTOCOMPLETE_LIST.find((c) => c.startsWith(value))
    return match ?? value
  }, [])

  return { lines, banner, submit, historyUp, historyDown, autocomplete }
}
