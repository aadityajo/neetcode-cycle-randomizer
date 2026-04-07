import { useEffect, useRef } from 'react'
import { X, CheckCircle, Info, AlertTriangle, XCircle } from 'lucide-react'
import type { ToastMessage } from '@/types'

const ICONS = {
  success: <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />,
  info:    <Info        className="w-4 h-4 text-blue-400    shrink-0" />,
  warning: <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />,
  error:   <XCircle    className="w-4 h-4 text-red-400      shrink-0" />,
}

const COLORS = {
  success: 'border-emerald-500/30 bg-emerald-500/10',
  info:    'border-blue-500/30    bg-blue-500/10',
  warning: 'border-amber-500/30   bg-amber-500/10',
  error:   'border-red-500/30     bg-red-500/10',
}

interface ToastItemProps {
  toast: ToastMessage
  onDismiss: (id: string) => void
}

function ToastItem({ toast, onDismiss }: ToastItemProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // Trigger enter animation
    requestAnimationFrame(() => el.style.opacity = '1')
  }, [])

  return (
    <div
      ref={ref}
      style={{ opacity: 0, transition: 'opacity 0.2s' }}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm text-white shadow-2xl backdrop-blur-sm animate-slide-up ${COLORS[toast.type]}`}
      role="alert"
      aria-live="assertive"
    >
      {ICONS[toast.type]}
      <span className="flex-1">{toast.message}</span>
      <button
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="p-0.5 text-surface-400 hover:text-white transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}

interface ToastContainerProps {
  toasts: ToastMessage[]
  onDismiss: (id: string) => void
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none"
      aria-live="polite"
    >
      {toasts.map(t => (
        <div key={t.id} className="pointer-events-auto">
          <ToastItem toast={t} onDismiss={onDismiss} />
        </div>
      ))}
    </div>
  )
}
