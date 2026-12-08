import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { Initials } from '@/components/ui/bits'
import { Reveal } from '@/components/landing/Reveal'
import { cn } from '@/lib/utils'
import type { PermissionState } from '@/lib/types'

const STATES: { id: PermissionState; title: string; body: string }[] = [
  {
    id: 'requested',
    title: 'Requested',
    body: 'A guest asks for your mouse and keyboard. Nothing moves until you answer.',
  },
  {
    id: 'allowed',
    title: 'Allowed',
    body: 'Their cursor appears on your screen and edits happen live in the DAW.',
  },
  {
    id: 'revoked',
    title: 'Revoked',
    body: 'One click in the session banner ends access; the share keeps running.',
  },
]

function DemoSurface({ state }: { state: PermissionState }) {
  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line-soft bg-stage">
      <div className="flex h-9 items-center justify-between border-b border-line-soft/80 px-3">
        <div className="flex items-center gap-2">
          <span className="grid size-5 place-items-center rounded bg-violet-deep text-accent-100">
            <Icon name="brand" size={11} />
          </span>
          <span className="text-[11px] font-medium text-ink">Late Night 808s</span>
          <span className="rounded bg-surface-3 px-1.5 py-0.5 text-[9px] text-ink-muted">FL Studio 24</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="live-dot size-1.5 rounded-full bg-green" />
          <span className="font-mono text-[10px] text-ink-muted">00:42:18</span>
        </div>
      </div>

      <div className="flex h-[calc(100%-36px)] flex-col">
        <div className="flex flex-1 flex-col gap-1 p-2.5">
          {[
            { track: 'Vocal', clips: [{ left: 2, width: 38 }, { left: 46, width: 30 }] },
            { track: 'Lead', clips: [{ left: 12, width: 24 }, { left: 52, width: 26 }] },
            { track: 'Pluck', clips: [{ left: 28, width: 44 }] },
            { track: 'Bass', clips: [{ left: 4, width: 52 }] },
            { track: 'Drums', clips: [{ left: 0, width: 46 }, { left: 50, width: 44 }] },
          ].map((row, index) => (
            <div key={row.track} className="flex flex-1 items-stretch gap-2">
              <span
                className={cn(
                  'flex w-[74px] shrink-0 items-center gap-1 rounded px-1.5 text-[9px]',
                  index === 0 ? 'bg-violet/25 text-accent-100' : 'text-ink-dim',
                )}
              >
                <span className="size-1 rounded-full bg-current opacity-60" />
                {row.track}
              </span>
              <div className="relative flex-1 rounded-sm bg-white/[0.03]">
                {row.clips.map((clip, clipIndex) => (
                  <span
                    key={clipIndex}
                    style={{ left: `${clip.left}%`, width: `${clip.width}%` }}
                    className="absolute inset-y-[2px] rounded-[2px] bg-violet/30"
                  />
                ))}
                <span className="absolute inset-y-0 left-[46%] w-px bg-accent-200/70" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex h-6 items-center gap-3 border-t border-line-soft/70 px-3">
          <span className="flex items-center gap-1">
            <Icon name="play" size={8} className="text-green-text" />
            <span className="font-mono text-[8px] text-ink-dim">142 BPM</span>
          </span>
          <span className="font-mono text-[8px] text-ink-dim">00:42</span>
          <span className="ml-auto font-mono text-[8px] text-ink-dim">1 · 2 · 3 · 4</span>
        </div>
      </div>

      {state === 'requested' && (
        <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-accent-200/50 bg-surface-3/95 px-3 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <Initials initials="ER" accent="teal" size={24} />
            <p className="truncate text-[11px] font-medium text-ink">
              Elena Rostova requests mouse and keyboard control
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="rounded-md bg-violet px-2 py-1 text-[10px] font-semibold text-white">Allow control</span>
            <span className="rounded-md border border-line-strong px-2 py-1 text-[10px] font-medium text-ink">Deny</span>
          </div>
        </div>
      )}

      {state === 'allowed' && (
        <>
          <div className="absolute left-3 top-11 flex items-center gap-1.5 rounded-md bg-black/55 px-2 py-1">
            <span className="size-1.5 rounded-full bg-green" />
            <span className="text-[10px] text-green-soft">Elena has control</span>
          </div>
          <svg
            className="remote-cursor absolute left-1/3 top-1/2 size-4 text-accent-200 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M2 1.5 13 8l-4.6 1.2L6.4 14 2 1.5Z" />
          </svg>
        </>
      )}

      {state === 'revoked' && (
        <div className="absolute left-3 top-11 flex items-center gap-1.5 rounded-md bg-black/55 px-2 py-1">
          <Icon name="close" size={11} className="text-ink-dim" />
          <span className="text-[10px] text-ink-muted">Control revoked · still sharing</span>
        </div>
      )}
    </div>
  )
}

export function PermissionDemo() {
  const [state, setState] = useState<PermissionState>('requested')

  return (
    <section id="control" className="scroll-mt-24 border-y border-line-soft bg-surface">
      <div className="mx-auto max-w-[1240px] px-6 py-16 lg:py-24">
        <Reveal>
          <h2 className="max-w-[24ch] font-display text-[26px] leading-9 text-ink-strong sm:text-[32px] sm:leading-10">
            Remote control, only when you allow it
          </h2>
          <p className="mt-3 max-w-[56ch] text-[14px] leading-6 text-ink-faint">
            Someone else driving your DAW is the whole point of the session — and the thing that needs a clear
            boundary. The host holds the switch.
          </p>
        </Reveal>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_268px]">
          <Reveal delay={80}>
            <DemoSurface state={state} />
          </Reveal>

          <div className="flex flex-col gap-2">
            {STATES.map((option, index) => {
              const active = option.id === state
              return (
                <Reveal key={option.id} delay={120 + index * 60}>
                  <button
                    type="button"
                    onClick={() => setState(option.id)}
                    aria-pressed={active}
                    className={cn(
                      'w-full rounded-xl border px-3 py-2.5 text-left transition-colors focus-visible:ring-2 focus-visible:ring-violet/60 focus-visible:outline-hidden',
                      active
                        ? 'border-violet/50 bg-violet-soft'
                        : 'border-line bg-surface-2 hover:border-line-strong hover:bg-surface-3',
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={cn(
                          'size-1.5 rounded-full',
                          option.id === 'allowed' ? 'bg-green' : option.id === 'revoked' ? 'bg-ink-dim' : 'bg-accent-200',
                        )}
                      />
                      <span className={cn('text-[13px] font-semibold', active ? 'text-ink-strong' : 'text-ink')}>
                        {option.title}
                      </span>
                    </span>
                    <span className="mt-1 block text-[12px] leading-5 text-ink-dim">{option.body}</span>
                  </button>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
