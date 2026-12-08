import { Icon } from '@/components/ui/Icon'
import { Reveal } from '@/components/landing/Reveal'
import { landingSteps } from '@/lib/landing'

export function HowItWorks() {
  return (
    <section id="sessions" className="scroll-mt-24 border-t border-line-soft bg-surface-2">
      <div className="mx-auto max-w-[1240px] px-6 py-16 lg:py-20">
        <Reveal>
          <h2 className="font-display text-[26px] leading-9 text-ink-strong sm:text-[32px] sm:leading-10">
            How a session starts
          </h2>
        </Reveal>

        <div className="relative mt-9 grid gap-8 md:grid-cols-3 md:gap-6">
          <span
            aria-hidden="true"
            className="absolute left-[7%] right-[7%] top-5 hidden h-px bg-line md:block"
          />
          {landingSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 90}>
              <div className="relative">
                <span className="grid size-10 place-items-center rounded-full border border-line bg-surface font-mono text-[12px] text-accent-200">
                  {index + 1}
                </span>
                <h3 className="mt-4 flex items-center gap-2 text-[15px] font-semibold text-ink">
                  {step.title}
                  {index === 2 && <Icon name="mouse" size={13} className="text-accent-200" />}
                </h3>
                <p className="mt-1.5 max-w-[38ch] text-[12px] leading-5 text-ink-faint">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
