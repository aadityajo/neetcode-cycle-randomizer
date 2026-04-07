// All TypeScript types for the NeetCode Cycle Randomizer

export type Difficulty = 'Easy' | 'Medium' | 'Hard'

export interface Problem {
  id: string
  title: string
  category: string
  difficulty: Difficulty
  url: string
}

/** Status of a problem for display and filtering purposes */
export type ProblemStatus = 'unseen' | 'seen' | 'completed' | 'skipped' | 'needs_review'

/** Core application state — all fields are explicitly named per the spec */
export interface AppState {
  /** Full problem list (derived from data/problems.ts, not persisted) */
  allProblems: Problem[]

  /** IDs of problems seen in the current cycle */
  seenThisCycle: Set<string>

  /** IDs of problems marked "completed" (persist across cycles) */
  completedProblemIds: Set<string>

  /** IDs of problems marked "needs review" */
  needsReviewProblemIds: Set<string>

  /** IDs of problems marked "skipped" */
  skippedProblemIds: Set<string>

  /** Current cycle number (1-indexed) */
  currentCycleNumber: number

  /** The currently displayed problem's ID, or null if none selected */
  currentProblemId: string | null

  /** Whether the current cycle has been fully exhausted */
  cycleComplete: boolean

  /** Whether to exclude already-completed problems from future cycles (bonus) */
  excludeCompleted: boolean
}

/** Serialisable version of AppState for localStorage */
export interface PersistedState {
  seenThisCycle: string[]
  completedProblemIds: string[]
  needsReviewProblemIds: string[]
  skippedProblemIds: string[]
  currentCycleNumber: number
  currentProblemId: string | null
  cycleComplete: boolean
  excludeCompleted: boolean
}

export type SortField = 'title' | 'category' | 'difficulty'
export type SortDir = 'asc' | 'desc'

export interface FilterOptions {
  search: string
  category: string   // '' = all
  difficulty: string // '' = all
  status: ProblemStatus | 'all'
  surpriseCategory: string // '' = off
}

export interface SortOptions {
  field: SortField
  dir: SortDir
}

export interface ProgressInfo {
  cycleNumber: number
  seenCount: number
  totalInCycle: number
  completedCount: number
  totalProblems: number
  cycleComplete: boolean
  seenPercent: number
}

export interface ToastMessage {
  id: string
  message: string
  type: 'success' | 'info' | 'warning' | 'error'
}
