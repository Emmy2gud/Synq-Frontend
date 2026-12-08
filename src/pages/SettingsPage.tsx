import { useState } from 'react'
import { toast } from 'sonner'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/button'
import { surfaceCard } from '@/components/ui/bits'
import { SelectField, TextField } from '@/components/ui/fields'
import { microphoneOptions, outputOptions } from '@/lib/data'
import { useApp } from '@/state/AppProvider'
import { cn } from '@/lib/utils'

function CheckToggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (value: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'grid size-[18px] shrink-0 place-items-center rounded-[4px] border transition-colors focus-visible:ring-2 focus-visible:ring-violet/50 focus-visible:outline-hidden',
        checked
          ? 'border-transparent bg-transparent text-ink hover:text-violet-200'
          : 'border-line-strong bg-surface-2 text-transparent hover:border-violet/60',
      )}
    >
      <Icon name="check" size={14} />
    </button>
  )
}

export function SettingsPage() {
  const { user } = useApp()
  const [username, setUsername] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [microphone, setMicrophone] = useState(microphoneOptions[0])
  const [output, setOutput] = useState(outputOptions[0])
  const [requireApproval, setRequireApproval] = useState(true)
  const [desktopNotifications, setDesktopNotifications] = useState(true)
  const [saving, setSaving] = useState(false)

  const save = () => {
    setSaving(true)
    window.setTimeout(() => {
      setSaving(false)
      toast.success('Settings saved', { description: `${username} · ${microphone.split(' (')[0]}` })
    }, 600)
  }

  return (
    <div className="px-5 py-8 md:px-8">
      <div className="mx-auto flex w-full max-w-[1690px] flex-col gap-5">
        <section className={cn(surfaceCard, 'p-6')}>
          <h2 className="font-display text-[18px] leading-6 text-ink-strong">Account</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <TextField
              id="settings-username"
              label="Username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="name"
            />
            <TextField
              id="settings-email"
              label="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
            />
                        <TextField
              id="settings-current-password"
              label='Current Password'
              type='password'
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="current-password"
            />
            <TextField
              id="settings-new-password"
              label="New Password"
              type="password"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="new-password"
            />
                      <Button
            type="button"
            onClick={save}
            disabled={saving}
            className="h-9 rounded-lg col-span-2 bg-violet px-4 text-[13px] font-semibold text-white hover:bg-violet/90 disabled:opacity-70"
          >
            {saving ? 'Saving…' : 'Save Settings'}
          </Button>
          </div>
        </section>
  
        <section className={cn(surfaceCard, 'p-6')}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-[18px] leading-6 text-ink-strong">Audio &amp; Video</h2>
            <Button
              type="button"
              variant="ghost"
              onClick={() =>
                toast('Audio test running', {
                  description: 'Recording 3 seconds from your microphone to check levels.',
                })
              }
              className="h-9 gap-2 rounded-lg border border-line-strong bg-surface-2 px-3 text-[12px] font-medium text-ink hover:bg-surface-3"
            >
              <Icon name="waveform" size={16} />
              Run Audio Test
            </Button>
          </div>

          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <SelectField
              id="settings-microphone"
              label="Microphone"
              value={microphone}
              onValueChange={setMicrophone}
              options={microphoneOptions}
            />
            <SelectField
              id="settings-output"
              label="Speaker / Studio Output"
              value={output}
              onValueChange={setOutput}
              options={outputOptions}
            />
          </div>
        </section>

        <section className={cn(surfaceCard, 'p-6')}>
          <h2 className="font-display text-[18px] leading-6 text-ink-strong">Screen Sharing &amp; Remote Control</h2>
          <div className="mt-3 flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-line-soft py-3">
              <p className="text-[13px] leading-5 text-ink">Require host approval before granting mouse &amp; keyboard control</p>
              <CheckToggle
                checked={requireApproval}
                onChange={setRequireApproval}
                label="Require host approval before granting control"
              />
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <p className="text-[13px] leading-5 text-ink">Show desktop notifications for remote control requests</p>
              <CheckToggle
                checked={desktopNotifications}
                onChange={setDesktopNotifications}
                label="Show desktop notifications for remote control requests"
              />
            </div>
          </div>
        </section>


      </div>
    </div>
  )
}
