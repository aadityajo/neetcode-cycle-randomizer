import { Code2, Moon, Sun } from 'lucide-react'
import { useState, useEffect } from 'react'

export function Header() {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem('theme')
    if (stored) return stored === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <header className="sticky top-0 z-30 bg-surface-900/80 dark:bg-surface-950/80 backdrop-blur-md border-b border-surface-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-1.5 rounded-lg bg-brand-500/20 ring-1 ring-brand-500/40">
            <Code2 className="w-5 h-5 text-brand-400" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-white leading-none">NeetCode</h1>
            <p className="text-xs text-surface-400 leading-none mt-0.5">Cycle Randomizer</p>
          </div>
        </div>

        <button
          onClick={() => setDark(d => !d)}
          aria-label="Toggle dark mode"
          className="p-2 rounded-lg text-surface-400 hover:text-white hover:bg-surface-700 transition-colors"
        >
          {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </header>
  )
}
