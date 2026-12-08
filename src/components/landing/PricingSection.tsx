
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/landing/Reveal'
import type { Route } from '@/lib/types'

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
}

const faqs = [
  {
    question: 'Do both producers need the same DAW installed?',
    answer:
      'Yes. Synq connects producers working in the same supported DAW. Both users should have FL Studio installed to collaborate in the same studio session.',
  },
  {
    question: 'Is Synq compatible with external audio?',
    answer:
      'Synq is designed for real-time studio collaboration. Audio sharing and supported collaboration features depend on the current version of the desktop application.',
  },
  {
    question: 'Which audio drivers and interfaces are supported?',
    answer:
      'Synq is built for Windows studio workflows, including ASIO-based audio setups. Your audio interface and driver should be configured correctly in your DAW.',
  },
  {
    question: 'How do studio sessions and permissions work?',
    answer:
      'A producer creates a studio room and invites another producer. Session permissions help control who can make changes during the collaboration.',
  },
  {
    question: 'Can I use Synq on Windows 10 and Windows 11?',
    answer:
      'Synq is designed for Windows desktop. Check the download page for the latest supported Windows versions and system requirements.',
  },
]

export function PricingSection({
  navigate,
}: {
  navigate: (route: Route) => void
}) {
  return (
    <section
      id="plans"
      className="scroll-mt-20 bg-canvas px-6 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1000px]">
        {/* Pricing Header */}
        <Reveal>
          <div className="text-center">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Simple plans for every studio
            </h2>

            <p className="mt-2 text-xs text-ink-dim sm:text-sm">
              Start collaborating for free, or upgrade for more studio features.
            </p>
          </div>
        </Reveal>

        {/* Pricing Cards */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {/* Free Plan */}
          <Reveal>
            <div className="flex h-full flex-col rounded-xl border border-line-soft bg-surface-1 p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-ink">
                  Producer Free
                </h3>

                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-xl font-semibold text-ink">
                    $0
                  </span>
                  <span className="text-xs text-ink-dim">/ mo</span>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-ink-dim">
                Everything you need to begin your studio sessions.
              </p>

              <ul className="mt-4 flex flex-1 flex-col gap-2.5">
                {[
                  'Unlimited studio room access',
                  'Real-time studio collaboration',
                  'Core producer tools & features',
                ].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs text-ink-muted"
                  >
                    <span className="mt-0.5 text-emerald-400">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                type="button"
                onClick={() => scrollToSection('download')}
                className="mt-5 h-9 w-full rounded-lg bg-surface-2 text-xs font-medium text-ink hover:bg-surface-3"
              >
                Download Free
              </Button>
            </div>
          </Reveal>

          {/* Pro Plan */}
          <Reveal>
            <div className="flex h-full flex-col rounded-xl border border-violet/30 bg-surface-1 p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-ink">
                  Producer Pro
                </h3>

                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-xl font-semibold text-ink">
                    $14
                  </span>
                  <span className="text-xs text-ink-dim">/ mo</span>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-ink-dim">
                For active producers who want more from every session.
              </p>

              <ul className="mt-4 flex flex-1 flex-col gap-2.5">
                {[
                  'Everything included in Producer Free',
                  'Extended collaboration features',
                  'Full access to Pro studio tools',
                ].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs text-ink-muted"
                  >
                    <span className="mt-0.5 text-emerald-400">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                type="button"
                onClick={() => navigate('dashboard')}
                className="mt-5 h-9 w-full gap-2 rounded-lg bg-violet text-xs font-semibold text-white hover:bg-violet/90"
              >
                <Icon name="joinRoom" size={13} />
                Start Producer Pro
              </Button>
            </div>
          </Reveal>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-10">
          {/* FAQ Intro */}
          <Reveal>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-dim">
                FAQ
              </p>

              <h2 className="mt-3 max-w-[300px] font-display text-2xl font-semibold leading-tight text-ink sm:text-3xl">
                Frequently asked questions
              </h2>

              <p className="mt-3 max-w-[300px] text-xs leading-relaxed text-ink-dim">
                Everything you need to know about Synq, studio collaboration,
                and getting started with your sessions.
              </p>
            </div>
          </Reveal>

          {/* FAQ Accordion */}
          <Reveal>
            <div className="flex flex-col gap-2">
              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-line-soft bg-surface-1"
                  open={index === 0}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 text-xs font-medium text-ink [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>

                    <span className="shrink-0 text-ink-dim transition-transform duration-200 group-open:rotate-180">
                      <Icon name="chevronDown" size={14} />
                    </span>
                  </summary>

                  <div className="px-4 pb-4 text-xs leading-relaxed text-ink-dim">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 border-t border-line-soft pt-8">
          <Reveal>
            <div className="flex flex-col gap-5 rounded-2xl border border-violet/20 bg-gradient-to-r from-violet/20 to-violet-deep/20 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <h3 className="font-display text-base font-semibold text-ink">
                  Ready to open a studio room?
                </h3>

                <p className="mt-2 max-w-md text-xs leading-relaxed text-ink-dim">
                  Free to collaborate. Built for FL Studio, Windows, and your
                  next great session.
                </p>
              </div>

              <Button
                type="button"
                onClick={() => scrollToSection('download')}
                className="h-10 shrink-0 gap-2 rounded-lg bg-violet px-5 text-xs font-semibold text-white hover:bg-violet/90"
              >
                <Icon name="download" size={14} />
                Download Synq for Windows
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
