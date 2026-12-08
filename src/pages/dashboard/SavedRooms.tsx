import { useMemo, useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { EmptyState, Initials } from '@/components/ui/bits'
import { controlClass } from '@/components/ui/fields'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import type { SavedRoom } from '@/lib/types'

type SavedRoomsProps = {
  rooms: SavedRoom[]
  onOpenSession: (room: string) => void
  onViewFiles: () => void
  onAllSessions: () => void
}

export function SavedRooms({ rooms, onOpenSession, onViewFiles, onAllSessions }: SavedRoomsProps) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(rooms[0]?.id ?? '')

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return rooms
    return rooms.filter(
      (room) =>
        room.room.toLowerCase().includes(term) ||
        room.participants.some((person) => person.name.toLowerCase().includes(term)),
    )
  }, [rooms, query])

  return (
    <section aria-label="Saved rooms">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-[18px] leading-6 text-ink">Saved rooms</h2>
        <div className="flex items-center gap-2">
          <div className="relative w-[220px]">
            <Icon
              name="search"
              size={15}
              className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-dim"
            />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search rooms or producers"
              aria-label="Search rooms or producers"
              className={cn(controlClass, 'h-8 pl-8 text-[12px]')}
            />
          </div>
          <button
            type="button"
            onClick={onAllSessions}
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-[12px] font-medium text-accent-200 transition-colors hover:text-accent-100 focus-visible:ring-2 focus-visible:ring-violet/60 focus-visible:outline-hidden"
          >
            All sessions
            <Icon name="chevronDown" size={12} className="-rotate-90" />
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-3 rounded-xl border border-line bg-surface">
          <EmptyState
            icon="history"
            title="No rooms match this search"
            description="Try another room or producer name, or open All sessions to browse the complete history."
          />
        </div>
      ) : (
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((room) => {
            const isSelected = selected === room.id
            const isLive = room.availability === 'Live'

            return (
              <article
                key={room.id}
                className={cn(
                  'group relative overflow-hidden rounded-xl border bg-surface p-4 transition-colors',
                  isSelected ? 'border-violet/40 bg-violet-soft' : 'border-line hover:bg-surface-2/60',
                )}
              >
                <button
                  type="button"
                  onClick={() => setSelected(room.id)}
                  aria-pressed={isSelected}
                  aria-label={`Select ${room.room}`}
                  className="absolute inset-0 z-10 rounded-xl focus-visible:ring-2 focus-visible:ring-violet/60 focus-visible:outline-hidden"
                />

                <div className="flex items-start justify-between gap-2">
                  <h3 className="truncate text-[14px] font-semibold leading-5 text-ink">{room.room}</h3>
                  {isLive ? (
                    <span className="flex shrink-0 items-center gap-1 text-[10px] font-semibold text-green-text">
                      <span className="live-dot size-1.5 rounded-full bg-green" />
                      LIVE
                    </span>
                  ) : (
                    <Icon name="check" size={13} className="shrink-0 text-green-soft" />
                  )}
                </div>

                <div className="mt-2.5 flex items-center gap-2">
                  <div className="flex -space-x-1.5">
                    {room.participants.map((person) => (
                      <span key={person.id} className="rounded-full ring-2 ring-surface">
                        <Initials initials={person.initials} accent={person.accent} size={22} />
                      </span>
                    ))}
                  </div>
                  <p className="ml-1 min-w-0 truncate text-[11px] text-ink-faint">
                    {room.participants.map((person) => person.name.split(' ')[0]).join(', ')}
                  </p>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-ink-dim">
                  <span className="rounded border border-line bg-shell px-1.5 py-0.5">{room.daw}</span>
                  <span>{room.lastPlayed}</span>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-line-soft pt-3">
                  <span className="text-[10px] font-medium text-ink-dim">
                    {room.availability === 'Ended' ? 'Session ended' : 'Available now'}
                  </span>
                  {room.availability === 'Ended' ? (
                    <button
                      type="button"
                      onClick={onViewFiles}
                      className="relative z-20 text-[11px] font-medium text-ink-muted transition-colors hover:text-ink focus-visible:underline focus-visible:outline-hidden"
                    >
                      View files
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenSession(room.room)}
                      className="relative z-20 rounded-md bg-violet px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-violet/90 focus-visible:ring-2 focus-visible:ring-violet/60 focus-visible:outline-hidden"
                    >
                      Open session
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
