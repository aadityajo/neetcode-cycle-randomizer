import { useState, useCallback, useEffect, useRef } from 'react'
import { PROBLEMS } from '@/data/problems'
import type { AppState, PersistedState, ToastMessage } from '@/types'
import { loadState, saveState, clearState, exportStateAsJSON, parseImportedState } from '@/lib/storage'
import { pickRandomUnseen } from '@/lib/cycle'
import confetti from 'canvas-confetti'

// ─── Helpers ────────────────────────────────────────────────────────────────

function hydrateState(persisted: PersistedState): AppState {
  return {
    allProblems: PROBLEMS,
    seenThisCycle: new Set(persisted.seenThisCycle),
    completedProblemIds: new Set(persisted.completedProblemIds),
    needsReviewProblemIds: new Set(persisted.needsReviewProblemIds),
    skippedProblemIds: new Set(persisted.skippedProblemIds),
    currentCycleNumber: persisted.currentCycleNumber,
    currentProblemId: persisted.currentProblemId,
    cycleComplete: persisted.cycleComplete,
    excludeCompleted: persisted.excludeCompleted,
  }
}

function dehydrateState(state: AppState): PersistedState {
  return {
    seenThisCycle: [...state.seenThisCycle],
    completedProblemIds: [...state.completedProblemIds],
    needsReviewProblemIds: [...state.needsReviewProblemIds],
    skippedProblemIds: [...state.skippedProblemIds],
    currentCycleNumber: state.currentCycleNumber,
    currentProblemId: state.currentProblemId,
    cycleComplete: state.cycleComplete,
    excludeCompleted: state.excludeCompleted,
  }
}

function genId(): string {
  return Math.random().toString(36).slice(2)
}

// ─── Hook ───────────────────────────────────────────────────────────────────

