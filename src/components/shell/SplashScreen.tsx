import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { bootSteps } from '@/lib/data'
import { cn } from '@/lib/utils'
import type { BootStepState } from '@/lib/types'

type StepId = (typeof bootSteps)[number]['id']

const TIMELINE: { at: number; step: StepId }[] = [
  { at: 520, step: 'audio' },
  { at: 1080, step: 'devices' },
  { at: 1620, step: 'session' },
]

export function SplashScreen({ onDone }: { onDone: () => void }) {
  const [states, setStates] = useState<Record<StepId, BootStepState>>({
    audio: 'active',
    devices: 'pending',
    session: 'pending',
  })
  const [progress, setProgress] = useState(8)
  const [leaving, setLeaving] = useState(false)
  const finished = useRef(false)

  const finish = () => {
    if (finished.current) return
    finished.current = true
    setLeaving(true)
    window.setTimeout(onDone, 240)
  }

  useEffect(() => {
    const timers: number[] = []

    TIMELINE.forEach(({ at, step }) => {
      timers.push(
        window.setTimeout(() => {
          setStates((current) => {
            const next = { ...current }
            for (const entry of bootSteps) {
              const index = bootSteps.findIndex((item) => item.id === step)
              const entryIndex = bootSteps.findIndex((item) => item.id === entry.id)
              if (entryIndex < index) next[entry.id] = 'done'
              if (entryIndex === index) next[entry.id] = 'active'
            }
            return next
          })
          setProgress(prog => ({ audio: 34, devices: 66, session: 92 }[step] ?? prog))
        }, at),
      )
    })

    timers.push(
      window.setTimeout(() => {
        setStates({ audio: 'done', devices: 'done', session: 'done' })
        setProgress(100)
      }, 2050),
    )
    timers.push(window.setTimeout(finish, 2280))
    timers.push(window.setTimeout(finish, 4200))

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const skip = () => finish()
    window.addEventListener('pointerdown', skip, { once: true })
    window.addEventListener('keydown', skip, { once: true })

    return () => {
      timers.forEach((id) => window.clearTimeout(id))
      document.body.style.overflow = previousOverflow
      window.removeEventListener('pointerdown', skip)
      window.removeEventListener('keydown', skip)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Starting Synq Studio Desktop"
      className={cn(
        'fixed inset-0 z-[60] grid place-items-center bg-stage transition-opacity duration-200',
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100',
      )}
    >
      <div className="w-[440px] max-w-[90vw]">
        <div className="flex items-center gap-4">
          <span className="grid size-16 place-items-center rounded-2xl bg-violet-deep text-accent-100 shadow-lg shadow-violet/20">
            <Icon name="brand" size={36} />
          </span>
          <svg
            viewBox="0 0 180 40"
            className="splash-wave h-10 flex-1 text-violet"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 20h14l6-12 8 26 7-18 6 12 10-22 8 30 6-16h15l5-8 7 16h6l5-10 6 10h12l4-6 5 12h14"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="mt-5">
          <p className="font-display text-[28px] leading-8 text-ink-strong">Synq</p>
          <p className="mt-0.5 text-[12px] leading-5 text-ink-dim">Studio Desktop · Version 1.0.0</p>
        </div>

        <ul className="mt-7 flex flex-col gap-2">
          {bootSteps.map((step) => {
            const state = states[step.id]
            return (
              <li
                key={step.id}
                className={cn(
                  'flex h-9 items-center gap-3 rounded-lg px-2.5 text-[13px] transition-colors',
                  state === 'active' ? 'bg-surface-2 text-ink' : 'text-ink-muted',
                )}
              >
                <span className="grid size-4 place-items-center">
                  {state === 'done' ? (
                    <Icon name="check" size={15} className="text-green-text" />
                  ) : state === 'active' ? (
                    <span className="size-3 animate-spin rounded-full border-[1.5px] border-violet-200 border-t-transparent" />
                  ) : (
                    <span className="size-2 rounded-full bg-line-strong" />
                  )}
                </span>
                <span className="flex-1">{step.label}</span>
                <span
                  className={cn(
                    'text-[11px]',
                    state === 'done' ? 'text-green-text' : state === 'active' ? 'text-violet-200' : 'text-ink-dim',
                  )}
                >
                  {state === 'done' ? 'Ready' : state === 'active' ? 'Starting' : 'Waiting'}
                </span>
              </li>
            )
          })}
        </ul>

        <div className="mt-6 h-[3px] w-full overflow-hidden rounded-full bg-surface-3">
          <div
            className="h-full rounded-full bg-violet transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-4 flex h-8 items-center justify-between">
          <p className="text-[11px] text-ink-dim">Preparing your studio</p>
          <button
            type="button"
            onClick={finish}
            className="rounded-md px-2 py-1 text-[11px] font-medium text-ink-muted transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-violet/60 focus-visible:outline-hidden"
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  )
}
