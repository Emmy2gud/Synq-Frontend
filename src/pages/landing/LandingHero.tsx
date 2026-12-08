import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/button'
import { ProductComposition } from './ProductComposition'
import type { Route } from '@/lib/types'

export function LandingHero({
  navigate,
  onWatch,
}: {
  navigate: (route: Route) => void
  onWatch: () => void
}) {
  return (
    <section className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 pb-16 pt-14 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-14 lg:pb-24 lg:pt-20">
      <div>
        <h1 className="font-display text-[40px] leading-[1.08] tracking-[-0.01em] text-ink-strong sm:text-[52px] lg:text-[56px] lg:leading-[60px]">
          Share your DAW.
          <br />
          Work in the same session.
        </h1>
        <p className="mt-5 max-w-[52ch] text-[15px] leading-7 text-ink-faint">
          Create a room, send the code, and let another producer see your session and take control when you allow it.
          Stems, chat and files stay with the room.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Button
            type="button"
            onClick={() => navigate('dashboard')}
            className="h-11 gap-2 rounded-lg bg-violet px-5 text-[14px] font-semibold text-white hover:bg-violet/90"
          >
            Open Synq
            <Icon name="joinRoom" size={16} />
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={onWatch}
            className="h-11 gap-2 rounded-lg border border-line-strong bg-transparent px-4 text-[14px] font-medium text-ink hover:bg-surface-2"
          >
            <Icon name="play" size={12} className="text-accent-200" />
            Watch a session
          </Button>
        </div>

        <dl className="mt-9 grid max-w-[420px] grid-cols-3 gap-4 border-t border-line-soft pt-5">
          {[
            { value: '8-char', label: 'room code to join' },
            { value: '2 GB', label: 'max file transfer' },
            { value: 'Windows', label: '64-bit desktop build' },
          ].map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-[13px] text-ink">{item.value}</dt>
              <dd className="mt-0.5 text-[11px] leading-4 text-ink-dim">{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="lg:-mr-6">
        <ProductComposition />
      </div>
    </section>
  )
}
