import { Icon } from '@/components/ui/Icon'
import { useApp } from '@/state/AppProvider'
import { cn } from '@/lib/utils'

export type StudioView = 'host' | 'guest'

type StudioTopBarProps = {
  room: string
  daw: string
  clock: string
  producerCount: number
  sharing: boolean
  view: StudioView
  onViewChange: (view: StudioView) => void
  onLeave: () => void
  onBack?: () => void
}

export function StudioTopBar({
  room,
  daw,
  clock,
  producerCount,
  sharing,
  view,
  onViewChange,
  onLeave,
  onBack,
}: StudioTopBarProps) {
  const { user } = useApp()

  return (
    <header className="flex h-11 shrink-0 select-none items-center justify-between gap-3 border-b border-line-soft bg-canvas px-3">
      <div className="flex min-w-0 items-center gap-2.5">
        {onBack && (
          <>
            <button
              type="button"
              onClick={onBack}
              title="Back to Workspace"
              className="flex h-7 items-center gap-1.5 rounded-md border border-line-soft bg-surface px-2 text-[11px] font-medium text-ink-muted transition-colors hover:border-line-strong hover:bg-surface-2 hover:text-ink"
            >
              <Icon name="dashboard" size={13} />
              <span className="hidden sm:inline">Workspace</span>
            </button>
            <div className="h-4 w-px bg-line-soft" />
          </>
        )}
        <div className="flex items-center gap-2">
          <span className="grid size-6 place-items-center rounded-md bg-violet-deep text-accent-100">
            <Icon name="brand" size={14} />
          </span>
          <span className="truncate font-display text-[15px] leading-5 text-ink">{room}</span>
        </div>
        <span className="hidden rounded-md border border-line-soft bg-surface-2 px-2 py-0.5 text-[11px] font-medium tracking-[0.02em] text-ink-muted sm:inline-block">
          {daw}
        </span>
        <span className="hidden items-center gap-1.5 rounded-full border border-line-soft bg-surface-2 px-2 py-0.5 text-[11px] font-medium text-ink sm:flex">
          <span className="size-1.5 rounded-full bg-green" aria-hidden="true" />
          14ms
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5 rounded-md border border-line-soft bg-surface-2 px-2 py-0.5 text-[12px] text-ink">
          <Icon name="clock" size={14} className="text-accent-200" />
          <span className="font-mono tracking-[0.03em]">{clock}</span>
        </span>
        <span className="hidden items-center gap-1 text-[11px] font-medium text-ink-muted lg:flex">
          <Icon name="users" size={14} className="text-ink-muted" />
          {producerCount} Producers
        </span>
        <span
          className={cn(
            'hidden items-center gap-1 text-[11px] font-medium lg:flex',
            sharing ? 'text-accent-200' : 'text-ink-muted',
          )}
        >
          <Icon name="screenShare" size={14} />
          {sharing ? 'Sharing Screen' : 'Not sharing'}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <div
          role="group"
          aria-label="Preview perspective"
          className="flex items-center gap-0 rounded-md border border-line-soft bg-surface-2 p-0.5"
        >
          {(['host', 'guest'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => onViewChange(mode)}
              aria-pressed={view === mode}
              className={cn(
                'rounded px-2 py-0.5 text-[11px] font-medium transition-colors',
                view === mode ? 'bg-violet text-accent-100' : 'text-ink-muted hover:text-ink',
              )}
            >
              {mode === 'host' ? 'Host View' : 'Guest View'}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onLeave}
          title={`Leave session as ${user.name}`}
          className="flex h-7 items-center gap-1.5 rounded-md bg-danger px-2.5 text-[11px] font-medium text-danger-text transition-colors hover:bg-[#7a0008] focus-visible:ring-2 focus-visible:ring-danger-text/50 focus-visible:outline-hidden"
        >
          <Icon name="headset" size={14} />
          Leave
        </button>
      </div>
    </header>
  )
}
