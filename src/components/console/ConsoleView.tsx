import { useEffect, useRef, useState } from 'react'
import type { Language } from '../../language/language'
import type { ThemeName } from '../../theme/themes'
import { useTerminal } from './useTerminal'

interface ConsoleViewProps {
  language: Language
  onThemeChange: (name: ThemeName) => void
  onExit: () => void
}

const BANNER_LINE_COUNT = 5

export function ConsoleView({ language, onThemeChange, onExit }: ConsoleViewProps) {
  const { lines, banner, submit, historyUp, historyDown, autocomplete } = useTerminal(language, onThemeChange, onExit)
  const [value, setValue] = useState('')
  const screenRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const bannerShown = useRef(false)

  useEffect(() => {
    if (!bannerShown.current) {
      bannerShown.current = true
      banner()
    }
  }, [banner])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    if (screenRef.current) {
      screenRef.current.scrollTop = screenRef.current.scrollHeight
    }
  }, [lines])

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      submit(value)
      setValue('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setValue((v) => historyUp(v))
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setValue((v) => historyDown(v))
    } else if (e.key === 'Tab') {
      e.preventDefault()
      setValue((v) => autocomplete(v))
    }
  }

  return (
    <div className="console-view">
      <div className="wrap">
        <div className="panel">
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
            <button className="btn" onClick={onExit}>
              ◂ volver a vista normal
            </button>
          </div>
          <div className="screen" ref={screenRef}>
            {lines.map((line, i) => {
              const isBannerLine = i < BANNER_LINE_COUNT
              const style = isBannerLine ? ({ '--line-index': i } as React.CSSProperties) : undefined
              const animClass = isBannerLine ? ' line-in' : ''
              return line.kind === 'prompt' ? (
                <div className={`prompt-line${animClass}`} style={style} key={line.id}>
                  <span className="prompt">
                    <b>joaquin</b>@portfolio<span className="dim">:~$</span>
                  </span>
                  <span className="cmdtext">{line.content}</span>
                </div>
              ) : (
                <div
                  className={`line out${animClass}${line.variant ? ` ${line.variant}` : ''}`}
                  style={style}
                  key={line.id}
                  dangerouslySetInnerHTML={{ __html: line.content }}
                />
              )
            })}
          </div>
          <div className="inputrow">
            <span className="prompt">
              <b>joaquin</b>@portfolio<span className="dim">:~$</span>
            </span>
            <input
              ref={inputRef}
              className="cmdline"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder="escribí 'help' para empezar…"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="hint">
            tab: autocompletar · ↑/↓: historial · probá: whoami · ls · cat experiencia.md · cat proyectos/wmca
          </div>
        </div>
      </div>
    </div>
  )
}
