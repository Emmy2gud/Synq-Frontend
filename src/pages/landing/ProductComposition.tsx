import { Icon } from '@/components/ui/Icon'
import { Badge } from '@/components/ui/badge'
import { FileTile, Initials, LiveTag } from '@/components/ui/bits'
import { participants, pendingCollaborator } from '@/lib/data'

const TRACKS = ['Vocal', 'Lead', 'Pluck', 'Bass', 'Drums', 'FX']

const CLIPS: Record<string, { left: number; width: number; tone: string }[]> = {
  Vocal: [
    { left: 4, width: 34, tone: 'bg-violet/45' },
    { left: 44, width: 26, tone: 'bg-violet/30' },
    { left: 74, width: 20, tone: 'bg-violet/40' },
  ],
  Lead: [
    { left: 12, width: 22, tone: 'bg-teal-300/25' },
    { left: 40, width: 32, tone: 'bg-teal-300/20' },
  ],
  Pluck: [{ left: 30, width: 40, tone: 'bg-violet/25' }],
  Bass: [
    { left: 6, width: 44, tone: 'bg-emerald-300/20' },
    { left: 56, width: 34, tone: 'bg-emerald-300/15' },
  ],
  Drums: [
    { left: 2, width: 46, tone: 'bg-amber-300/20' },
    { left: 52, width: 42, tone: 'bg-amber-300/15' },
  ],
  FX: [{ left: 48, width: 22, tone: 'bg-violet/20' }],
}

