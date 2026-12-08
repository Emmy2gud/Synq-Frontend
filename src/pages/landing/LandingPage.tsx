import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/landing/Reveal'
import { currentUser } from '@/lib/data'
import { landingDaws, landingNav, landingTestimonial } from '@/lib/landing'
import { LandingHero } from './LandingHero'
import { PermissionDemo } from './PermissionDemo'
import { FeatureBento } from './FeatureBento'
import { HowItWorks } from './HowItWorks'
import { DownloadSection } from './DownloadSection'
import type { Route } from '@/lib/types'
import { Link } from "react-router-dom";
import { PricingSection } from '@/components/landing/PricingSection'

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function LandingPage({ navigate }: { navigate: (route: Route) => void }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-canvas text-ink">
      <header className="sticky top-0 z-40 h-[72px] border-b border-line-soft bg-shell/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-[1240px] items-center justify-between gap-4 px-6">
          <a href="#top" onClick={(event) => event.preventDefault()} className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-violet-deep text-accent-100">
              <Icon name="brand" size={20} />
            </span>
            <span className="flex flex-col">
              <span className="font-display text-[18px] leading-[18px] text-ink">Synq</span>
              <span className="text-[10px] leading-3 text-ink-dim">Studio Desktop</span>
            </span>
          </a>

          <nav aria-label="Product" className="hidden items-center gap-1 md:flex">
            {landingNav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="rounded-lg px-3 py-2 text-[13px] font-medium text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink focus-visible:ring-2 focus-visible:ring-violet/60 focus-visible:outline-hidden"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('auth')}
              className="h-9 rounded-lg px-3 text-[13px] font-medium text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink"
            >
              Sign in
            </button>
            <Button
              type="button"
              onClick={() => navigate('dashboard')}
              className="h-9 gap-1.5 rounded-lg bg-violet px-4 text-[13px] font-semibold text-white hover:bg-violet/90"
            >
              Open Synq
              <Icon name="joinRoom" size={14} />
            </Button>
          </div>
        </div>
      </header>

      <main id="top">
        <LandingHero navigate={navigate} onWatch={() => scrollToSection('control')} />

        <section aria-label="Supported DAWs" className="border-y border-line-soft bg-shell py-5">
          <div className="mx-auto flex max-w-[1240px] items-center gap-8 overflow-hidden px-6">
            <p className="hidden shrink-0 text-[12px] font-medium text-ink-dim sm:block">
              Works inside the DAW you already use
            </p>
            <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
              <div className="marquee-track flex w-max items-center">
                {[...landingDaws, ...landingDaws].map((daw, index) => (
                  <span key={`${daw}-${index}`} className="flex items-center gap-2 px-5">
                    <span className="grid size-6 place-items-center rounded-md border border-line bg-surface-2 font-mono text-[9px] text-accent-200">
                      {daw.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="whitespace-nowrap text-[13px] text-ink-muted">{daw}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <PermissionDemo />
        <FeatureBento />
        <HowItWorks />

        <PricingSection navigate={navigate} />



        <section className="bg-canvas h-[60vh]">
          <div className="mx-auto max-w-[1240px] px-6 py-16 lg:py-20">
            <Reveal>
              <figure className="border-line-soft lg:border-l lg:pl-8">
                <blockquote className="max-w-[62ch] font-display text-[22px] leading-8 text-ink sm:text-4xl sm:leading-9">
                  “{landingTestimonial.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <Avatar className="size-9">
                    <AvatarImage src={currentUser.avatar} alt={`${currentUser.name} portrait`} />
                    <AvatarFallback className="bg-[#34464a] text-[11px] text-[#c4f3de]">KV</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-[13px] font-semibold text-ink">{landingTestimonial.name}</p>
                    <p className="text-[12px] text-ink-dim">{landingTestimonial.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        <DownloadSection />
      </main>

      <footer className="bg-shell p-10 h-[70vh]">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-6  py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">


<div>
  <div className="flex items-center gap-3">
    <div className="flex items-center gap-3">
      <span className="grid size-7 place-items-center rounded-md bg-violet-deep text-accent-100">
        <Icon name="brand" size={16} />
      </span>

      <span className="text-[13px] font-medium text-ink">
        Synq
      </span>
    </div>

    <span className="text-[12px] border border-ink-dim px-3 py-0.5 rounded-sm text-ink-dim">
      v1.0.4
    </span>
  </div>

  <div className="mt-5 w-90">
    <p className="text-sm text-ink-dim leading-relaxed">
      Real-time desktop studio collaboration for music producers.
      Built natively for Windows and FL Studio.
    </p>
  </div>
</div>


          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-5 text-[12px] text-ink-muted">
            <div>
              <button
                type="button"
                onClick={() => scrollToSection('sessions')}
                className="transition-colors hover:text-ink text-lg"
              >
                Product
              </button>
              <div className='flex flex-col gap-2 text-ink-dim mt-4'>
                <Link to={""}>
                  Studio Workspace
                </Link>
                <Link to={""}>
                  Session Workflow
                </Link>
                <Link to={""}>
                  Windows & ASIO
                </Link>
                <Link to={""}>
                  Plans
                </Link>
              </div>
            </div>
            <div>
              <button type="button" onClick={() => scrollToSection('control')} className="transition-colors hover:text-ink text-lg">
                Resources
              </button>
              <div className='flex flex-col gap-2 text-ink-dim mt-4'>
                <Link to={""}>
                  FAQ
                </Link>
                <Link to={""}>
                  FL Studio Setup
                </Link>
                <Link to={""}>
                  Release Notes
                </Link>
                <Link to={""}>
                  Support
                </Link>
              </div>
            </div>
            <div>
              <button type="button" onClick={() => scrollToSection('download')} className="transition-colors hover:text-ink text-lg">
                Legal & Trust
              </button>
              <div className='flex flex-col gap-2 text-ink-dim mt-4'>
                <Link to={""}>
                  Privacy Policy
                </Link>
                <Link to={""}>
                  Terms of Service
                </Link>
                <Link to={""}>
                  Control Safety
                </Link>
                <Link to={""}>
                  Contact
                </Link>
              </div>
            </div>

          </nav>

        </div>
        <hr className='border-t border-ink-dim mt-15' />

<div className='flex justify-between mt-10 '><span className='text-ink-dim text-sm'>© 2026 Synq Studio · Built for Windows & FL Studio</span> <p className='text-ink-dim'> All Relay Nodes Operational</p></div>

            
      </footer>
    </div>
  )
}
