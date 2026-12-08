
import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/button'
import { Initials, surfaceCard } from '@/components/ui/bits'
import { controlClass, Field } from '@/components/ui/fields'
import { Input } from '@/components/ui/input'
import { useApp } from '@/state/AppProvider'
import { cn } from '@/lib/utils'
import type { Route } from '@/lib/types'

export function JoinRoomPage({ navigate }: { navigate: (route: Route) => void }) {
  const { invitations, acceptInvitation, setRoomName } = useApp()

  const [code, setCode] = useState('SYNQ-8492')
  const [error, setError] = useState<string | undefined>()

  const enterStudio = (room: string, source: string) => {
    setRoomName(room)

    toast.success('Joined room', {
      description: `${room} · ${source}`,
    })

    navigate('studio')
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()

    const cleaned = code.trim()

    if (cleaned.length < 4) {
      setError('Enter the room code shared by the host')
      return
    }

    setError(undefined)

    enterStudio('Late Night 808s', `code ${cleaned.toUpperCase()}`)
  }

  return (
    <div className="min-h-full bg-[#090A0D] px-5 py-8 text-[#E8EAF2] md:px-8">
      <div className="mx-auto w-full max-w-[1690px]">

        {/* Page Header */}
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <h2 className="font-display text-[30px] font-semibold leading-tight tracking-tight text-[#F1F2F7] md:text-[36px]">
              Join a producer&apos;s room
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#929DB3] md:text-[15px]">
              Enter the 8-character room code shared by the host to enter the Room Lobby.
            </p>
          </div>

          <div className="flex h-12 items-center gap-2 rounded-2xl border border-[#39304E] bg-[#211C2D] px-4">
            <span className="size-2 rounded-full bg-[#A78BFA]" />

            <span className="text-[12px] font-semibold uppercase tracking-wide text-[#C4A5FF]">
              {invitations.length} Pending Invitation
              {invitations.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-3">

          {/* Join With Code */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className={cn(
              surfaceCard,
              'lg:col-span-2 flex flex-col rounded-2xl border border-[#303B50] bg-[#151A24] p-6 md:p-8',
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-[12px] font-semibold uppercase tracking-wide text-[#B99AFF]">
                Join With a Code
              </span>

              <span className="text-[12px] font-medium uppercase text-[#7D8BA5]">
                Private Session
              </span>
            </div>

            <h3 className="mt-8 text-[24px] font-semibold tracking-tight text-[#E9ECF5] md:text-[28px]">
              Your next session starts here.
            </h3>

            <p className="mt-3 text-[15px] leading-6 text-[#929DB3]">
              Paste the code your collaborator shared with you.
            </p>

            <div className="mt-7">
              <Field
                label="Room code"
                htmlFor="room-code"
                error={error}
              >
                <div className="relative">
                  <Input
                    id="room-code"
                    value={code}
                    onChange={(event) => {
                      setCode(event.target.value.toUpperCase())
                      if (error) setError(undefined)
                    }}
                    placeholder="SYNQ-0000"
                    autoComplete="off"
                    spellCheck={false}
                    aria-invalid={error ? true : undefined}
                    className={cn(
                      controlClass,
                      'h-[78px] rounded-xl border-[#8055C9] bg-[#10141E] pl-5 pr-36 font-mono text-[25px] tracking-[0.15em] text-[#E5DDF5] placeholder:text-[#6D6680] md:text-[32px]',
                    )}
                  />

                  <Button
                    type="button"
                    variant="ghost"
                    onClick={async () => {
                      try {
                        const text = await navigator.clipboard.readText()

                        if (text) {
                          setCode(text.trim().toUpperCase())
                          setError(undefined)

                          toast('Code pasted', {
                            description: text.trim().toUpperCase(),
                          })

                          return
                        }
                      } catch {
                        // Clipboard access may be unavailable.
                      }

                      toast('Paste the code manually', {
                        description: 'Clipboard access is blocked in this window.',
                      })
                    }}
                    className="absolute right-3 top-1/2 h-11 -translate-y-1/2 rounded-xl border border-[#30394B] bg-[#242B3A] px-4 text-[13px] font-semibold text-[#E3E6F0] hover:bg-[#30394B]"
                  >
                    Paste Code
                  </Button>
                </div>
              </Field>
            </div>

            <Button
              type="submit"
              className="mt-7 h-[60px] w-full gap-2 rounded-xl bg-[#7650E2] text-[15px] font-semibold text-white transition-colors hover:bg-[#865FF0]"
            >
              Join Room
              <Icon name="joinRoom" size={18} />
            </Button>

            <div className="mt-7 flex items-center gap-3 rounded-xl border border-[#172C29] bg-[#101D1C] px-4 py-5">
              <Icon
                name="check"
                size={18}
                className="shrink-0 text-[#81C7AE]"
              />

              <p className="text-[13px] leading-5 text-[#8CAFA6]">
                You&apos;ll enter the lobby first to check your audio before the session starts.
              </p>
            </div>
          </form>

          {/* Pending Invitations */}
          <div
            className={cn(
              surfaceCard,
              'rounded-2xl border border-[#39304E] bg-[#1B1828] p-6 md:p-8',
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[16px] font-semibold text-[#E4DFF0]">
                Pending Room Invitations
              </h3>

              <span className="grid size-8 place-items-center rounded-lg bg-[#38294F] text-[13px] font-semibold text-[#D2B8FF]">
                {invitations.length}
              </span>
            </div>

            {invitations.length > 0 ? (
              <div className="mt-5 flex flex-col gap-6">
                {invitations.map((invitation) => (
                  <div key={invitation.id}>
                    <Initials
                      initials={invitation.from
                        .split(' ')
                        .map((word) => word[0])
                        .join('')
                        .slice(0, 2)}
                      accent="plum"
                      size={64}
                    />

                    <h4 className="mt-5 text-[23px] font-semibold leading-tight text-[#F0EAF9]">
                      {invitation.room}
                    </h4>

                    <p className="mt-2 text-[13px] leading-5 text-[#9C91B2]">
                      Invited by {invitation.from} · {invitation.daw}
                    </p>

                    <div className="my-5 h-px bg-[#393247]" />

                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-lg bg-[#292238] px-3 py-2 text-[12px] font-medium text-[#BDA8D6]">
                        {invitation.daw}
                      </span>

                      <span className="rounded-lg bg-[#292238] px-3 py-2 text-[12px] font-medium text-[#BDA8D6]">
                        Private room
                      </span>
                    </div>

                    <Button
                      type="button"
                      onClick={() => {
                        acceptInvitation(invitation.id)

                        enterStudio(
                          invitation.room,
                          `invited by ${invitation.from}`,
                        )
                      }}
                      className="mt-5 h-[60px] w-full rounded-xl bg-[#7650E2] text-[14px] font-semibold text-white hover:bg-[#865FF0]"
                    >
                      Accept &amp; Join
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed border-[#393247] px-4 py-8 text-center">
                <Initials initials="SY" accent="plum" size={48} />

                <p className="mt-4 text-[14px] font-medium text-[#E4DFF0]">
                  No pending invitations
                </p>

                <p className="mt-2 text-[12px] leading-5 text-[#9C91B2]">
                  Ask your collaborator for a room code or check your messages.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Studio Setup */}
        <div
          className={cn(
            surfaceCard,
            'mt-7 rounded-2xl border border-[#303B50] bg-[#121720] p-6 md:p-7',
          )}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-[19px] font-semibold text-[#E1E5F0]">
              Before you join
            </h3>

            <span className="text-[12px] font-semibold uppercase text-[#7D8BA5]">
              Your Studio Setup
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">

            {/* Microphone */}
            <div className="rounded-2xl border border-[#293447] bg-[#1A202C] p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#8291AB]">
                01&nbsp; Microphone
              </p>

              <h4 className="mt-2 text-[16px] font-medium text-[#DDE2ED]">
                Shure SM7B
              </h4>

              <p className="mt-2 text-[13px] text-[#8492AA]">
                Focusrite Scarlett
              </p>
            </div>

            {/* Studio Output */}
            <div className="rounded-2xl border border-[#293447] bg-[#1A202C] p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#8291AB]">
                02&nbsp; Studio Output
              </p>

              <h4 className="mt-2 text-[16px] font-medium text-[#DDE2ED]">
                Focusrite USB ASIO
              </h4>

              <p className="mt-2 text-[13px] text-[#8492AA]">
                Review routing in the lobby
              </p>
            </div>

            {/* Target DAW */}
            <div className="rounded-2xl border border-[#293447] bg-[#1A202C] p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#8291AB]">
                03&nbsp; Target DAW
              </p>

              <h4 className="mt-2 text-[16px] font-medium text-[#DDE2ED]">
                FL Studio 24
              </h4>

              <p className="mt-2 text-[13px] text-[#8492AA]">
                Windows desktop
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
