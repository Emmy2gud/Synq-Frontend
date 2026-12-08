import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { currentUser, invitationsSeed, notificationsSeed, roomUpdates, studioFiles } from '@/lib/data'
import type { AppNotification, Invitation, SharedFile } from '@/lib/types'

type AppState = {
  user: typeof currentUser
  roomName: string
  setRoomName: (name: string) => void
  files: SharedFile[]
  addFile: (file: SharedFile) => void
  notifications: AppNotification[]
  unreadCount: number
  markAllRead: () => void
  invitations: Invitation[]
  acceptInvitation: (id: string) => void
  declineInvitation: (id: string) => void
  updates: typeof roomUpdates
  sessionSeconds: number
  resetSessionClock: () => void
  sessionFilesCount: number
  sessionFilesSize: number
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [roomName, setRoomName] = useState('Late Night 808s')
  const [files, setFiles] = useState<SharedFile[]>(studioFiles)
  const [notifications, setNotifications] = useState<AppNotification[]>(notificationsSeed)
  const [invitations, setInvitations] = useState<Invitation[]>(invitationsSeed)
  const [sessionSeconds] = useState(42 * 60 + 18)

  const addFile = useCallback((file: SharedFile) => {
    setFiles((current) => [file, ...current])
  }, [])

  const markAllRead = useCallback(() => {
    setNotifications((current) => current.map((item) => ({ ...item, read: true })))
  }, [])

  const acceptInvitation = useCallback((id: string) => {
    const accepted = invitationsSeed.find((invite) => invite.id === id)
    setInvitations((current) => current.filter((invite) => invite.id !== id))
    if (accepted) setRoomName(accepted.room)
    setNotifications((current) =>
      current.map((item) => (item.kind === 'invite' ? { ...item, read: true } : item)),
    )
  }, [])

  const declineInvitation = useCallback((id: string) => {
    setInvitations((current) => current.filter((invite) => invite.id !== id))
    setNotifications((current) =>
      current.map((item) => (item.kind === 'invite' ? { ...item, read: true } : item)),
    )
  }, [])

  const resetSessionClock = useCallback(() => {
    /* the studio clock restarts from the reference time on every session entry */
  }, [])

  const sessionFiles = files.filter((file) => file.room === roomName)

  const value = useMemo<AppState>(
    () => ({
      user: currentUser,
      roomName,
      setRoomName,
      files,
      addFile,
      notifications,
      unreadCount: notifications.filter((item) => !item.read).length,
      markAllRead,
      invitations,
      acceptInvitation,
      declineInvitation,
      updates: roomUpdates,
      sessionSeconds,
      resetSessionClock,
      sessionFilesCount: sessionFiles.length,
      sessionFilesSize: sessionFiles.reduce((total, file) => total + file.sizeBytes, 0),
    }),
    [
      roomName,
      files,
      addFile,
      notifications,
      markAllRead,
      invitations,
      acceptInvitation,
      declineInvitation,
      sessionSeconds,
      resetSessionClock,
      sessionFiles,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used inside AppProvider')
  return context
}
