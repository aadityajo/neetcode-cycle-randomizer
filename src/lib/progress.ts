import type { AppState, ProgressInfo } from '@/types'

export function getProgress(state: AppState): ProgressInfo {
  const totalInCycle = state.excludeCompleted
    ? state.allProblems.filter(p => !state.completedProblemIds.has(p.id)).length
    : state.allProblems.length

  const seenCount = state.seenThisCycle.size
  const seenPercent = totalInCycle > 0 ? Math.round((seenCount / totalInCycle) * 100) : 0

  return {
    cycleNumber: state.currentCycleNumber,
    seenCount,
    totalInCycle,
    completedCount: state.completedProblemIds.size,
    totalProblems: state.allProblems.length,
    cycleComplete: state.cycleComplete,
    seenPercent,
  }
}
