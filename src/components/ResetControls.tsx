import { useRef } from 'react'
import { RefreshCw, Trash2, Download, Upload, CheckSquare, SkipBack } from 'lucide-react'
import type { AppState } from '@/types'

interface ResetControlsProps {
  state: AppState
  onResetCycle: () => void
  onResetAll: () => void
  onStartNextCycle: () => void
  onToggleExcludeCompleted: () => void
  onExportProgress: () => void
  onImportProgress: (json: string) => void
}

export function ResetControls({
  state,
  onResetCycle,
  onResetAll,
  onStartNextCycle,
  onToggleExcludeCompleted,
  onExportProgress,
  onImportProgress,
}: ResetControlsProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => {
      const text = ev.target?.result
      if (typeof text === 'string') onImportProgress(text)
    }
    reader.readAsText(file)
    // Reset input so the same file can be re-imported
    e.target.value = ''
  }

  return (
    <div className="rounded-2xl border border-surface-700/60 bg-surface-800/60 p-5">
      <h3 className="text-sm font-semibold text-surface-300 mb-4 uppercase tracking-wide">Controls & Settings</h3>

      <div className="flex flex-wrap gap-2">
        {/* Reset cycle */}
        <ControlBtn
          id="reset-cycle-btn"
          icon={<RefreshCw className="w-4 h-4" />}
          label="Reset Cycle"
          onClick={() => {
            if (confirm('Reset the current cycle? All "seen" markers will be cleared.')) {
              onResetCycle()
            }
          }}
          variant="default"
        />

        {/* Start next cycle */}
        <ControlBtn
          id="next-cycle-btn"
          icon={<SkipBack className="w-4 h-4" />}
          label="Start Next Cycle"
          onClick={onStartNextCycle}
          variant="brand"
          disabled={!state.cycleComplete}
          title={!state.cycleComplete ? 'Finish the current cycle first' : undefined}
        />

        {/* Exclude completed */}
        <ControlBtn
          id="toggle-exclude-completed-btn"
          icon={<CheckSquare className="w-4 h-4" />}
          label={state.excludeCompleted ? 'Include Completed' : 'Exclude Completed'}
          onClick={onToggleExcludeCompleted}
          variant={state.excludeCompleted ? 'active' : 'default'}
        />

        {/* Export */}
        <ControlBtn
          id="export-progress-btn"
          icon={<Download className="w-4 h-4" />}
          label="Export Progress"
          onClick={onExportProgress}
          variant="default"
        />

        {/* Import */}
        <ControlBtn
          id="import-progress-btn"
          icon={<Upload className="w-4 h-4" />}
          label="Import Progress"
          onClick={() => fileInputRef.current?.click()}
          variant="default"
        />
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          className="hidden"
          onChange={handleImportFile}
          aria-hidden="true"
        />

        {/* Reset all */}
        <ControlBtn
          id="reset-all-btn"
          icon={<Trash2 className="w-4 h-4" />}
          label="Reset All Data"
          onClick={() => {
            if (confirm('⚠️ This will delete ALL progress including completed problems. Are you sure?')) {
              onResetAll()
            }
          }}
          variant="danger"
        />
      </div>
    </div>
  )
}

// ─── Sub-component ───────────────────────────────────────────────────────────

interface ControlBtnProps {
  id: string
  icon: React.ReactNode
  label: string
  onClick: () => void
  variant: 'default' | 'brand' | 'danger' | 'active'
  disabled?: boolean
  title?: string
}

function ControlBtn({ id, icon, label, onClick, variant, disabled, title }: ControlBtnProps) {
  const variantClass = {
    default: 'text-surface-300 bg-surface-700/50 ring-surface-600/40 hover:text-white hover:bg-surface-700',
    brand:   'text-brand-300   bg-brand-500/15   ring-brand-500/30   hover:bg-brand-500/25',
    danger:  'text-red-400     bg-red-500/10     ring-red-500/30     hover:bg-red-500/20',
    active:  'text-emerald-300 bg-emerald-500/15 ring-emerald-500/30 hover:bg-emerald-500/25',
  }[variant]

  return (
    <button
      id={id}
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ring-1 transition-all
        hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100
        ${variantClass}`}
    >
      {icon}
      {label}
    </button>
  )
}