/** Straight-on product composition built from the app's own surfaces — no browser chrome. */
export function ProductComposition() {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/50">
        <div className="flex h-11 items-center justify-between gap-2 border-b border-line-soft bg-bar px-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="grid size-6 place-items-center rounded-md bg-violet-deep text-accent-100">
              <Icon name="brand" size={14} />
            </span>
            <span className="truncate text-[12px] font-semibold text-ink">Late Night 808s</span>
            <Badge className="hidden border-line-strong bg-surface-3 text-[10px] font-medium text-ink-muted sm:inline-flex">
              FL Studio 24
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <LiveTag />
            <span className="font-mono text-[11px] text-ink-muted">00:42:18</span>
          </div>
        </div>

        <div className="grid gap-2.5 p-2.5 sm:grid-cols-[minmax(0,1fr)_118px]">
          <div className="relative">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line-soft bg-stage">
              {/* shared DAW surface */}
              <div className="flex h-full">
                <div className="hidden w-[52px] shrink-0 flex-col gap-1.5 border-r border-line-soft/70 p-2 sm:flex">
                  {['Browser', 'Ch', 'Pat', 'Mix'].map((label, index) => (
                    <span
                      key={label}
                      className={`rounded-[3px] px-1 py-[3px] text-[7px] leading-none ${
                        index === 2 ? 'bg-violet/30 text-accent-100' : 'text-ink-dim/70'
                      }`}
                    >
                      {label}
                    </span>
                  ))}
                </div>

                <div className="relative flex flex-1 flex-col p-2">
                  <div className="flex flex-1 flex-col justify-between gap-1">
                    {TRACKS.map((track) => (
                      <div key={track} className="flex items-center gap-1.5">
                        <span className="w-[34px] shrink-0 text-[7px] leading-none text-ink-dim/80">{track}</span>
                        <div className="relative h-[15px] flex-1 overflow-hidden rounded-[2px] bg-white/[0.03]">
                          {CLIPS[track].map((clip, index) => (
                            <span
                              key={index}
                              style={{ left: `${clip.left}%`, width: `${clip.width}%` }}
                              className={`absolute inset-y-0 rounded-[2px] ${clip.tone}`}
                            />
                          ))}
                          <span className="absolute inset-y-0 left-[46%] w-px bg-accent-200/70" />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 border-t border-line-soft/70 pt-1.5">
                    <Icon name="play" size={9} className="text-green-text" />
                    <span className="font-mono text-[7px] text-ink-dim">BPM 142</span>
                    <span className="font-mono text-[7px] text-ink-dim">04:12</span>
                    <span className="ml-auto font-mono text-[7px] text-ink-dim">1 2 3 4</span>
                  </div>
                </div>
              </div>

              <span className="absolute right-2 top-2 rounded-md bg-black/55 px-1.5 py-0.5 text-[9px] font-medium text-ink-muted backdrop-blur-sm">
                Kairo&rsquo;s shared screen
              </span>

              <svg
                className="hero-stage-cursor absolute left-0 top-0 size-3 text-accent-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M2 1.5 13 8l-4.6 1.2L6.4 14 2 1.5Z" />
              </svg>

              <div className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded-lg border border-accent-200/50 bg-surface-3/95 px-2 py-1">
                <Icon name="mouse" size={11} className="text-accent-200" />
                <span className="text-[9px] font-medium text-ink">Allow control</span>
              </div>

              <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5">
                <span className="size-1 rounded-full bg-green" />
                <span className="text-[8px] text-ink-muted">Sharing</span>
              </div>
            </div>

            <div className="mt-2 flex items-start gap-2 rounded-xl bg-[#2a2332] px-2.5 py-2">
              <Initials initials="ER" accent="teal" size={20} />
              <div className="min-w-0">
                <p className="text-[10px] font-semibold leading-4 text-ink">Elena Rostova</p>
                <p className="truncate text-[10px] leading-4 text-ink-faint">
                  Vocal take 03 is up — reverb sounds right on the hook.
                </p>
              </div>
            </div>

            <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-[#59416e] bg-[#241d2e] px-2.5 py-1.5">
              <FileTile kind="WAV" size={26} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[10px] font-semibold leading-4 text-ink">late_night_mix_v2.wav</p>
                <p className="text-[9px] leading-3.5 text-ink-dim">Audio file · 26.4 MB</p>
              </div>
              <span className="text-[9px] font-medium text-accent-200">Play</span>
            </div>
          </div>

          <div className="flex flex-col rounded-xl border border-line bg-shell p-2">
            <p className="text-[9px] font-semibold tracking-[0.04em] text-ink-dim uppercase">In this room · 2</p>
            <div className="mt-1.5 flex flex-col gap-1.5">
              {participants.map((person) => (
                <div
                  key={person.id}
                  className="flex items-center gap-1.5 rounded-lg border border-line-soft bg-surface px-1.5 py-1"
                >
                  <Initials initials={person.initials} accent={person.accent} size={20} />
                  <div className="min-w-0">
                    <p className="truncate text-[9px] font-semibold leading-3 text-ink">{person.name.split(' ')[0]}</p>
                    <p className="text-[8px] leading-3 text-green-soft">Connected</p>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-1.5 rounded-lg border border-line-soft bg-surface px-1.5 py-1">
                <Initials initials={pendingCollaborator.initials} accent="amber" size={20} />
                <div className="min-w-0">
                  <p className="truncate text-[9px] font-semibold leading-3 text-ink">
                    {pendingCollaborator.name.split(' ')[0]}
                  </p>
                  <p className="text-[8px] leading-3 text-amber">Invite pending</p>
                </div>
              </div>
            </div>

            <div className="mt-2 flex flex-col gap-1 border-t border-line-soft pt-2">
              <p className="text-[8px] font-semibold tracking-[0.04em] text-ink-dim uppercase">Shared files · 2</p>
              {[
                { name: 'vocal_take_03.wav', meta: 'Elena · 18.2 MB' },
                { name: 'late_night_mix_v2.wav', meta: 'You · 26.4 MB' },
              ].map((file) => (
                <div key={file.name} className="rounded-md bg-surface-2 px-1.5 py-1">
                  <p className="truncate text-[8px] font-medium text-ink">{file.name}</p>
                  <p className="truncate text-[7px] text-ink-dim">{file.meta}</p>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-2">
              <div className="rounded-md bg-violet py-1 text-center text-[9px] font-semibold text-white">Rejoin</div>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -bottom-8 -top-6 -z-10 rounded-[32px] bg-violet/5 blur-2xl"
      />
    </div>
  )
}
