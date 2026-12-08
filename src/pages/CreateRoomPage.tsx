import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/button'
import { surfaceCard } from '@/components/ui/bits'
import { SelectField, TextAreaField, TextField } from '@/components/ui/fields'
import { dawOptions, privacyOptions } from '@/lib/data'
import { useApp } from '@/state/AppProvider'
import { cn } from '@/lib/utils'
import type { Route } from '@/lib/types'

export function CreateRoomPage({ navigate }: { navigate: (route: Route) => void }) {
  const { setRoomName } = useApp()
  const [name, setName] = useState('Late Night 808s')
  const [description, setDescription] = useState('')
  const [daw, setDaw] = useState(dawOptions[0])
  const [privacy, setPrivacy] = useState(privacyOptions[0])
  const [error, setError] = useState<string | undefined>()

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim()) {
      setError('Room name is required')
      return
    }
    setError(undefined)
    setRoomName(name.trim())
    toast.success('Room created', {
      description: `${name.trim()} · code SYNQ-8492 · ${daw.split(' (')[0]}`,
    })
    navigate('studio')
  }

  type step = {
    id: "01" | "02" | "03",
    label: string,
    description: string
  }


  const directions: step[] = [
    { id: "01", label: "Create your room", description: "Set your DAW and room privacy." },
    { id: "02", label: "Invite a producer", description: "Share your room code from the lobby.." },
    { id: "03", label: "Make something together", description: "Check your audio, then start collaborating." }
  ]

  return (
    <div className="px-5 py-8 md:px-8">
      <div className="mx-auto w-full max-w-[1690px]">
        <h2 className="font-display text-[26px] leading-8 text-ink-strong">Start a new studio room</h2>
        <p className="mt-1 text-[13px] leading-5 text-ink-faint">
          Configure your session details. You will get a shareable room code in the lobby.
        </p>
        <div className='grid grid-cols-4 gap-2 '>
          <form onSubmit={handleSubmit} noValidate className={cn(surfaceCard, 'mt-6 p-6 col-span-3')}>
            <div className="flex flex-col gap-5">
              <TextField
                id="room-name"
                label="Room name"
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  if (error) setError(undefined)
                }}
                error={error}
                placeholder="Late Night 808s"
                autoComplete="off"
              />

              <TextAreaField
                id="room-description"
                label="Room description"
                optional
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Working on the hook bassline and drum mix..."
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField id="room-daw" label="DAW selection" value={daw} onValueChange={setDaw} options={dawOptions} />
                <SelectField
                  id="room-privacy"
                  label="Room privacy"
                  value={privacy}
                  onValueChange={setPrivacy}
                  options={privacyOptions}
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2 border-t border-line-soft pt-5">
              <Button
                type="button"
                variant="ghost"
                onClick={() => navigate('dashboard')}
                className="h-9 rounded-lg border border-line-strong bg-surface-2 px-4 text-[13px] font-medium text-ink hover:bg-surface-3"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-9 gap-1.5 rounded-lg bg-violet px-4 text-[13px] font-semibold text-white hover:bg-violet/90"
              >
                <Icon name="plus" size={14} />
                Create Room
              </Button>
            </div>
          </form>
          <div className={cn(surfaceCard, 'mt-6 p-6')}>
            <h1 className='font-medium text-xs leading-8 text-ink-dim '>ROOM PREVIEW</h1>
            <p>Late Night 808s</p>
            <div className='text-xs my-4 rounded-lg p-2 bg-[#302740]'>Private · Room Code Required</div>
            <div className='flex justify-between mt-4'>
              <p className='text-xs text-ink-dim'>Host</p>
              <p className='text-xs'>Kairo Vance</p>
            </div>
            <div className='flex justify-between mt-2'>
              <p className='text-xs text-ink-dim'>DAW</p>
              <p className='text-xs'>FL Studio 24</p>
            </div>
            <div className='flex justify-between mt-2'>
              <p className='text-xs text-ink-dim'>Platform</p>
              <p className='text-xs'>Windows</p>
            </div>
            <div className=' mt-6 rounded-lg p-3 bg-[#10141E]'>
              <h1 className='font-medium text-xs leading-8 text-ink-dim '>Your room code comes next</h1>
              <p className='text-ink-dim text-xs'>Create the room, then copy your code from the lobby to invite a producers</p>
            </div>
          </div>
          <div className={cn(surfaceCard, 'mt-6 p-6 col-span-4 flex justify-between')}>
            {
              directions.map((direction) => (
                <div key={direction.id} className='flex-1'>
                <div className='flex items-center gap-2'>
                  <span className='text-xs '>{direction.id}</span>
                  <p className='text-xs '>{direction.label}</p>
                </div>
                <div className='text-sm mt-1 text-ink-dim' >{direction.description}</div>
                </div>

              ))
            }
  

          </div>
        </div>

      </div>

    </div>
  )
}
