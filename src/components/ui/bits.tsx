import { Icon, type IconComponentName } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'
import type { FileKind } from '@/lib/types'

export const surfaceCard =
  'rounded-2xl border border-line bg-surface'

export const accentAvatar = {
  violet: 'bg-[#6f35b0] text-[#f2e6ff]',
  teal: 'bg-[#34464a] text-[#c4f3de]',
  plum: 'bg-[#3b2a4b] text-[#e5caff]',
  amber: 'bg-[#3a2c18] text-[#f7d8a1]',
} as const

type AccentName = keyof typeof accentAvatar

export function Initials({
  initials,
  accent = 'violet',
  size = 32,
  className,
}: {
  initials: string
  accent?: AccentName
  size?: number
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, borderRadius: size >= 34 ? 12 : 10 }}
      className={cn(
        'grid shrink-0 place-items-center text-[13px] font-semibold leading-none',
        accentAvatar[accent],
        className,
      )}
    >
      {initials}
    </span>
  )
}

export function StatusPill({ children, tone = 'green' }: { children: React.ReactNode; tone?: 'green' | 'amber' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium leading-4',
        tone === 'green'
          ? 'border-green/30 bg-green/10 text-green-text'
          : 'border-amber/40 bg-amber/10 text-amber',
      )}
    >
      {children}
    </span>
  )
}

export const fileKindStyle: Record<FileKind, string> = {
  WAV: 'bg-[#3b2a4b] text-[#e5caff]',
  FLP: 'bg-[#2a3f47] text-[#bfe9f4]',
  ZIP: 'bg-[#3a3327] text-[#f2dcae]',
  MP3: 'bg-[#352b45] text-[#dcc8f7]',
}

export function FileTile({ kind, size = 40 }: { kind: FileKind; size?: number }) {
  return (
    <span
      style={{ height: size, width: size === 40 ? 38 : 42 }}
      className={cn(
        'grid shrink-0 place-items-center rounded-lg text-[11px] font-semibold tracking-wide',
        fileKindStyle[kind],
      )}
      aria-hidden="true"
    >
      {kind}
    </span>
  )
}

export function IconTile({ name, tone = 'violet' }: { name: IconComponentName; tone?: 'violet' | 'neutral' }) {
  return (
    <span
      className={cn(
        'grid size-10 shrink-0 place-items-center rounded-lg',
        tone === 'violet' ? 'bg-[#3b2a4b] text-[#e5caff]' : 'bg-surface-2 text-ink-muted',
      )}
    >
      <Icon name={name} size={18} />
    </span>
  )
}

export function SectionTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h2 className={cn('font-display text-[20px] leading-6 text-ink', className)}>{children}</h2>
}

export function EmptyState({
  icon,
  title,
  description,
}: {
  icon: IconComponentName
  title: string
  description: string
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-6 py-14 text-center">
      <span className="grid size-11 place-items-center rounded-xl bg-surface-2 text-ink-dim">
        <Icon name={icon} size={20} />
      </span>
      <p className="text-[14px] font-semibold text-ink">{title}</p>
      <p className="max-w-sm text-[12px] leading-5 text-ink-dim">{description}</p>
    </div>
  )
}

export function LiveTag({ label = 'LIVE' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-green-text">
      <span className="live-dot size-1.5 rounded-full bg-green" aria-hidden="true" />
      {label}
    </span>
  )
}
