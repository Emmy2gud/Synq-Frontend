import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { weeklyCollaboration } from '@/lib/data'
import { formatMinutes } from '@/lib/format'

export function CollaborationChart() {
  const max = Math.max(...weeklyCollaboration.map((entry) => entry.minutes))
  const total = weeklyCollaboration.reduce((sum, entry) => sum + entry.minutes, 0)

  return (
    <section className="rounded-xl border border-line bg-surface p-4" aria-label="Collaboration time">
      <div className="flex items-center justify-between">
        <h2 className="text-[13px] font-semibold text-ink">Collaboration time</h2>
        <p className="text-[11px] text-ink-dim">
          Last 7 days · <span className="font-mono text-ink-muted">{formatMinutes(total)}</span>
        </p>
      </div>

      <div className="mt-4 flex h-[72px] items-end gap-2">
        {weeklyCollaboration.map((entry) => (
          <Tooltip key={entry.day}>
            <TooltipTrigger asChild>
              <button
                type="button"
                aria-label={`${entry.day} · ${formatMinutes(entry.minutes)}`}
                style={{ height: `${Math.max(4, (entry.minutes / max) * 72)}px` }}
                className="max-w-[52px] flex-1 rounded-t-[3px] bg-violet/70 transition-colors hover:bg-violet focus-visible:bg-violet focus-visible:outline-hidden"
              />
            </TooltipTrigger>
            <TooltipContent
              side="top"
              sideOffset={6}
              className="border border-line-strong bg-surface-3 text-[11px] text-ink"
            >
              {entry.day} · {formatMinutes(entry.minutes)}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-7 gap-2 text-center text-[10px] text-ink-dim">
        {weeklyCollaboration.map((entry) => (
          <span key={entry.day}>{entry.day}</span>
        ))}
      </div>
    </section>
  )
}
