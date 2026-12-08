import { useId, useState, type FormEvent } from 'react'
import { Icon, type IconComponentName } from '@/components/ui/Icon'
import { Button } from '@/components/ui/button'
import { Initials, surfaceCard } from '@/components/ui/bits'
import { controlClass } from '@/components/ui/fields'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { activityFeed, collaboratorsOnline, storageUsage } from '@/lib/data'
import { formatStorage, storagePercent } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { ActivityKind, Invitation, Route } from '@/lib/types'

const ACTIVITY_ICON: Record<ActivityKind, IconComponentName> = {
  'file-upload': 'file',
  'session-ended': 'calendar',
  'control-granted': 'mouse',
  'session-started': 'screenShare',
}

export function ConnectByCode({
  onJoin,
  onCreate,
}: {
  onJoin: (code: string) => void
  onCreate: () => void
}) {
  const [code, setCode] = useState('')
  const [error, setError] = useState<string>()
  const inputId = useId()
  const errorId = useId()

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const value = code.trim().toUpperCase()
    if (!/^SYNQ-\d{4}$/.test(value)) {
      setError('Enter the full code, for example SYNQ-8492')
      return
    }
    setError(undefined)
    onJoin(value)
  }

  return (
    <section className={cn(surfaceCard, 'p-4')}>
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-semibold text-ink">Join a room</h2>
        <Icon name="joinRoom" size={15} className="text-ink-dim" />
      </div>

      <form onSubmit={submit} noValidate className="mt-3">
        <Label htmlFor={inputId} className="text-[11px] font-medium text-ink-muted">
          Room code
        </Label>
        <div className="relative mt-1.5">
          <Icon
            name="copy"
            size={14}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-dim"
          />
          <Input
            id={inputId}
            value={code}
            onChange={(event) => {
              setCode(event.target.value.toUpperCase())
              if (error) setError(undefined)
            }}
            placeholder="SYNQ-0000"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            spellCheck={false}
            className={cn(controlClass, 'pl-8 font-mono tracking-[0.12em] uppercase')}
          />
        </div>

        <p id={errorId} aria-live="polite" className="mt-1.5 min-h-4 text-[11px] leading-4 text-danger-text">
          {error ?? ''}
        </p>

        <Button
          type="submit"
          className="h-12 w-full rounded-lg bg-violet text-[13px] font-semibold text-white hover:bg-violet/90"
        >
          Join room
        </Button>
        <button
          type="button"
          onClick={onCreate}
          className="mt-2 w-full rounded-md py-1 text-[11px] font-medium text-ink-muted transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-violet/60 focus-visible:outline-hidden"
        >
          Create room instead
        </button>
      </form>
    </section>
  )
}

export function CollaborateFallback({ onCreate }: { onCreate: () => void }) {
  return (
    <section className={cn(surfaceCard, 'flex flex-wrap items-center gap-4 p-5')}>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface-2 text-accent-200">
        <Icon name="screenShare" size={20} />
      </span>
      <div className="min-w-0 flex-1">
        <h2 className="font-display text-[18px] leading-6 text-ink">No session running</h2>
        <p className="mt-1 text-[12px] leading-5 text-ink-faint">
          Open a room to share your screen, chat and hand over control.
        </p>
      </div>
      <Button
        type="button"
        onClick={onCreate}
        className="h-9 gap-1.5 rounded-lg bg-violet px-3.5 text-[12px] font-semibold text-white hover:bg-violet/90"
      >
        <Icon name="plus" size={12} />
        Create room
      </Button>
    </section>
  )
}

