import type { PersistedState } from '@/types'

const STORAGE_KEY = 'neetcode_cycle_randomizer_v1'

const DEFAULT_STATE: PersistedState = {
  seenThisCycle: [],
  completedProblemIds: [],
  needsReviewProblemIds: [],
  skippedProblemIds: [],
  currentCycleNumber: 1,
  currentProblemId: null,
  cycleComplete: false,
  excludeCompleted: false,
}

export function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_STATE }
    const parsed = JSON.parse(raw) as Partial<PersistedState>
    // Merge with defaults so new fields are handled gracefully
    return { ...DEFAULT_STATE, ...parsed }
  } catch {
    return { ...DEFAULT_STATE }
  }
}

export function saveState(state: PersistedState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    console.error('Failed to persist state to localStorage')
  }
}

export function clearState(): void {
  localStorage.removeItem(STORAGE_KEY)
}

/** Serialise current state to a JSON string for export */
export function exportStateAsJSON(state: PersistedState): string {
  return JSON.stringify({ ...state, _version: 1, _exportedAt: new Date().toISOString() }, null, 2)
}

/** Parse an imported JSON string into PersistedState */
export function parseImportedState(json: string): PersistedState {
  const parsed = JSON.parse(json) as Partial<PersistedState>
  return { ...DEFAULT_STATE, ...parsed }
}
