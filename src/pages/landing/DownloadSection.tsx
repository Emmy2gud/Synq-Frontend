import { toast } from 'sonner'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/landing/Reveal'
import { landingBuilds, landingRequirements } from '@/lib/landing'
import { cn } from '@/lib/utils'

const STATE_STYLE = {
  supported: 'border-green/30 bg-green/10 text-green-text',
  coming: 'border-line-strong bg-surface-3 text-ink-muted',
  planned: 'border-line bg-canvas text-ink-dim',
} as const

export function DownloadSection() {
  return (
    <section id="download" className="scroll-mt-24 border-y border-line-soft bg-surface-2">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-6 py-16 lg:grid-cols-[minmax(0,1fr)_330px] lg:py-20">
        <Reveal>
          <h2 className="max-w-[22ch] font-display text-[26px] leading-9 text-ink-strong sm:text-[32px] sm:leading-10">
            Run the same session on Windows
          </h2>
          <p className="mt-3 max-w-[52ch] text-[14px] leading-6 text-ink-faint">
            The desktop app is where sharing and remote control happen, so your DAW stays exactly as you set it up.
          </p>
  
          <Button
            type="button"
            onClick={() =>
              toast('Download started', { description: 'Synq Studio Desktop · Windows 64-bit' })
            }
            className="mt-6 h-11 gap-2 rounded-lg bg-violet px-5 text-[14px] font-semibold text-white hover:bg-violet/90"
          >
            <Icon name="download" size={16} />
            Download for Windows
          </Button>

          <ul className="mt-6 flex flex-col gap-2">
            {landingRequirements.map((requirement) => (
              <li key={requirement} className="flex items-center gap-2 text-[12px] text-ink-muted">
                <Icon name="check" size={14} className="text-green-text" />
                {requirement}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={90}>
          <div className="rounded-2xl border border-line bg-surface p-4">
            <p className="text-[11px] font-semibold tracking-[0.04em] text-ink-dim">BUILDS</p>
            <div className="mt-2 flex flex-col divide-y divide-line-soft">
              {landingBuilds.map((build) => (
                <div key={build.platform} className="flex items-center justify-between gap-3 py-2.5">
                  <div>
                    <p
                      className={cn(
                        'text-[13px] font-medium',
                        build.state === 'supported' ? 'text-ink' : 'text-ink-muted',
                      )}
                    >
                      {build.platform}
                    </p>
                    <p className="text-[11px] text-ink-dim">{build.note}</p>
                  </div>
                  <span
                    className={cn(
                      'rounded-full border px-2 py-0.5 text-[10px] font-medium',
                      STATE_STYLE[build.state],
                    )}
                  >
                    {build.state === 'supported' ? 'Available' : build.state === 'coming' ? 'Coming soon' : 'Not planned'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
