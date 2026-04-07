import type { Problem } from '@/types'

/**
 * Core cycle algorithm.
 *
 * Steps:
 *  1. Compute unseen = allProblems − seenThisCycle
 *  2. If unseen is empty, cycle is complete → return null
 *  3. Pick a uniformly random element from unseen
 *  4. The caller is responsible for adding it to seenThisCycle and persisting
 */
export function pickRandomUnseen(
  allProblems: Problem[],
  seenThisCycle: Set<string>,
  excludeCompleted: boolean,
  completedProblemIds: Set<string>,
  surpriseCategory?: string,
): Problem | null {
  let pool = allProblems.filter(p => !seenThisCycle.has(p.id))

  // Optional: exclude problems already marked completed
  if (excludeCompleted) {
    pool = pool.filter(p => !completedProblemIds.has(p.id))
  }

  // Optional: restrict to a specific category ("Surprise me from category")
  if (surpriseCategory) {
    const categoryPool = pool.filter(p => p.category === surpriseCategory)
    // Fall back to full pool if the category is exhausted
    if (categoryPool.length > 0) pool = categoryPool
  }

  if (pool.length === 0) return null

  const idx = Math.floor(Math.random() * pool.length)
  return pool[idx]
}
