export type Route =
  | 'landing'
  | 'auth'
  | 'dashboard'
  | 'recent'
  | 'create'
  | 'join'
  | 'ended'
  | 'studio'
  | 'files'
  | 'messages'
  | 'settings'

export type AvatarAccent = 'violet' | 'teal' | 'plum'

export type Participant = {
  id: string
  name: string
  initials: string
  role: 'Host' | 'Guest'
  connected: boolean
  accent: AvatarAccent
  daw?: string
}

export type SessionRecord = {
  id: string
  room: string
  participants: string[]
  daw: string
  date: string
  duration: string
  status: 'Completed' | 'Live'
}

export type FileKind = 'WAV' | 'FLP' | 'ZIP' | 'MP3'

export type SharedFile = {
  id: string
  name: string
  kind: FileKind
  room: string
  uploadedBy: string
  date: string
  size: string
  sizeBytes: number
  mine?: boolean
  /** Files shared inside the live studio channel (subset of the workspace library). */
  inStudio?: boolean
  /** Set to false for files that only exist inside a live session, not the workspace library. */
  library?: boolean
}

export type ChatAttachment = {
  name: string
  kind: FileKind
  size: string
}

export type ChatMessage = {
  id: string
  authorId: string
  author: string
  initials: string
  accent: AvatarAccent
  time: string
  body: string
  mine?: boolean
  attachment?: ChatAttachment
  sharedNote?: string
}

export type NotificationKind = 'invite' | 'file' | 'session' | 'remote'

export type AppNotification = {
  id: string
  kind: NotificationKind
  title: string
  context: string
  time: string
  read: boolean
}

export type Invitation = {
  id: string
  room: string
  from: string
  daw: string
  sentAt: string
}

export type RoomUpdate = {
  id: string
  kind: 'file' | 'session'
  title: string
  context: string
  meta: string
}

export type RoomAvailability = 'Live' | 'Joinable' | 'Ended'

export type PresenceStatus = 'In session' | 'Online' | 'Away'

export type ActivityKind = 'file-upload' | 'session-ended' | 'control-granted' | 'session-started'

export type PermissionState = 'requested' | 'allowed' | 'revoked'

export type BootStepState = 'pending' | 'active' | 'done'

export type SavedRoom = {
  id: string
  room: string
  daw: string
  participants: Pick<Participant, 'id' | 'name' | 'initials' | 'accent' | 'role'>[]
  lastPlayed: string
  availability: RoomAvailability
}

export type CollaboratorPresence = {
  id: string
  name: string
  initials: string
  accent: AvatarAccent
  daw: string
  status: PresenceStatus
  room?: string
}

export type ActivityEvent = {
  id: string
  kind: ActivityKind
  actor: string
  target: string
  context: string
  time: string
}

export type StorageUsage = { plan: string; usedGb: number; quotaGb: number }

export type WeeklyCollaboration = { day: string; minutes: number }
