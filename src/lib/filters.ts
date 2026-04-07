import type { Problem, ProblemStatus, FilterOptions, SortOptions } from '@/types'

/** Derive a problem's display status */
export function getProblemStatus(
  problem: Problem,
  seenThisCycle: Set<string>,
  completedProblemIds: Set<string>,
  needsReviewProblemIds: Set<string>,
): ProblemStatus {
  if (completedProblemIds.has(problem.id)) return 'completed'
  if (needsReviewProblemIds.has(problem.id)) return 'needs_review'
  if (seenThisCycle.has(problem.id)) return 'seen'
  return 'unseen'
}

/** Filter the problem list according to the given options */
export function filterProblems(
  problems: Problem[],
  filters: FilterOptions,
  seenThisCycle: Set<string>,
  completedProblemIds: Set<string>,
  needsReviewProblemIds: Set<string>,
  skippedProblemIds: Set<string>,
): Problem[] {
  return problems.filter(p => {
    // Text search
    if (filters.search) {
      const q = filters.search.toLowerCase()
      if (!p.title.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q)) {
        return false
      }
    }

    // Category filter
    if (filters.category && p.category !== filters.category) return false

    // Difficulty filter
    if (filters.difficulty && p.difficulty !== filters.difficulty) return false

    // Status filter
    if (filters.status !== 'all') {
      const status = getProblemStatus(p, seenThisCycle, completedProblemIds, needsReviewProblemIds)
      if (filters.status === 'skipped' && !skippedProblemIds.has(p.id)) return false
      if (filters.status !== 'skipped' && status !== filters.status) return false
    }

    return true
  })
}

const DIFFICULTY_ORDER: Record<string, number> = { Easy: 0, Medium: 1, Hard: 2 }

/** Sort the problem list */
export function sortProblems(problems: Problem[], sort: SortOptions): Problem[] {
  return [...problems].sort((a, b) => {
    let cmp = 0
    if (sort.field === 'title') {
      cmp = a.title.localeCompare(b.title)
    } else if (sort.field === 'category') {
      cmp = a.category.localeCompare(b.category) || a.title.localeCompare(b.title)
    } else if (sort.field === 'difficulty') {
      cmp = (DIFFICULTY_ORDER[a.difficulty] ?? 0) - (DIFFICULTY_ORDER[b.difficulty] ?? 0)
    }
    return sort.dir === 'asc' ? cmp : -cmp
  })
}
