import type { ReactNode } from 'react'
import { Icon } from '@/components/ui/Icon'
import { FileTile, Initials } from '@/components/ui/bits'
import { Reveal } from '@/components/landing/Reveal'
import { collaboratorsOnline, studioFiles } from '@/lib/data'
import { landingFeatureCards } from '@/lib/landing'
import { cn } from '@/lib/utils'

function StemsCard() {
  return (
    <div className="mt-4 rounded-xl bg-[#2a2332] p-3">
      <div className="flex items-start gap-2.5">
        <Initials initials="KV" accent="violet" size={26} />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold text-ink">Kairo Vance</p>
          <p className="mt-1 rounded-lg bg-violet-soft2 px-2.5 py-1.5 text-[12px] leading-5 text-[#eee7f4]">
            Mix v2 — more room on the vocal.
          </p>
          <div className="mt-2 flex items-center gap-2 rounded-lg border border-[#59416e] bg-[#241d2e] px-2.5 py-2">
            <FileTile kind="WAV" size={30} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold text-ink">late_night_mix_v2.wav</p>
              <p className="text-[10px] text-ink-dim">Audio file · 26.4 MB</p>
            </div>
            <span className="flex items-center gap-1 rounded-md bg-[#3c2b50] px-2 py-1 text-[10px] font-semibold text-[#e5caff]">
              <Icon name="play" size={8} />
              Play audio
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function FilesCard() {
  return (
    <div className="mt-4 flex flex-col gap-2">
      {studioFiles.slice(0, 3).map((file) => (
        <div key={file.id} className="flex items-center gap-2.5 rounded-lg bg-surface-4 px-2.5 py-2">
          <FileTile kind={file.kind} size={30} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-semibold text-ink">{file.name}</p>
            <p className="text-[10px] text-ink-dim">
              {file.uploadedBy} · {file.size}
            </p>
          </div>
          <Icon name="download" size={14} className="text-accent-200" />
        </div>
      ))}
    </div>
  )
}

function DevicesCard() {
  return (
    <div className="mt-4 flex flex-col gap-2">
      {[
        { label: 'Microphone', value: 'Shure SM7B (Focusrite Scarlett)' },
        { label: 'Output', value: 'Focusrite USB ASIO' },
      ].map((row) => (
        <div key={row.label} className="rounded-lg border border-line-strong bg-canvas px-2.5 py-2">
          <p className="text-[10px] text-ink-dim">{row.label}</p>
          <div className="mt-0.5 flex items-center justify-between gap-2">
            <p className="truncate text-[11px] text-ink">{row.value}</p>
            <Icon name="chevronDown" size={12} className="text-ink-dim" />
          </div>
        </div>
      ))}
    </div>
  )
}

function PresenceCard() {
  return (
    <div className="mt-4 grid gap-1.5 sm:grid-cols-2">
      {collaboratorsOnline.map((person) => (
        <div key={person.id} className="flex items-center gap-2 rounded-lg border border-line-soft bg-shell px-2 py-1.5">
          <Initials initials={person.initials} accent={person.accent} size={22} />
          <div className="min-w-0">
            <p className="truncate text-[10px] font-semibold text-ink">{person.name}</p>
            <p
              className={cn(
                'text-[9px]',
                person.status === 'In session' ? 'text-green-soft' : person.status === 'Away' ? 'text-amber' : 'text-ink-dim',
              )}
            >
              {person.status === 'In session' ? `In session · ${person.room}` : person.status}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

const CARD_CONTENT: Record<string, () => ReactNode> = {
  stems: StemsCard,
  files: FilesCard,
  devices: DevicesCard,
  presence: PresenceCard,
}

export function FeatureBento() {
  return (
    <section id="files" className="scroll-mt-24 bg-shell">
      <div className="mx-auto max-w-[1240px] px-6 py-16 lg:py-20">
        <Reveal>
          <h2 className="font-display text-[26px] leading-9 text-ink-strong sm:text-[32px] sm:leading-10">
            Everything a session needs
          </h2>
          <p className="mt-3 max-w-[56ch] text-[14px] leading-6 text-ink-faint">
            Chat, files and devices live with the room instead of in four separate tools.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-12">
          {landingFeatureCards.map((card, index) => {
            const Content = CARD_CONTENT[card.id]
            return (
              <Reveal key={card.id} delay={index * 70} className={card.span}>
                <article className="h-full rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong">
                  <h3 className="text-[15px] font-semibold leading-6 text-ink">{card.title}</h3>
                  <p className="mt-1.5 max-w-[46ch] text-[12px] leading-5 text-ink-faint">{card.body}</p>
                  <Content />
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
