import type {
  ActivityEvent,
  AppNotification,
  ChatMessage,
  CollaboratorPresence,
  Invitation,
  Participant,
  RoomUpdate,
  SavedRoom,
  SessionRecord,
  SharedFile,
  StorageUsage,
  WeeklyCollaboration,
} from './types'

export const currentUser = {
  name: 'Kairo Vance',
  initials: 'KV',
  email: 'kairo@synqstudio.audio',
  plan: 'Producer Pro',
  presence: 'Online',
  machine: 'Windows Studio',
  avatar: '/avatars/kairo-vance.jpg',
}

export const participants: Participant[] = [
  {
    id: 'kairo',
    name: 'Kairo Vance',
    initials: 'KV',
    role: 'Host',
    connected: true,
    accent: 'violet',
    daw: 'FL Studio 24',
  },
  { id: 'elena', name: 'Elena Rostova', initials: 'ER', role: 'Guest', connected: true, accent: 'teal' },
   { id: 'jane', name: 'Jane Rostova', initials: 'JR', role: 'Guest', connected: true, accent: 'teal' },
]

export const pendingCollaborator = {
  id: 'marcus',
  name: 'Marcus Chen',
  initials: 'MC',
  status: 'Invite pending',
}

export const sessions: SessionRecord[] = [
  {
    id: 's-1',
    room: 'Late Night 808s',
    participants: ['Kairo Vance', 'Elena Rostova'],
    daw: 'FL Studio 24',
    date: 'Dec 5, 2026',
    duration: '1h 42m',
    status: 'Completed',
  },
  {
    id: 's-2',
    room: 'Synthwave Arp Mix',
    participants: ['Kairo Vance', 'Marcus Chen'],
    daw: 'FL Studio 24',
    date: 'Dec 4, 2026',
    duration: '54m',
    status: 'Completed',
  },
  {
    id: 's-3',
    room: 'Vocal Chop Session',
    participants: ['Kairo Vance', 'Devon Brooks'],
    daw: 'FL Studio 24',
    date: 'Dec 2, 2026',
    duration: '2h 15m',
    status: 'Completed',
  },
]

export const studioFiles: SharedFile[] = [
  {
    id: 'f-1',
    name: 'vocal_take_03.wav',
    kind: 'WAV',
    room: 'Late Night 808s',
    uploadedBy: 'Elena',
    date: 'Dec 5, 2026',
    size: '18.2 MB',
    sizeBytes: 18.2,
    inStudio: true,
    library: false,
  },
  {
    id: 'f-2',
    name: 'late_night_mix_v2.wav',
    kind: 'WAV',
    room: 'Late Night 808s',
    uploadedBy: 'You',
    date: 'Dec 5, 2026',
    size: '26.4 MB',
    sizeBytes: 26.4,
    mine: true,
    inStudio: true,
    library: false,
  },
  {
    id: 'f-3',
    name: '808_Sub_Stem.wav',
    kind: 'WAV',
    room: 'Late Night 808s',
    uploadedBy: 'Kairo Vance',
    date: 'Dec 5, 2026',
    size: '24.8 MB',
    sizeBytes: 24.8,
  },
  {
    id: 'f-4',
    name: 'LateNight_v4.flp',
    kind: 'FLP',
    room: 'Late Night 808s',
    uploadedBy: 'Elena Rostova',
    date: 'Dec 5, 2026',
    size: '4.2 MB',
    sizeBytes: 4.2,
  },
  {
    id: 'f-5',
    name: 'Arp_Lead_Dry.wav',
    kind: 'WAV',
    room: 'Synthwave Arp Mix',
    uploadedBy: 'Marcus Chen',
    date: 'Dec 4, 2026',
    size: '18.4 MB',
    sizeBytes: 18.4,
  },
]

export const chatMessages: ChatMessage[] = [
  {
    id: 'm-1',
    authorId: 'elena',
    author: 'Elena Rostova',
    initials: 'ER',
    accent: 'teal',
    time: '10:42',
    body: 'Vocal take 03 is up. Can you check the reverb on the hook?',
  },
  {
    id: 'm-2',
    authorId: 'kairo',
    author: 'Kairo Vance',
    initials: 'KV',
    accent: 'violet',
    time: '10:43',
    body: 'I’ve shared mix v2 with a little more space on the vocal.',
    mine: true,
    attachment: { name: 'late_night_mix_v2.wav', kind: 'WAV', size: '26.4 MB' },
    sharedNote: 'Shared with the session',
  },
]

export const notificationsSeed: AppNotification[] = [
  {
    id: 'n-1',
    kind: 'invite',
    title: 'Elena Rostova invited you to Late Night 808s',
    context: 'FL Studio 24',
    time: '10m',
    read: false,
  },
  {
    id: 'n-2',
    kind: 'file',
    title: 'Marcus Chen uploaded Arp_Lead_Dry.wav',
    context: 'Synthwave Arp Mix',
    time: 'Yesterday',
    read: false,
  },
  {
    id: 'n-3',
    kind: 'session',
    title: 'Vocal Chop Session summary saved',
    context: 'Session ended · Dec 2, 2026',
    time: 'Dec 2',
    read: true,
  },
  {
    id: 'n-4',
    kind: 'remote',
    title: 'Remote control request from Elena Rostova',
    context: 'Late Night 808s',
    time: 'Dec 1',
    read: true,
  },
]

