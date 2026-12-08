import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import type { Route } from '@/lib/types'

type AuthTab = 'signin' | 'signup' | 'reset'

const TABS: { id: AuthTab; label: string }[] = [
  { id: 'signin', label: 'Sign In' },
  { id: 'signup', label: 'Create Account' },
  { id: 'reset', label: 'Reset' },
]

export function AuthPage({ navigate }: { navigate: (route: Route) => void }) {
  const [tab, setTab] = useState<AuthTab>('signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('kairo@synqstudio.audio')
  const [password, setPassword] = useState('••••••••••••')
  const [showPassword, setShowPassword] = useState(false)
  const [resetSent, setResetSent] = useState(false)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()

    if (!email.trim()) {
      toast.error('Please enter your email address')
      return
    }

    if (tab === 'signin') {
      if (!password.trim()) {
        toast.error('Please enter your password')
        return
      }
      toast.success('Signed in to Synq', { description: email })
      navigate('dashboard')
      return
    }

    if (tab === 'signup') {
      if (!name.trim()) {
        toast.error('Please enter your name')
        return
      }
      if (!password.trim()) {
        toast.error('Please choose a password')
        return
      }
      toast.success('Studio account created', { description: `Welcome, ${name.trim()}` })
      navigate('dashboard')
      return
    }

    setResetSent(true)
    toast.success('Reset link sent', { description: `Check ${email} for recovery instructions.` })
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-10 text-ink">
      <div className="flex w-full max-w-[400px] flex-col items-center">
        <div className="grid size-11 place-items-center rounded-xl bg-violet text-white shadow-lg shadow-violet/25">
          <Icon name="brand" size={22} />
        </div>

        <h1 className="mt-3.5 font-display text-[26px] leading-8 tracking-tight text-ink-strong">Synq</h1>
        <p className="mt-1 text-center text-[13px] text-ink-dim">
          Sign in to connect with your studio collaborators
        </p>

        <div className="mt-6 w-full rounded-2xl border border-line bg-surface p-5 shadow-2xl shadow-black/40">
          <div
            role="tablist"
            aria-label="Authentication mode"
            className="grid grid-cols-3 gap-1 rounded-xl border border-line-soft bg-canvas p-1"
          >
            {TABS.map((item) => {
              const active = tab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setTab(item.id)
                    setResetSent(false)
                  }}
                  className={cn(
                    'h-8 rounded-lg text-[12px] font-medium transition-colors',
                    active ? 'bg-surface-3 text-ink' : 'text-ink-muted hover:text-ink',
                  )}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
            {tab === 'signup' && (
              <div className="flex flex-col gap-1.5">
                <label htmlFor="auth-name" className="text-[12px] font-medium text-ink-muted">
                  Full name
                </label>
                <Input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Kairo Vance"
                  autoComplete="name"
                  className="h-10 rounded-lg border-line-soft bg-canvas px-3 text-[13px] text-ink placeholder:text-ink-dim focus-visible:border-violet focus-visible:ring-0"
                />
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="auth-email" className="text-[12px] font-medium text-ink-muted">
                Email address
              </label>
              <Input
                id="auth-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@studio.audio"
                autoComplete="email"
                className="h-10 rounded-lg border-line-soft bg-canvas px-3 text-[13px] text-ink placeholder:text-ink-dim focus-visible:border-violet focus-visible:ring-0"
              />
            </div>

            {tab !== 'reset' && (
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="auth-password" className="text-[12px] font-medium text-ink-muted">
                    Password
                  </label>
                  {tab === 'signin' && (
                    <button
                      type="button"
                      onClick={() => {
                        setTab('reset')
                        setResetSent(false)
                      }}
                      className="text-[11px] font-medium text-accent-200 transition-colors hover:text-accent-100"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    autoComplete={tab === 'signin' ? 'current-password' : 'new-password'}
                    className="h-10 rounded-lg border-line-soft bg-canvas pl-3 pr-14 text-[13px] text-ink placeholder:text-ink-dim focus-visible:border-violet focus-visible:ring-0"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-medium text-ink-dim transition-colors hover:text-ink"
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>
            )}

            {tab === 'reset' && resetSent && (
              <p className="rounded-lg border border-violet/30 bg-violet-soft/40 px-3 py-2 text-[12px] text-accent-100">
                Password reset instructions were sent to <span className="font-medium">{email}</span>.
              </p>
            )}

            <Button
              type="submit"
              className="mt-1 h-10 w-full rounded-lg bg-violet text-[13px] font-semibold text-white transition-colors hover:bg-violet/90"
            >
              {tab === 'signin' && 'Sign In to Studio'}
              {tab === 'signup' && 'Create Studio Account'}
              {tab === 'reset' && (resetSent ? 'Resend Reset Link' : 'Send Reset Link')}
            </Button>
          </form>
        </div>

        <button
          type="button"
          onClick={() => navigate('landing')}
          className="mt-5 text-[12px] text-ink-dim transition-colors hover:text-ink"
        >
          ← Back to overview
        </button>
      </div>
    </div>
  )
}

