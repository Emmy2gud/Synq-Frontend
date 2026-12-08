import { Icon } from '@/components/ui/Icon'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Initials, LiveTag, surfaceCard } from '@/components/ui/bits'
import { cn } from '@/lib/utils'
import type { Participant } from '@/lib/types'

type LiveSessionSpotlightProps = {
  room: string
  daw: string
  clock: string
  participants: Participant[]
  pending?: { name: string; initials: string }
  onRejoin: () => void
  onViewFiles: () => void
}

export function LiveSessionSpotlight({
  room,
  daw,
  clock,
  participants,
  pending,
  onRejoin,
  onViewFiles,
}: LiveSessionSpotlightProps) {
  return (
    <section className={cn(surfaceCard, 'grid gap-4 p-5 lg:grid-cols-[minmax(0,1fr)_256px]')}>
      <div className="flex min-w-0 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <LiveTag />
          <h2 className="truncate font-display text-[20px] leading-6 text-ink-strong">{room}</h2>
          <Badge className="border-line-strong bg-surface-3 text-[11px] font-medium text-ink-muted">{daw}</Badge>
        </div>

        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-ink-faint">
          <span>Host · Kairo Vance</span>
          <span aria-hidden="true" className="text-line-strong">
            /
          </span>
          <span className="flex items-center gap-1 font-mono text-[12px] text-ink-muted">
            <Icon name="clock" size={13} className="text-accent-200" />
            {clock}
          </span>
          <span aria-hidden="true" className="text-line-strong">
            /
          </span>
          <span>2 producers</span>
        </p>

        <button
          type="button"
          onClick={onRejoin}
          aria-label={`Rejoin the live session ${room}`}
          className="group relative mt-3 grid min-h-[132px] flex-1 place-items-center overflow-hidden rounded-xl border border-line-soft bg-stage px-4 py-5 text-center transition-colors hover:border-line-strong focus-visible:ring-2 focus-visible:ring-violet/60 focus-visible:outline-hidden"
        >
          <span className="flex flex-col items-center gap-1">
            <span className="text-[13px] font-semibold leading-5 text-[#e8ddf2]">Kairo&rsquo;s shared screen</span>
            <span className="text-[11px] leading-5 text-ink-faint">{daw} · Sharing live</span>
          </span>

          <span className="absolute left-3 top-3 flex items-center gap-1.5">
            <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((bar) => (
                <span
                  key={bar}
                  style={{ animationDelay: `${bar * 0.12}s` }}
                  className="h-3 w-[2px] origin-bottom rounded-full bg-green/60 [animation:synq-meter_1.4s_ease-in-out_infinite]"
                />
              ))}
            </span>
            <span className="text-[10px] font-medium text-green-soft">Audio live</span>
          </span>

          <span className="absolute bottom-3 right-3 rounded-md bg-black/40 px-1.5 py-0.5 text-[10px] text-ink-muted opacity-0 transition-opacity group-hover:opacity-100">
            Open stage
          </span>
        </button>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button
            type="button"
            onClick={onRejoin}
            className="h-8 rounded-lg bg-violet px-3.5 text-[12px] font-semibold text-white hover:bg-violet/90"
          >
            Rejoin session
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={onViewFiles}
            className="h-8 gap-1.5 rounded-lg border border-line-strong bg-surface-2 px-3 text-[12px] font-medium text-ink hover:bg-surface-3"
          >
            <Icon name="folder" size={14} />
            View files
          </Button>
        </div>
      </div>

      <div className="flex flex-col rounded-xl border border-line bg-shell p-3">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold tracking-[0.05em] text-ink-dim">IN THIS ROOM</p>
          <span className="text-[10px] text-ink-dim">{participants.length}</span>
        </div>

        <div className="mt-2 flex flex-col gap-1.5">
          {participants.map((person) => (
            <div
              key={person.id}
              className="flex items-center gap-2 rounded-lg border border-line-soft bg-surface px-2 py-1.5"
            >
              <Initials initials={person.initials} accent={person.accent} size={26} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-semibold leading-4 text-ink">{person.name}</p>
                <p className="text-[10px] leading-4 text-green-soft">{person.role} · Connected</p>
              </div>
              <Icon name="micActive" size={13} className="text-green-soft" />
            </div>
          ))}

          {pending && (
            <div className="flex items-center gap-2 rounded-lg border border-dashed border-line-strong bg-surface px-2 py-1.5">
              <Initials initials={pending.initials} accent="amber" size={26} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-semibold leading-4 text-ink">{pending.name}</p>
                <p className="text-[10px] leading-4 text-amber">Invite pending</p>
              </div>
            </div>
          )}
        </div>

        <p className="mt-auto pt-2 text-[10px] leading-4 text-ink-dim">Screen share · chat · files</p>
      </div>
    </section>
  )
}
