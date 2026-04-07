import { ExternalLink, Shuffle, Trophy, Star, SkipForward, RotateCcw, Sparkles, Eye, EyeOff } from 'lucide-react'
import type { Problem, AppState } from '@/types'
import { ProgressBar } from './ProgressBar'
import { useState, useEffect } from 'react'
import { CATEGORIES } from '@/data/problems'

interface CurrentProblemPanelProps {
  problem: Problem | null
  state: AppState
  onPickNext: (category?: string) => void
  onMarkCompleted: () => void
  onMarkSkipped: () => void
  onMarkNeedsReview: () => void
  onClearCurrent: () => void
  onStartNextCycle: () => void
}

const DIFFICULTY_CONFIG = {
  Easy:   { label: 'Easy',   className: 'text-emerald-400 bg-emerald-400/10 ring-emerald-400/30' },
  Medium: { label: 'Medium', className: 'text-amber-400   bg-amber-400/10   ring-amber-400/30' },
  Hard:   { label: 'Hard',   className: 'text-red-400     bg-red-400/10     ring-red-400/30' },
}

export function CurrentProblemPanel({
  problem,
  state,
  onPickNext,
  onMarkCompleted,
  onMarkSkipped,
  onMarkNeedsReview,
  onClearCurrent,
  onStartNextCycle,
}: CurrentProblemPanelProps) {
  const [surpriseCategory, setSurpriseCategory] = useState('')
  // Hidden by default — the point is to solve it without knowing the category/difficulty
  const [categoryRevealed, setCategoryRevealed] = useState(false)

  // Reset reveal whenever a new problem is picked
  useEffect(() => {
    setCategoryRevealed(false)
  }, [problem?.id])

  const isCompleted   = problem ? state.completedProblemIds.has(problem.id) : false
  const isNeedsReview = problem ? state.needsReviewProblemIds.has(problem.id) : false
  const isSkipped     = problem ? state.skippedProblemIds.has(problem.id) : false
  const totalInCycle  = state.excludeCompleted
    ? state.allProblems.filter(p => !state.completedProblemIds.has(p.id)).length
    : state.allProblems.length
  const seenPercent   = totalInCycle > 0 ? (state.seenThisCycle.size / totalInCycle) * 100 : 0

  // ── Cycle complete banner ─────────────────────────────────────────────────
  if (state.cycleComplete) {
    return (
      <div className="rounded-2xl border border-brand-500/40 bg-gradient-to-br from-brand-500/10 to-violet-500/10 p-8 text-center animate-fade-in shadow-[0_0_40px_rgba(14,165,233,0.1)]">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-white mb-2">Cycle #{state.currentCycleNumber} Complete!</h2>
        <p className="text-surface-400 mb-6">
          You've seen all {totalInCycle} problems. Great work!
        </p>
        <button
          id="start-next-cycle-btn"
          onClick={onStartNextCycle}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-400 text-white font-semibold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(14,165,233,0.4)]"
        >
          <Sparkles className="w-4 h-4" /> Start Cycle #{state.currentCycleNumber + 1}
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-surface-700/60 bg-surface-800/60 backdrop-blur-sm overflow-hidden">
      {/* Top bar with progress */}
      <div className="px-6 pt-5 pb-3 border-b border-surface-700/40">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-surface-500 font-medium uppercase tracking-wide">Current Problem — Cycle #{state.currentCycleNumber}</span>
          <span className="text-xs text-surface-400 tabular-nums">{state.seenThisCycle.size} / {totalInCycle} seen</span>
        </div>
        <ProgressBar value={seenPercent} />
      </div>

      <div className="p-6">
        {problem ? (
          // ── Problem card ───────────────────────────────────────────────────
          <div className="animate-fade-in">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div className="flex-1 min-w-0">
                <h2 className="text-xl font-bold text-white leading-snug">{problem.title}</h2>

                {/* Category + difficulty — hidden until user reveals */}
                <div className="mt-2 flex items-center gap-2 flex-wrap">
                  {categoryRevealed ? (
                    <>
                      <span className="text-sm text-surface-400 animate-fade-in">{problem.category}</span>
                      <DifficultyBadge difficulty={problem.difficulty} />
                    </>
                  ) : (
                    <span
                      className="text-sm text-surface-600 select-none blur-[3px] cursor-pointer"
                      aria-hidden="true"
                    >
                      ████████████████
                    </span>
                  )}

                  <button
                    id="reveal-category-btn"
                    onClick={() => setCategoryRevealed(r => !r)}
                    aria-label={categoryRevealed ? 'Hide category and difficulty' : 'Reveal category and difficulty'}
                    className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-md ring-1 transition-all
                      ${categoryRevealed
                        ? 'text-surface-500 ring-surface-600/40 hover:text-surface-300'
                        : 'text-brand-400 ring-brand-500/30 bg-brand-500/10 hover:bg-brand-500/20'}`}
                  >
                    {categoryRevealed
                      ? <><EyeOff className="w-3 h-3" /> Hide hint</>
                      : <><Eye className="w-3 h-3" /> Reveal hint</>}
                  </button>
                </div>
              </div>

              {/* Status badges only — no difficulty spoiler here */}
              <div className="flex items-center gap-2 shrink-0">
                {isCompleted   && <StatusBadge label="Completed"    color="emerald" />}
                {isNeedsReview && <StatusBadge label="Needs Review" color="amber" />}
                {isSkipped     && <StatusBadge label="Skipped"      color="slate" />}
                {!isCompleted && !isNeedsReview && !isSkipped && (
                  <StatusBadge label="In Progress" color="brand" />
                )}
              </div>
            </div>

            {/* Open link */}
            <a
              href={problem.url}
              target="_blank"
              rel="noopener noreferrer"
              id={`open-problem-${problem.id}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-brand-500/15 text-brand-300 ring-1 ring-brand-500/30 hover:bg-brand-500/25 hover:text-brand-200 transition-all mb-6"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Open on LeetCode
            </a>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-2">
              <ActionBtn
                id="mark-completed-btn"
                icon={<Trophy className="w-4 h-4" />}
                label="Completed"
                active={isCompleted}
                activeClass="bg-emerald-500/20 text-emerald-300 ring-emerald-500/40"
                onClick={onMarkCompleted}
              />
              <ActionBtn
                id="mark-needs-review-btn"
                icon={<Star className="w-4 h-4" />}
                label="Needs Review"
                active={isNeedsReview}
                activeClass="bg-amber-500/20 text-amber-300 ring-amber-500/40"
                onClick={onMarkNeedsReview}
              />
              <ActionBtn
                id="mark-skipped-btn"
                icon={<SkipForward className="w-4 h-4" />}
                label="Skip"
                active={isSkipped}
                activeClass="bg-surface-600/50 text-surface-300 ring-surface-500/40"
                onClick={onMarkSkipped}
              />
              <ActionBtn
                id="clear-current-btn"
                icon={<RotateCcw className="w-4 h-4" />}
                label="Clear Selection"
                active={false}
                activeClass=""
                onClick={onClearCurrent}
              />
            </div>
          </div>
        ) : (
          // ── Empty state ────────────────────────────────────────────────────
          <div className="text-center py-6 animate-fade-in">
            <div className="text-4xl mb-3">🎲</div>
            <p className="text-surface-300 font-medium mb-1">No problem selected yet</p>
            <p className="text-surface-500 text-sm">Hit "Pick Next Problem" to start!</p>
          </div>
        )}

        {/* Pick Next / Surprise controls */}
        <div className="mt-6 pt-5 border-t border-surface-700/40 flex flex-wrap items-center gap-3">
          <button
            id="pick-next-btn"
            onClick={() => onPickNext(surpriseCategory || undefined)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-white font-semibold text-sm transition-all hover:scale-105 active:scale-95 shadow-[0_0_16px_rgba(14,165,233,0.3)]"
          >
            <Shuffle className="w-4 h-4" />
            Pick Next Problem
          </button>

          {/* Surprise category mode */}
          <select
            id="surprise-category-select"
            value={surpriseCategory}
            onChange={e => setSurpriseCategory(e.target.value)}
            className="px-3 py-2 rounded-xl bg-surface-700 text-surface-200 text-sm border border-surface-600 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-colors cursor-pointer"
            aria-label="Filter by category"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {surpriseCategory && (
            <span className="text-xs text-brand-400 animate-fade-in">
              🎯 Surprise from: {surpriseCategory}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const cfg = DIFFICULTY_CONFIG[difficulty as keyof typeof DIFFICULTY_CONFIG]
  if (!cfg) return null
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ring-1 ${cfg.className}`}>
      {cfg.label}
    </span>
  )
}

function StatusBadge({ label, color }: { label: string; color: string }) {
  const colors: Record<string, string> = {
    emerald: 'text-emerald-400 bg-emerald-400/10 ring-emerald-400/20',
    amber:   'text-amber-400   bg-amber-400/10   ring-amber-400/20',
    brand:   'text-brand-400   bg-brand-400/10   ring-brand-400/20',
    slate:   'text-surface-400 bg-surface-400/10 ring-surface-400/20',
  }
  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ring-1 ${colors[color] ?? ''}`}>
      {label}
    </span>
  )
}

interface ActionBtnProps {
  id: string
  icon: React.ReactNode
  label: string
  active: boolean
  activeClass: string
  onClick: () => void
}

function ActionBtn({ id, icon, label, active, activeClass, onClick }: ActionBtnProps) {
  return (
    <button
      id={id}
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium ring-1 transition-all hover:scale-105 active:scale-95
        ${active
          ? `${activeClass} ring-1`
          : 'text-surface-400 bg-surface-700/50 ring-surface-600/40 hover:text-white hover:bg-surface-700'}`}
    >
      {icon}
      {label}
    </button>
  )
}
