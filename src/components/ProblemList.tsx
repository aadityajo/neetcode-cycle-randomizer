import { useState, useMemo } from 'react'
import { Search, ChevronUp, ChevronDown, ExternalLink } from 'lucide-react'
import type { Problem, AppState, FilterOptions, SortOptions, SortField, ProblemStatus } from '@/types'
import { filterProblems, sortProblems, getProblemStatus } from '@/lib/filters'
import { CATEGORIES } from '@/data/problems'

interface ProblemListProps {
  problems: Problem[]
  state: AppState
  currentProblemId: string | null
}

const STATUS_OPTIONS: { value: FilterOptions['status']; label: string }[] = [
  { value: 'all',         label: 'All' },
  { value: 'unseen',      label: 'Unseen' },
  { value: 'seen',        label: 'Seen' },
  { value: 'completed',   label: 'Completed' },
  { value: 'needs_review',label: 'Needs Review' },
  { value: 'skipped',     label: 'Skipped' },
]

const DIFFICULTY_OPTIONS = ['', 'Easy', 'Medium', 'Hard']

export function ProblemList({ problems, state, currentProblemId }: ProblemListProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    search: '',
    category: '',
    difficulty: '',
    status: 'all',
    surpriseCategory: '',
  })
  const [sort, setSort] = useState<SortOptions>({ field: 'category', dir: 'asc' })

  const displayProblems = useMemo(() => {
    const filtered = filterProblems(
      problems,
      filters,
      state.seenThisCycle,
      state.completedProblemIds,
      state.needsReviewProblemIds,
      state.skippedProblemIds,
    )
    return sortProblems(filtered, sort)
  }, [problems, filters, sort, state])

  const toggleSort = (field: SortField) => {
    setSort(prev => ({
      field,
      dir: prev.field === field && prev.dir === 'asc' ? 'desc' : 'asc',
    }))
  }

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sort.field !== field) return <ChevronUp className="w-3 h-3 opacity-20" />
    return sort.dir === 'asc'
      ? <ChevronUp className="w-3 h-3 text-brand-400" />
      : <ChevronDown className="w-3 h-3 text-brand-400" />
  }

  return (
    <div className="rounded-2xl border border-surface-700/60 bg-surface-800/60 overflow-hidden">
      {/* Toolbar */}
      <div className="p-4 border-b border-surface-700/40 flex flex-wrap gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-40">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-surface-500" />
          <input
            id="problem-search"
            type="search"
            placeholder="Search problems…"
            value={filters.search}
            onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
            className="w-full pl-8 pr-3 py-2 text-sm bg-surface-700 text-surface-200 rounded-lg border border-surface-600 focus:outline-none focus:ring-2 focus:ring-brand-500/50 placeholder:text-surface-500 transition-colors"
          />
        </div>

        {/* Category */}
        <select
          id="filter-category"
          value={filters.category}
          onChange={e => setFilters(f => ({ ...f, category: e.target.value }))}
          className="px-3 py-2 text-sm bg-surface-700 text-surface-200 rounded-lg border border-surface-600 focus:outline-none focus:ring-2 focus:ring-brand-500/50 cursor-pointer"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        {/* Difficulty */}
        <select
          id="filter-difficulty"
          value={filters.difficulty}
          onChange={e => setFilters(f => ({ ...f, difficulty: e.target.value }))}
          className="px-3 py-2 text-sm bg-surface-700 text-surface-200 rounded-lg border border-surface-600 focus:outline-none focus:ring-2 focus:ring-brand-500/50 cursor-pointer"
        >
          {DIFFICULTY_OPTIONS.map(d => (
            <option key={d} value={d}>{d || 'All Difficulties'}</option>
          ))}
        </select>

        {/* Status */}
        <div className="flex rounded-lg overflow-hidden border border-surface-600 bg-surface-700">
          {STATUS_OPTIONS.map(opt => (
            <button
              key={opt.value}
              id={`status-filter-${opt.value}`}
              onClick={() => setFilters(f => ({ ...f, status: opt.value }))}
              className={`px-3 py-2 text-xs font-medium transition-colors
                ${filters.status === opt.value
                  ? 'bg-brand-500 text-white'
                  : 'text-surface-400 hover:text-white hover:bg-surface-600'}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <div className="px-4 py-2 border-b border-surface-700/40 text-xs text-surface-500">
        Showing {displayProblems.length} of {problems.length} problems
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-surface-700/40">
              <Th onClick={() => toggleSort('title')} label="Problem" sortIcon={<SortIcon field="title" />} />
              <Th onClick={() => toggleSort('category')} label="Category" sortIcon={<SortIcon field="category" />} />
              <Th onClick={() => toggleSort('difficulty')} label="Difficulty" sortIcon={<SortIcon field="difficulty" />} />
              <th className="px-4 py-3 text-left text-xs font-medium text-surface-500 uppercase tracking-wide">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-surface-500 uppercase tracking-wide">Link</th>
            </tr>
          </thead>
          <tbody>
            {displayProblems.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-surface-500">
                  No problems match your filters.
                </td>
              </tr>
            ) : (
              displayProblems.map(p => (
                <ProblemRow
                  key={p.id}
                  problem={p}
                  status={getProblemStatus(p, state.seenThisCycle, state.completedProblemIds, state.needsReviewProblemIds)}
                  isCurrent={p.id === currentProblemId}
                  isSkipped={state.skippedProblemIds.has(p.id)}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function Th({ onClick, label, sortIcon }: { onClick: () => void; label: string; sortIcon: React.ReactNode }) {
  return (
    <th className="px-4 py-3 text-left text-xs font-medium text-surface-500 uppercase tracking-wide">
      <button
        onClick={onClick}
        className="flex items-center gap-1 hover:text-surface-300 transition-colors"
      >
        {label} {sortIcon}
      </button>
    </th>
  )
}

interface ProblemRowProps {
  problem: Problem
  status: ProblemStatus
  isCurrent: boolean
  isSkipped: boolean
}

const STATUS_DISPLAY: Record<ProblemStatus | 'skipped', { label: string; className: string }> = {
  unseen:      { label: 'Unseen',      className: 'text-surface-500 bg-surface-700/50 ring-surface-600/30' },
  seen:        { label: 'Seen',        className: 'text-brand-400   bg-brand-400/10   ring-brand-400/20' },
  completed:   { label: 'Completed',   className: 'text-emerald-400 bg-emerald-400/10 ring-emerald-400/20' },
  needs_review:{ label: 'Review',      className: 'text-amber-400   bg-amber-400/10   ring-amber-400/20' },
  skipped:     { label: 'Skipped',     className: 'text-surface-400 bg-surface-600/40 ring-surface-500/20' },
}

const DIFF_COLORS: Record<string, string> = {
  Easy:   'text-emerald-400',
  Medium: 'text-amber-400',
  Hard:   'text-red-400',
}

function ProblemRow({ problem, status, isCurrent, isSkipped }: ProblemRowProps) {
  const displayStatus = isSkipped ? 'skipped' : status
  const sd = STATUS_DISPLAY[displayStatus]

  return (
    <tr
      className={`border-b border-surface-700/20 transition-colors hover:bg-surface-700/30
        ${isCurrent ? 'bg-brand-500/5 border-l-2 border-l-brand-500' : ''}`}
    >
      <td className="px-4 py-3 font-medium text-surface-200 max-w-xs truncate" title={problem.title}>
        {problem.title}
        {isCurrent && <span className="ml-2 text-xs text-brand-400">← current</span>}
      </td>
      <td className="px-4 py-3 text-surface-400 whitespace-nowrap">{problem.category}</td>
      <td className={`px-4 py-3 font-medium ${DIFF_COLORS[problem.difficulty] ?? ''}`}>
        {problem.difficulty}
      </td>
      <td className="px-4 py-3">
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ring-1 ${sd.className}`}>
          {sd.label}
        </span>
      </td>
      <td className="px-4 py-3">
        <a
          href={problem.url}
          target="_blank"
          rel="noopener noreferrer"
          id={`list-open-${problem.id}`}
          aria-label={`Open ${problem.title}`}
          className="text-surface-500 hover:text-brand-400 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </td>
    </tr>
  )
}