export function InvitationsCard({
  invitations,
  onAccept,
  onDecline,
}: {
  invitations: Invitation[]
  onAccept: (invitation: Invitation) => void
  onDecline: (id: string) => void
}) {
  return (
    <section className={cn(surfaceCard, 'p-4')}>
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-semibold text-ink">Pending invitations</h2>
        <span className="font-mono text-[11px] text-ink-dim">{invitations.length}</span>
      </div>

      {invitations.length === 0 ? (
        <p className="mt-3 rounded-lg border border-dashed border-line-strong px-3 py-3 text-[11px] leading-5 text-ink-dim">
          No invitations waiting. Room codes still work.
        </p>
      ) : (
        <div className="mt-3 flex flex-col gap-2">
          {invitations.map((invitation) => (
            <div key={invitation.id} className="rounded-lg border border-line-soft bg-shell p-2.5 fade-up">
              <div className="flex items-center gap-2">
                <Initials initials="ER" accent="teal" size={24} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-semibold leading-4 text-ink">{invitation.from}</p>
                  <p className="truncate text-[10px] leading-4 text-ink-dim">
                    {invitation.room} · {invitation.sentAt.replace('Sent ', '')}
                  </p>
                </div>
              </div>
              <div className="mt-2 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onAccept(invitation)}
                  className="h-7 flex-1 rounded-md bg-violet text-[11px] font-semibold text-white transition-colors hover:bg-violet/90 focus-visible:ring-2 focus-visible:ring-violet/60 focus-visible:outline-hidden"
                >
                  Accept
                </button>
                <button
                  type="button"
                  onClick={() => onDecline(invitation.id)}
                  className="h-7 flex-1 rounded-md border border-line-strong text-[11px] font-medium text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink focus-visible:ring-2 focus-visible:ring-violet/60 focus-visible:outline-hidden"
                >
                  Decline
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export function CollaboratorsCard() {
  return (
    <section className={cn(surfaceCard, 'p-4')}>
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-semibold text-ink">Collaborators online</h2>
        <span className="font-mono text-[11px] text-ink-dim">3</span>
      </div>
      <div className="mt-3 flex flex-col gap-2">
        {collaboratorsOnline.map((person) => (
          <div key={person.id} className="flex items-center gap-2">
            <Initials initials={person.initials} accent={person.accent} size={26} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold leading-4 text-ink">{person.name}</p>
              <p
                className={cn(
                  'truncate text-[10px] leading-4',
                  person.status === 'In session'
                    ? 'text-green-soft'
                    : person.status === 'Away'
                      ? 'text-amber'
                      : 'text-ink-dim',
                )}
              >
                {person.status === 'In session' ? `In ${person.room}` : person.status}
              </p>
            </div>
            <span
              className={cn(
                'size-1.5 rounded-full',
                person.status === 'In session' ? 'bg-green' : person.status === 'Away' ? 'bg-amber' : 'bg-ink-dim',
              )}
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export function StorageCard({ onManage }: { onManage: () => void }) {
  const percent = storagePercent(storageUsage.usedGb, storageUsage.quotaGb)

  return (
    <section className={cn(surfaceCard, 'p-4')}>
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-semibold text-ink">Storage and plan</h2>
        <span className="rounded-full border border-line-strong bg-surface-2 px-2 py-0.5 text-[10px] text-ink-muted">
          {storageUsage.plan}
        </span>
      </div>

      <p className="mt-2.5 font-mono text-[12px] text-ink">
        {formatStorage(storageUsage.usedGb, storageUsage.quotaGb)}
      </p>
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Storage used"
        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-3"
      >
        <div className="h-full rounded-full bg-violet-300" style={{ width: `${percent}%` }} />
      </div>

      <button
        type="button"
        onClick={onManage}
        className="mt-2.5 text-[11px] font-medium text-accent-200 transition-colors hover:text-accent-100 focus-visible:underline focus-visible:outline-hidden"
      >
        Manage plan
      </button>
    </section>
  )
}

export function ActivityCard({ onNavigate }: { onNavigate: (route: Route) => void }) {
  return (
    <section className={cn(surfaceCard, 'p-4')}>
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-semibold text-ink">Recent activity</h2>
        <button
          type="button"
          onClick={() => onNavigate('messages')}
          className="text-[11px] font-medium text-ink-dim transition-colors hover:text-ink"
        >
          All activity
        </button>
      </div>

      <div className="mt-2 flex flex-col">
        {activityFeed.slice(0, 3).map((event) => (
          <button
            key={event.id}
            type="button"
            onClick={() => onNavigate(event.kind === 'file-upload' ? 'files' : 'recent')}
            className="flex items-center gap-2 rounded-lg px-1 py-2 text-left transition-colors hover:bg-surface-2/60 focus-visible:ring-2 focus-visible:ring-violet/60 focus-visible:outline-hidden"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-md bg-surface-2 text-ink-muted">
              <Icon name={ACTIVITY_ICON[event.kind]} size={14} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11px] font-medium text-ink">
                {event.actor} · {event.target}
              </span>
              <span className="block truncate text-[10px] text-ink-dim">{event.context}</span>
            </span>
            <span className="shrink-0 text-[10px] text-ink-dim">{event.time}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
