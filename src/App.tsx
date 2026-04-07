import { useAppState } from '@/hooks/useAppState'
import { Header } from '@/components/Header'
import { StatsRow } from '@/components/StatsRow'
import { CurrentProblemPanel } from '@/components/CurrentProblemPanel'
import { ProblemList } from '@/components/ProblemList'
import { ResetControls } from '@/components/ResetControls'
import { ToastContainer } from '@/components/Toast'
import { getProgress } from '@/lib/progress'

export default function App() {
  const {
    state,
    currentProblem,
    toasts,
    dismissToast,
    pickNext,
    markCompleted,
    markSkipped,
    markNeedsReview,
    clearCurrent,
    resetCycle,
    startNextCycle,
    resetAll,
    toggleExcludeCompleted,
    exportProgress,
    importProgress,
  } = useAppState()

  const progress = getProgress(state)

  return (
    <div className="min-h-screen bg-surface-950 text-white">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Stats */}
        <StatsRow progress={progress} />

        {/* Current problem + pick controls */}
        <CurrentProblemPanel
          problem={currentProblem}
          state={state}
          onPickNext={pickNext}
          onMarkCompleted={markCompleted}
          onMarkSkipped={markSkipped}
          onMarkNeedsReview={markNeedsReview}
          onClearCurrent={clearCurrent}
          onStartNextCycle={startNextCycle}
        />

        {/* Controls */}
        <ResetControls
          state={state}
          onResetCycle={resetCycle}
          onResetAll={resetAll}
          onStartNextCycle={startNextCycle}
          onToggleExcludeCompleted={toggleExcludeCompleted}
          onExportProgress={exportProgress}
          onImportProgress={importProgress}
        />

        {/* Problem list */}
        <section>
          <h2 className="text-base font-semibold text-surface-300 mb-3 flex items-center gap-2">
            Problem List
            <span className="text-xs text-surface-500 font-normal">— {state.allProblems.length} total</span>
          </h2>
          <ProblemList
            problems={state.allProblems}
            state={state}
            currentProblemId={state.currentProblemId}
          />
        </section>
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-center text-xs text-surface-600">
        NeetCode Cycle Randomizer — no backend, no tracking, 100% local
      </footer>

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}
