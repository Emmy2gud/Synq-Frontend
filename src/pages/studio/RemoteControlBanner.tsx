import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

export type ControlState = 'pending' | 'allowed' | 'dismissed'

type RemoteControlBannerProps = {
  state: ControlState
  requester: string
  onAllow: () => void
  onDeny: () => void
  onRevoke: () => void
  compact?: boolean
}

export function RemoteControlBanner({
  state,
  requester,
  onAllow,
  onDeny,
  onRevoke,
  compact = false,
}: RemoteControlBannerProps) {
  if (state === 'dismissed') return null

  const allowed = state === 'allowed'

  return (
    <div
      role="status"
      className={cn(
        'flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-surface-3 px-4 py-2 fade-up',
        allowed ? 'border-green/40' : 'border-accent-200/60',
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        <Icon name={allowed ? 'check' : 'mouse'} size={20} className={allowed ? 'text-green-text' : 'text-accent-200'} />
        <div className="min-w-0">
          <p className="text-[14px] font-semibold leading-5 text-ink">
            {allowed ? `${requester} has mouse and keyboard control.` : `${requester} wants to control your mouse and keyboard.`}
          </p>
          <p className="text-[13px] leading-5 text-ink-muted">
            {allowed ? 'Revoke access at any time from this banner.' : 'You can revoke remote control access at any time.'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {allowed ? (
          <button
            type="button"
            onClick={onRevoke}
            className="h-8 rounded-lg border border-line-strong bg-surface-2 px-4 text-[12px] font-medium text-ink transition-colors hover:bg-surface-4"
          >
            Revoke Control
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={onAllow}
              className="h-8 rounded-lg bg-violet px-4 text-[12px] font-medium text-accent-100 transition-colors hover:bg-violet/90"
            >
              Allow Control
            </button>
            <button
              type="button"
              onClick={onDeny}
              className={cn(
                'h-8 rounded-lg border border-line-strong bg-surface-2 px-4 text-[12px] font-medium text-ink transition-colors hover:bg-surface-4',
                compact && 'px-3',
              )}
            >
              Deny Request
            </button>
          </>
        )}
      </div>
    </div>
  )
}