export function useAppState() {
  const [state, setStateRaw] = useState<AppState>(() => hydrateState(loadState()))
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const toastTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map())

  // Persist whenever state changes
  useEffect(() => {
    saveState(dehydrateState(state))
  }, [state])

  // ── Internal helpers ─────────────────────────────────────────────────────

  const setState = useCallback((updater: (prev: AppState) => AppState) => {
    setStateRaw(prev => {
      const next = updater(prev)
      return next
    })
  }, [])

  const addToast = useCallback((message: string, type: ToastMessage['type'] = 'success') => {
    const id = genId()
    setToasts(prev => [...prev, { id, message, type }])
    const timer = setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
      toastTimers.current.delete(id)
    }, 3500)
    toastTimers.current.set(id, timer)
  }, [])

  const dismissToast = useCallback((id: string) => {
    const timer = toastTimers.current.get(id)
    if (timer) clearTimeout(timer)
    toastTimers.current.delete(id)
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  // ── Actions ──────────────────────────────────────────────────────────────

  /** Pick a random unseen problem from the current cycle */
  const pickNext = useCallback((surpriseCategory?: string) => {
    setState(prev => {
      if (prev.cycleComplete) return prev

      const chosen = pickRandomUnseen(
        prev.allProblems,
        prev.seenThisCycle,
        prev.excludeCompleted,
        prev.completedProblemIds,
        surpriseCategory,
      )

      if (!chosen) {
        // All problems have been seen → cycle is complete
        setTimeout(() => {
          confetti({ particleCount: 160, spread: 90, origin: { y: 0.6 } })
          addToast('🎉 Cycle complete! Every problem has been seen!', 'success')
        }, 50)
        return { ...prev, cycleComplete: true }
      }

      const newSeen = new Set(prev.seenThisCycle)
      newSeen.add(chosen.id)

      // Check if this was the last problem
      const totalInCycle = prev.excludeCompleted
        ? prev.allProblems.filter(p => !prev.completedProblemIds.has(p.id)).length
        : prev.allProblems.length

      const isLastProblem = newSeen.size >= totalInCycle

      if (isLastProblem) {
        setTimeout(() => {
          confetti({ particleCount: 160, spread: 90, origin: { y: 0.6 } })
          addToast('🎉 Last problem of the cycle! Great job!', 'success')
        }, 50)
      }

      return {
        ...prev,
        seenThisCycle: newSeen,
        currentProblemId: chosen.id,
        cycleComplete: isLastProblem,
      }
    })
  }, [setState, addToast])

  /** Mark the current problem as completed */
  const markCompleted = useCallback(() => {
    setState(prev => {
      if (!prev.currentProblemId) return prev
      const completed = new Set(prev.completedProblemIds)
      completed.add(prev.currentProblemId)
      const needsReview = new Set(prev.needsReviewProblemIds)
      needsReview.delete(prev.currentProblemId)
      const skipped = new Set(prev.skippedProblemIds)
      skipped.delete(prev.currentProblemId)
      addToast('✅ Marked as completed!', 'success')
      return { ...prev, completedProblemIds: completed, needsReviewProblemIds: needsReview, skippedProblemIds: skipped }
    })
  }, [setState, addToast])

  /** Mark the current problem as skipped */
  const markSkipped = useCallback(() => {
    setState(prev => {
      if (!prev.currentProblemId) return prev
      const skipped = new Set(prev.skippedProblemIds)
      skipped.add(prev.currentProblemId)
      addToast('⏭️ Marked as skipped', 'info')
      return { ...prev, skippedProblemIds: skipped }
    })
  }, [setState, addToast])

  /** Toggle needs-review status */
  const markNeedsReview = useCallback(() => {
    setState(prev => {
      if (!prev.currentProblemId) return prev
      const needsReview = new Set(prev.needsReviewProblemIds)
      const isReview = needsReview.has(prev.currentProblemId)
      if (isReview) {
        needsReview.delete(prev.currentProblemId)
        addToast('Removed from needs review', 'info')
      } else {
        needsReview.add(prev.currentProblemId)
        addToast('🔖 Marked as needs review', 'warning')
      }
      return { ...prev, needsReviewProblemIds: needsReview }
    })
  }, [setState, addToast])

  /** Clear the currently displayed problem without affecting cycle state */
  const clearCurrent = useCallback(() => {
    setState(prev => ({ ...prev, currentProblemId: null }))
  }, [setState])

  /** Reset only the current cycle (marks all as unseen again, keeps completed/review) */
  const resetCycle = useCallback(() => {
    setState(prev => ({
      ...prev,
      seenThisCycle: new Set(),
      currentProblemId: null,
      cycleComplete: false,
    }))
    addToast('🔄 Cycle reset — all problems are unseen again', 'info')
  }, [setState, addToast])

  /** Start the next cycle manually */
  const startNextCycle = useCallback(() => {
    setState(prev => ({
      ...prev,
      seenThisCycle: new Set(),
      currentProblemId: null,
      cycleComplete: false,
      currentCycleNumber: prev.currentCycleNumber + 1,
    }))
    addToast('🚀 New cycle started!', 'success')
  }, [setState, addToast])

  /** Wipe all app data */
  const resetAll = useCallback(() => {
    clearState()
    setStateRaw(hydrateState({
      seenThisCycle: [],
      completedProblemIds: [],
      needsReviewProblemIds: [],
      skippedProblemIds: [],
      currentCycleNumber: 1,
      currentProblemId: null,
      cycleComplete: false,
      excludeCompleted: false,
    }))
    addToast('🗑️ All data cleared', 'warning')
  }, [addToast])

  /** Toggle excludeCompleted */
  const toggleExcludeCompleted = useCallback(() => {
    setState(prev => {
      const next = !prev.excludeCompleted
      addToast(next ? 'Completed problems excluded from cycle' : 'Completed problems included in cycle', 'info')
      return { ...prev, excludeCompleted: next }
    })
  }, [setState, addToast])

  /** Export progress to a JSON file download */
  const exportProgress = useCallback(() => {
    const json = exportStateAsJSON(dehydrateState(state))
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `neetcode-progress-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    addToast('📦 Progress exported!', 'success')
  }, [state, addToast])

  /** Import progress from a JSON file */
  const importProgress = useCallback((json: string) => {
    try {
      const parsed = parseImportedState(json)
      const hydrated = hydrateState(parsed)
      setStateRaw(hydrated)
      saveState(parsed)
      addToast('📥 Progress imported!', 'success')
    } catch {
      addToast('❌ Invalid progress file', 'error')
    }
  }, [addToast])

  /** Get the current problem object */
  const currentProblem = state.currentProblemId
    ? state.allProblems.find(p => p.id === state.currentProblemId) ?? null
    : null

  return {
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
  }
}