export const invitationsSeed: Invitation[] = [
  {
    id: 'i-1',
    room: 'Late Night 808s',
    from: 'Elena Rostova',
    daw: 'FL Studio 24',
    sentAt: 'Sent 10 minutes ago',
  },
]

export const roomUpdates: RoomUpdate[] = [
  {
    id: 'u-1',
    kind: 'file',
    title: 'Marcus Chen uploaded Arp_Lead_Dry.wav',
    context: 'In Synthwave Arp Mix · Yesterday',
    meta: '18.4 MB',
  },
  {
    id: 'u-2',
    kind: 'session',
    title: 'Vocal Chop Session summary saved',
    context: 'Session ended · Dec 2, 2026',
    meta: '2h 15m',
  },
]

export const dawOptions = ['FL Studio 24 (Windows)', 'Ableton Live 12', 'Logic Pro 11', 'Pro Tools 2026']
export const privacyOptions = ['Private (Room Code Required)', 'Invite only', 'Open to channel']
export const microphoneOptions = ['Shure SM7B (Focusrite Scarlett)', 'MacBook Pro Microphone', 'Studio Display Microphone']
export const outputOptions = ['Focusrite USB ASIO', 'FL Studio ASIO', 'Studio Monitors (USB)']
export const fileTypeOptions = ['All File Types', 'WAV', 'FLP', 'ZIP', 'MP3']
export const sessionStatusOptions = ['All Statuses', 'Completed', 'Live']

export const savedRooms: SavedRoom[] = [
  {
    id: 'r-1',
    room: 'Late Night 808s',
    daw: 'FL Studio 24',
    availability: 'Live',
    lastPlayed: 'Played Dec 5, 2026',
    participants: [
      { id: 'kairo', name: 'Kairo Vance', initials: 'KV', accent: 'violet', role: 'Host' },
      { id: 'elena', name: 'Elena Rostova', initials: 'ER', accent: 'teal', role: 'Guest' },
    ],
  },
  {
    id: 'r-2',
    room: 'Synthwave Arp Mix',
    daw: 'FL Studio 24',
    availability: 'Ended',
    lastPlayed: 'Played Dec 4, 2026',
    participants: [
      { id: 'kairo', name: 'Kairo Vance', initials: 'KV', accent: 'violet', role: 'Host' },
      { id: 'marcus', name: 'Marcus Chen', initials: 'MC', accent: 'plum', role: 'Guest' },
    ],
  },
  {
    id: 'r-3',
    room: 'Vocal Chop Session',
    daw: 'FL Studio 24',
    availability: 'Ended',
    lastPlayed: 'Played Dec 2, 2026',
    participants: [
      { id: 'kairo', name: 'Kairo Vance', initials: 'KV', accent: 'violet', role: 'Host' },
      { id: 'devon', name: 'Devon Brooks', initials: 'DB', accent: 'plum', role: 'Guest' },
    ],
  },
]

export const collaboratorsOnline: CollaboratorPresence[] = [
  {
    id: 'elena',
    name: 'Elena Rostova',
    initials: 'ER',
    accent: 'teal',
    daw: 'FL Studio 24',
    status: 'In session',
    room: 'Late Night 808s',
  },
  {
    id: 'kairo',
    name: 'Kairo Vance',
    initials: 'KV',
    accent: 'violet',
    daw: 'FL Studio 24',
    status: 'In session',
    room: 'Late Night 808s',
  },
  { id: 'marcus', name: 'Marcus Chen', initials: 'MC', accent: 'plum', daw: 'FL Studio 24', status: 'Online' },
  { id: 'devon', name: 'Devon Brooks', initials: 'DB', accent: 'plum', daw: 'FL Studio 24', status: 'Away' },
]

export const activityFeed: ActivityEvent[] = [
  {
    id: 'a-1',
    kind: 'file-upload',
    actor: 'Marcus Chen',
    target: 'Arp_Lead_Dry.wav',
    context: 'Synthwave Arp Mix',
    time: 'Yesterday',
  },
  {
    id: 'a-2',
    kind: 'session-ended',
    actor: 'Kairo Vance',
    target: 'Vocal Chop Session',
    context: '1h 42m saved',
    time: 'Dec 2',
  },
  {
    id: 'a-3',
    kind: 'control-granted',
    actor: 'Elena Rostova',
    target: 'mouse and keyboard',
    context: 'Late Night 808s',
    time: 'Dec 1',
  },
]

export const storageUsage: StorageUsage = { plan: 'Producer Pro', usedGb: 48.6, quotaGb: 120 }

export const weeklyCollaboration: WeeklyCollaboration[] = [
  { day: 'Mon', minutes: 45 },
  { day: 'Tue', minutes: 120 },
  { day: 'Wed', minutes: 30 },
  { day: 'Thu', minutes: 75 },
  { day: 'Fri', minutes: 168 },
  { day: 'Sat', minutes: 90 },
  { day: 'Sun', minutes: 102 },
]

export const bootSteps = [
  { id: 'audio' as const, label: 'Audio engine' },
  { id: 'devices' as const, label: 'Devices' },
  { id: 'session' as const, label: 'Session' },
]
