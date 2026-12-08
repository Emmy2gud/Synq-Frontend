import { toast } from 'sonner'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/button'
import { pendingCollaborator, savedRooms } from '@/lib/data'
import { useElapsed } from '@/hooks/useElapsed'
import { useApp } from '@/state/AppProvider'
import type { Route } from '@/lib/types'
import { LiveSessionSpotlight } from './LiveSessionSpotlight'
import { SavedRooms } from './SavedRooms'
import { CollaborationChart } from './CollaborationChart'
import {
  CollaborateFallback,
  CollaboratorsCard,
  ConnectByCode,
  InvitationsCard,
  StorageCard,
} from './DashboardRail'

type DashboardPageProps = {
  navigate: (route: Route) => void
  onOpenSession: (room: string) => void
}

function greeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export function DashboardPage({ navigate, onOpenSession }: DashboardPageProps) {
  const {
    user,
    roomName,
    setRoomName,
    files,
    invitations,
    acceptInvitation,
    declineInvitation,
    sessionSeconds,
  } = useApp()
  const clock = useElapsed(sessionSeconds)

  const libraryCount = files.filter((file) => file.library !== false).length
  const hasLiveSession = savedRooms.some((room) => room.availability === 'Live')

  const openRoom = (room: string) => {
    setRoomName(room)
    onOpenSession(room)
  }

  const joinByCode = (code: string) => {
    setRoomName('Late Night 808s')
    toast.success('Joined room', { description: `${code} · Late Night 808s` })
    navigate('studio')
  }

  return (
    <div className="px-5 py-4 md:px-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-display text-[24px] leading-8 text-ink-strong">
            {greeting()}, {user.name.split(' ')[0]}
          </h2>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-ink-faint">
            {hasLiveSession ? (
              <>
                <span className="flex items-center gap-1.5">
                  <span className="live-dot size-1.5 rounded-full bg-green" />
                  {roomName} is live
                </span>
                <span aria-hidden="true" className="text-line-strong">
                  /
                </span>
                <span>FL Studio 24</span>
                <span aria-hidden="true" className="text-line-strong">
                  /
                </span>
                <span>2 producers</span>
              </>
            ) : (
              'No live session right now'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            onClick={() => navigate('create')}
            className="h-9 gap-1.5 rounded-lg bg-violet px-3.5 text-[12px] font-semibold text-white hover:bg-violet/90"
          >
            <Icon name="plus" size={12} />
            Create room
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate('join')}
            className="h-9 gap-1.5 rounded-lg border border-line-strong bg-surface-2 px-3 text-[12px] font-medium text-ink hover:bg-surface-3"
          >
            <Icon name="joinRoom" size={14} />
            Join room
          </Button>
        </div>
      </div>

      <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_356px]">
        <div className="flex min-w-0 flex-col gap-4">
          {hasLiveSession ? (
            <LiveSessionSpotlight
              room={roomName}
              daw="FL Studio 24"
              clock={clock}
              participants={[
                {
                  id: 'kairo',
                  name: 'Kairo Vance',
                  initials: 'KV',
                  role: 'Host',
                  connected: true,
                  accent: 'violet',
                },
                {
                  id: 'elena',
                  name: 'Elena Rostova',
                  initials: 'ER',
                  role: 'Guest',
                  connected: true,
                  accent: 'teal',
                },
              ]}
              pending={
                invitations.length > 0
                  ? { name: pendingCollaborator.name, initials: pendingCollaborator.initials }
                  : undefined
              }
              onRejoin={() => openRoom(roomName)}
              onViewFiles={() => navigate('files')}
            />
          ) : (
            <CollaborateFallback onCreate={() => navigate('create')} />
          )}

          <SavedRooms
            rooms={savedRooms}
            onOpenSession={openRoom}
            onViewFiles={() => navigate('files')}
            onAllSessions={() => navigate('recent')}
          />

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: 'Saved sessions', value: savedRooms.length, icon: 'history' as const },
              { label: 'Shared files', value: libraryCount, icon: 'folder' as const },
              { label: 'Pending invitations', value: invitations.length, icon: 'mail' as const },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                <span className="grid size-8 place-items-center rounded-lg bg-surface-2 text-ink-dim">
                  <Icon name={stat.icon} size={15} />
                </span>
                <div>
                  <p className="font-display text-[18px] leading-6 text-ink tabular-nums">{stat.value}</p>
                  <p className="text-[11px] leading-4 text-ink-dim">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          <CollaborationChart />
        </div>

        <aside className="flex min-w-0 flex-col gap-4">
          <ConnectByCode onJoin={joinByCode} onCreate={() => navigate('create')} />
          <InvitationsCard
            invitations={invitations}
            onAccept={(invitation) => {
              acceptInvitation(invitation.id)
              openRoom(invitation.room)
            }}
            onDecline={(id) => {
              declineInvitation(id)
              toast('Invitation declined')
            }}
          />
          <CollaboratorsCard />
          <StorageCard onManage={() => navigate('settings')} />
         
        </aside>
      </div>
    </div>
  )
}
