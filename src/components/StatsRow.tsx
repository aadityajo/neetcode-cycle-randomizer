import { Trophy, Target, Repeat, CheckCircle2 } from 'lucide-react'
import type { ProgressInfo } from '@/types'

interface StatsRowProps {
  progress: ProgressInfo
}

export function StatsRow({ progress }: StatsRowProps) {
  const { cycleNumber, seenCount, totalInCycle, completedCount, totalProblems, seenPercent, cycleComplete } = progress

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {/* Cycle number */}
      <StatCard
        icon={<Repeat className="w-4 h-4 text-brand-400" />}
        label="Current Cycle"
        value={`#${cycleNumber}`}
        sub={cycleComplete ? '✓ Complete' : 'In progress'}
        highlight={cycleComplete}
      />

      {/* Cycle progress */}
      <StatCard
        icon={<Target className="w-4 h-4 text-violet-400" />}
        label="Cycle Progress"
        value={`${seenCount} / ${totalInCycle}`}
        sub={`${seenPercent}% seen`}
        bar={seenPercent}
        barColor="violet"
      />

      {/* Completed overall */}
      <StatCard
        icon={<CheckCircle2 className="w-4 h-4 text-emerald-400" />}
        label="Completed Overall"
        value={`${completedCount} / ${totalProblems}`}
        sub={`${Math.round((completedCount / totalProblems) * 100)}% done`}
        bar={Math.round((completedCount / totalProblems) * 100)}
        barColor="emerald"
      />

      {/* Unseen remaining */}
      <StatCard
        icon={<Trophy className="w-4 h-4 text-amber-400" />}
        label="Remaining This Cycle"
        value={`${totalInCycle - seenCount}`}
        sub={cycleComplete ? 'Start next cycle!' : 'problems left'}
        highlight={cycleComplete}
      />
    </div>
  )
}

// ─── Sub-component ───────────────────────────────────────────────────────────

interface StatCardProps {
  icon: React.ReactNode
  label: string
  value: string
  sub: string
  bar?: number
  barColor?: 'brand' | 'violet' | 'emerald' | 'amber'
  highlight?: boolean
}

function StatCard({ icon, label, value, sub, bar, barColor = 'brand', highlight }: StatCardProps) {
  const barClasses: Record<string, string> = {
    brand:   'bg-gradient-to-r from-brand-500 to-brand-400',
    violet:  'bg-gradient-to-r from-violet-500 to-violet-400',
    emerald: 'bg-gradient-to-r from-emerald-500 to-emerald-400',
    amber:   'bg-gradient-to-r from-amber-500 to-amber-400',
  }

  return (
    <div className={`rounded-xl border p-4 transition-all
      ${highlight
        ? 'border-brand-500/50 bg-brand-500/10 shadow-[0_0_20px_rgba(14,165,233,0.15)]'
        : 'border-surface-700/60 bg-surface-800/60'}
    `}>
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <span className="text-xs text-surface-400 font-medium uppercase tracking-wide">{label}</span>
      </div>
      <div className="text-xl font-bold text-white">{value}</div>
      <div className={`text-xs mt-0.5 ${highlight ? 'text-brand-300' : 'text-surface-500'}`}>{sub}</div>
      {bar !== undefined && (
        <div className="mt-3 h-1.5 w-full rounded-full bg-surface-700 overflow-hidden">
          <div
            className={`h-full rounded-full transition-[width] duration-500 ${barClasses[barColor]}`}
            style={{ width: `${bar}%` }}
          />
        </div>
      )}
    </div>
  )
}
