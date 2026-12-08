import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/button'
import { surfaceCard } from '@/components/ui/bits'
import { participants } from '@/lib/data'
import { useApp } from '@/state/AppProvider'
import { cn } from '@/lib/utils'
import type { Route } from '@/lib/types'

const stats = [
  { label: 'Session Duration', value: '01:42:18', mono: true },
  { label: 'Files Shared', value: '3 files (34.4 MB)', mono: false },
  { label: 'Session Date', value: 'Dec 5, 2026', mono: false },
]

export function SessionEndedPage({ navigate }: { navigate: (route: Route) => void }) {
  const { roomName } = useApp()

  return (
    <div className="grid min-h-screen place-items-center bg-shell px-5 py-10">
      <div className={cn(surfaceCard, 'w-full max-w-[672px] p-5 fade-up')}>
        <div className="flex items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-green/40 bg-green/10 text-green-text">
            <Icon name="pulse" size={22} />
          </span>
          <div className="min-w-0">
            <h1 className="font-display text-[26px] leading-8 text-ink-strong">Session Ended</h1>
            <p className="mt-0.5 truncate text-[13px] leading-5 text-ink-faint">
              {roomName} · Saved to Recent Sessions
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-lg border border-line bg-bar px-3 py-3">
              <p className="text-[11px] font-medium leading-4 text-ink-dim">{stat.label}</p>
              <p
                className={cn(
                  'mt-1 text-[14px] leading-5 text-ink',
                  stat.mono ? 'font-mono tracking-[0.04em]' : 'font-medium',
                )}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <h2 className="mt-6 text-[14px] font-semibold leading-5 text-ink">Participants</h2>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {participants.map((person) => (
            <div key={person.id} className="rounded-lg border border-line bg-bar px-4 py-2.5">
              <p className="truncate text-[13px] font-semibold leading-4 text-ink">{person.name}</p>
              <p className="mt-0.5 truncate text-[11px] leading-4 text-ink-faint">
                {person.daw ? `${person.role} · ${person.daw}` : person.role}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-line-soft pt-5">
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate('files')}
            className="h-8 gap-2 rounded-lg border border-line-strong bg-surface-2 px-3 text-[12px] font-medium text-ink hover:bg-surface-3"
          >
            <Icon name="folder" size={14} />
            View Shared Files
          </Button>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => navigate('create')}
              className="h-8 rounded-lg border border-line-strong bg-surface-2 px-3 text-[12px] font-medium text-ink hover:bg-surface-3"
            >
              Start Another Session
            </Button>
            <Button
              type="button"
              onClick={() => navigate('dashboard')}
              className="h-8 rounded-lg bg-violet px-3.5 text-[12px] font-semibold text-white hover:bg-violet/90"
            >
              Return to Dashboard
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
