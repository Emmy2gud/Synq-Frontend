import { toast } from 'sonner'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/button'
import { EmptyState, SectionTitle, surfaceCard } from '@/components/ui/bits'
import { useApp } from '@/state/AppProvider'
import { cn } from '@/lib/utils'
import type { Route } from '@/lib/types'

export function MessagesPage({ navigate }: { navigate: (route: Route) => void }) {
  const { invitations, acceptInvitation, declineInvitation, updates, setRoomName } = useApp()

  return (
    <div className="px-5 py-8 md:px-8">
      <div className="mx-auto w-full max-w-[1690px]">
        <SectionTitle>Room Invitations</SectionTitle>

        <div className="mt-4 flex flex-col gap-3">
          {invitations.map((invitation) => (
            <div
              key={invitation.id}
              className={cn(surfaceCard, 'flex flex-wrap items-center gap-4 p-5 transition-colors hover:border-line-strong')}
            >
              <span
                aria-hidden="true"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-shell text-ink-dim"
              >
                <Icon name="mail" size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-semibold leading-5 text-ink">
                  {invitation.from} invited you to {invitation.room}
                </p>
                <p className="mt-1 truncate text-[12px] leading-4 text-ink-faint">
                  {invitation.daw} · {invitation.sentAt}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    declineInvitation(invitation.id)
                    toast('Invitation declined', { description: invitation.room })
                  }}
                  className="h-8 rounded-lg border border-line-strong bg-transparent px-3 text-[12px] font-medium text-ink hover:bg-surface-3"
                >
                  Decline
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    acceptInvitation(invitation.id)
                    setRoomName(invitation.room)
                    toast.success('Invitation accepted', { description: `Joining ${invitation.room}` })
                    navigate('studio')
                  }}
                  className="h-8 rounded-lg bg-violet px-3 text-[12px] font-semibold text-white hover:bg-violet/90"
                >
                  Accept Invitation
                </Button>
              </div>
            </div>
          ))}

          {invitations.length === 0 && (
            <div className={surfaceCard}>
              <EmptyState
                icon="mail"
                title="No pending invitations"
                description="Invitations from other producers land here. Ask the host for a room code to join directly."
              />
            </div>
          )}
        </div>

        <SectionTitle className="mt-7">Room Updates</SectionTitle>

        <div className={cn(surfaceCard, 'mt-3 overflow-hidden')}>
          {updates.map((update, index) => (
            <div
              key={update.id}
              className={cn(
                'flex flex-wrap items-center gap-4 px-5 py-4 transition-colors hover:bg-surface-2/50',
                index !== updates.length - 1 && 'border-b border-line-soft',
              )}
            >
              <Icon
                name={update.kind === 'file' ? 'file' : 'calendar'}
                size={20}
                className="shrink-0 text-ink-dim"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold leading-5 text-ink">{update.title}</p>
                <p className="mt-0.5 truncate text-[12px] leading-4 text-ink-faint">{update.context}</p>
              </div>
              <p className="ml-auto font-mono text-[12px] leading-4 text-ink-dim">{update.meta}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-[12px] leading-5 text-ink-dim">
          Session summaries and file activity stay in{' '}
          <button
            type="button"
            onClick={() => navigate('recent')}
            className="font-medium text-violet-200 hover:text-accent-100"
          >
            Recent Sessions
          </button>
        </p>
      </div>
    </div>
  )
}
