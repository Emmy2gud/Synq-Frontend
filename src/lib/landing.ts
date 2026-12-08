export const landingNav = [
  { label: 'Sessions', id: 'sessions' },
  { label: 'Control', id: 'control' },
  { label: 'Files', id: 'files' },
  { label: 'Download', id: 'download' },
]

export const landingDaws = ['FL Studio', 'Ableton Live', 'Logic Pro', 'Pro Tools', 'REAPER', 'Cubase']

export const landingSteps = [
  {
    title: 'Create a room',
    body: 'Name the session and pick the DAW you are running. The room opens with a screen-share slot and a shared file list.',
  },
  {
    title: 'Share the room code',
    body: 'Your partner joins with an 8-character code. No install on their side beyond the desktop app, no account setup to sit in.',
  },
  {
    title: 'Control, once approved',
    body: 'The host approves mouse and keyboard access, and can revoke it from the session banner at any time.',
  },
]

export const landingFeatureCards = [
  {
    id: 'stems',
    title: 'Stems arrive in the conversation',
    body: 'Export the take, drop it in chat, and the other producer plays it without leaving the session.',
    span: 'md:col-span-7',
  },
  {
    id: 'files',
    title: 'Files stay after the session',
    body: 'Every stem, project file and ZIP uploaded to a room is still in your library tomorrow.',
    span: 'md:col-span-5',
  },
  {
    id: 'devices',
    title: 'Route audio to the interface you use',
    body: 'Microphone and output are chosen once and follow you into every session.',
    span: 'md:col-span-5',
  },
  {
    id: 'presence',
    title: 'See who is in the room',
    body: 'Participants, roles and connection state update while you work — no separate call window.',
    span: 'md:col-span-7',
  },
]

export const landingTestimonial = {
  quote:
    'We stopped bouncing stems back and forth over email. Elena takes the vocal in her studio while I keep the mix open on mine.',
  name: 'Kairo Vance',
  role: 'Producer · Independent, Berlin',
}

export const landingRequirements = [
  'Windows 10 or 11, 64-bit',
  'ASIO driver for low-latency monitoring',
  '80 MB download',
]

export const landingBuilds = [
  { platform: 'Windows', state: 'supported' as const, note: '1.0.0 · 64-bit installer' },
  { platform: 'macOS', state: 'coming' as const, note: 'Build in progress' },
  { platform: 'Linux', state: 'planned' as const, note: 'Not planned' },
]
