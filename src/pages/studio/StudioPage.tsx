import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { Icon } from '@/components/ui/Icon'
import { Initials, LiveTag } from '@/components/ui/bits'
import { participants as studioParticipants, pendingCollaborator } from '@/lib/data'
import { microphoneOptions, outputOptions, chatMessages as seedMessages } from '@/lib/data'
import { useApp } from '@/state/AppProvider'
import { useElapsed } from '@/hooks/useElapsed'
import { cn } from '@/lib/utils'
import type { ChatMessage, FileKind, Route, SharedFile } from '@/lib/types'
import { ChatPanel } from './ChatPanel'
import { ControlDock } from './ControlDock'
import { FilesPanel, type ActiveUpload } from './FilesPanel'
import { RemoteControlBanner, type ControlState } from './RemoteControlBanner'
import { StudioTopBar, type StudioView } from './StudioTopBar'

type RailTab = 'people' | 'chat' | 'files'

const kindFromName = (name: string): FileKind => {
  const ext = name.split('.').pop()?.toUpperCase()
  if (ext === 'FLP') return 'FLP'
  if (ext === 'ZIP') return 'ZIP'
  if (ext === 'MP3') return 'MP3'
  return 'WAV'
}

const nowTime = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })

export function StudioPage({ navigate }: { navigate: (route: Route) => void }) {
  const { roomName, files, addFile, user, sessionSeconds } = useApp()
  const clock = useElapsed(sessionSeconds)

  const [view, setView] = useState<StudioView>('host')
  const [messages, setMessages] = useState<ChatMessage[]>(seedMessages)
  const [micOn, setMicOn] = useState(true)
  const [audioOn, setAudioOn] = useState(true)
  const [activeShares, setActiveShares] = useState<string[]>(['kairo'])
  const [shareRequests, setShareRequests] = useState<string[]>([])
  const [pinnedShareId, setPinnedShareId] = useState<string | null>(null)
  const [participantQuery, setParticipantQuery] = useState('')
  const [microphone, setMicrophone] = useState(microphoneOptions[0])
  const [output, setOutput] = useState(outputOptions[0])
  const [control, setControl] = useState<ControlState>('pending')
  const [pendingInvite, setPendingInvite] = useState(true)
  const [expanded, setExpanded] = useState(false)
  const [railTab, setRailTab] = useState<RailTab>('people')
  const [channel, setChannel] = useState<'chat' | 'files' | 'studio'>('chat')
  const [upload, setUpload] = useState<ActiveUpload>({
    name: 'drums_stems.zip',
    progress: 72,
    label: 'Uploading · 86.4 of 120 MB',
  })

  const filesRef = useRef<HTMLDivElement>(null)
  const chatRef = useRef<HTMLDivElement>(null)
  const uploadTimer = useRef<number | null>(null)

  const sessionFiles = files.filter((file) => file.room === roomName && file.inStudio)
  const currentActorId = view === 'host' ? 'kairo' : 'elena'
  const isActorSharing = activeShares.includes(currentActorId)
  const sharingOn = activeShares.length > 0
  const sharedParticipants = studioParticipants.filter((person) => activeShares.includes(person.id))
  const primaryShare =
    sharedParticipants.find((person) => person.id === pinnedShareId) ?? sharedParticipants[0] ?? null
  const filteredParticipants = studioParticipants.filter((person) => {
    const term = participantQuery.trim().toLowerCase()
    if (!term) return true
    return person.name.toLowerCase().includes(term) || person.role.toLowerCase().includes(term)
  })

  const toggleActorShare = () => {
    if (isActorSharing) {
      setActiveShares((prev) => prev.filter((id) => id !== currentActorId))
      if (pinnedShareId === currentActorId) setPinnedShareId(null)
      toast('Screen sharing stopped')
      return
    }

    if (view === 'host') {
      setActiveShares((prev) => [...prev, currentActorId])
      toast('Screen sharing live', { description: 'FL Studio 24 · 1920×1080' })
      return
    }

    if (!shareRequests.includes(currentActorId)) {
      setShareRequests((prev) => [...prev, currentActorId])
      toast('Permission requested', { description: 'Waiting for host to allow screen sharing.' })
    } else {
      toast('Request pending', { description: 'Waiting for host approval.' })
    }
  }

  const allowShareRequest = (id: string) => {
    setShareRequests((prev) => prev.filter((item) => item !== id))
    setActiveShares((prev) => (prev.includes(id) ? prev : [...prev, id]))
    const person = studioParticipants.find((item) => item.id === id)
    toast.success('Screen share allowed', { description: `${person?.name ?? 'Participant'} is now sharing.` })
  }

  const denyShareRequest = (id: string) => {
    setShareRequests((prev) => prev.filter((item) => item !== id))
    const person = studioParticipants.find((item) => item.id === id)
    toast('Screen share declined', { description: person?.name })
  }

  const stopUpload = () => {
    if (uploadTimer.current) {
      window.clearInterval(uploadTimer.current)
      uploadTimer.current = null
    }
  }

  const runUpload = (file: { name: string; sizeMb: number }, initial: number) => {
    stopUpload()
    let progress = initial
    setUpload({
      name: file.name,
      progress,
      label: `Uploading · ${((progress / 100) * file.sizeMb).toFixed(1)} of ${file.sizeMb} MB`,
    })

    uploadTimer.current = window.setInterval(() => {
      progress = Math.min(100, progress + 3 + Math.random() * 5)
      setUpload({
        name: file.name,
        progress,
        label: `Uploading · ${((progress / 100) * file.sizeMb).toFixed(1)} of ${file.sizeMb} MB`,
      })

      if (progress >= 100) {
        stopUpload()
        window.setTimeout(() => {
          setUpload(null)
          const record: SharedFile = {
            id: `upload-${Date.now()}`,
            name: file.name,
            kind: kindFromName(file.name),
            room: roomName,
            uploadedBy: 'You',
            date: 'Dec 5, 2026',
            size: `${file.sizeMb.toFixed(1)} MB`,
            sizeBytes: file.sizeMb,
            mine: true,
            inStudio: true,
          }
          addFile(record)
          toast.success('File shared with the session', { description: file.name })
        }, 500)
      }
    }, 320)
  }

  useEffect(() => {
    if (roomName !== 'Late Night 808s') {
      setUpload(null)
      return stopUpload
    }
    runUpload({ name: 'drums_stems.zip', sizeMb: 120 }, 72)
    return stopUpload
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomName])

  useEffect(() => {
    if (!expanded) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [expanded])

  const handleUpload = (fileList: FileList) => {
    const file = fileList[0]
    if (!file) return
    const sizeMb = Math.max(1, Math.round(file.size / (1024 * 1024)))
    runUpload({ name: file.name, sizeMb }, 4)
  }

  const handleDownload = (file: SharedFile) => {
    toast('Download started', { description: `${file.name} · ${file.size}` })
  }

  const handleSend = (body: string) => {
    setMessages((current) => [
      ...current,
      {
        id: `m-${Date.now()}`,
        authorId: 'kairo',
        author: user.name,
        initials: user.initials,
        accent: 'violet',
        time: nowTime(),
        body,
        mine: true,
      },
    ])
  }

  const openFiles = () => {
    setChannel('files')
    if (expanded) {
      setRailTab('files')
      return
    }
    filesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const openChat = () => {
    setChannel('chat')
    if (expanded) {
      setRailTab('chat')
      return
    }
    chatRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const dock = (
    <ControlDock
      micOn={micOn}
      audioOn={audioOn}
      sharingOn={isActorSharing}
      remoteAllowed={control === 'allowed'}
      microphone={microphone}
      output={output}
      microphoneOptions={microphoneOptions}
      outputOptions={outputOptions}
      onToggleMic={() => {
        setMicOn((value) => !value)
        toast(micOn ? 'Microphone muted' : 'Microphone live', { description: microphone })
      }}
      onToggleAudio={() => setAudioOn((value) => !value)}
      onToggleSharing={toggleActorShare}
      onMicrophoneChange={(value) => {
        setMicrophone(value)
        toast('Microphone switched', { description: value })
      }}
      onOutputChange={(value) => {
        setOutput(value)
        toast('Output switched', { description: value })
      }}
      onToggleRemote={() => setControl((state) => (state === 'allowed' ? 'dismissed' : 'allowed'))}
      onOpenFiles={openFiles}
      onOpenChat={openChat}
    />
  )

  const sharePermissionBanner =
    view === 'host' &&
    shareRequests.length > 0 && (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-violet/40 bg-violet-soft/60 px-3.5 py-2 text-[12px]">
        <div className="flex items-center gap-2 text-ink">
          <Icon name="screenShare" size={15} className="text-accent-200" />
          <span>
            <strong className="font-semibold">
              {studioParticipants.find((p) => p.id === shareRequests[0])?.name ?? 'A guest'}
            </strong>{' '}
            wants to share their screen
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => allowShareRequest(shareRequests[0])}
            className="h-7 rounded-md bg-violet px-2.5 text-[11px] font-semibold text-white transition-colors hover:bg-violet/90"
          >
            Allow
          </button>
          <button
            type="button"
            onClick={() => denyShareRequest(shareRequests[0])}
            className="h-7 rounded-md border border-line-strong bg-surface-2 px-2.5 text-[11px] font-medium text-ink-muted transition-colors hover:text-ink"
          >
            Deny
          </button>
        </div>
      </div>
    )

  const banner = (
    <>
      {view === 'host' && (
        <RemoteControlBanner
          state={control}
          requester="Elena Rostova"
          onAllow={() => {
            setControl('allowed')
            toast.success('Control granted', { description: 'Elena Rostova can now use your mouse and keyboard.' })
          }}
          onDeny={() => {
            setControl('dismissed')
            toast('Request denied', { description: 'Elena Rostova was notified.' })
          }}
          onRevoke={() => {
            setControl('dismissed')
            toast('Control revoked', { description: 'Elena Rostova no longer has access.' })
          }}
        />
      )}
      {sharePermissionBanner}
    </>
  )

  const peopleList = (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between text-[11px] font-semibold text-ink-dim">
        <span>Connected ({studioParticipants.length})</span>
        {studioParticipants.length > 5 && (
          <span className="font-mono text-[10px] text-ink-faint">{filteredParticipants.length} shown</span>
        )}
      </div>

      {studioParticipants.length > 5 && (
        <div className="relative">
          <Icon
            name="search"
            size={13}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-dim"
          />
          <input
            value={participantQuery}
            onChange={(event) => setParticipantQuery(event.target.value)}
            placeholder="Filter participants…"
            aria-label="Filter participants"
            className="h-7 w-full rounded-md border border-line-soft bg-canvas pl-8 pr-2 text-[11px] text-ink placeholder:text-ink-dim focus:border-violet focus:outline-hidden"
          />
        </div>
      )}

      <div className="scrollbar-slim flex max-h-[340px] flex-col gap-2 overflow-y-auto pr-0.5">
        {filteredParticipants.map((person) => {
          const isSharing = activeShares.includes(person.id)
          return (
            <div
              key={person.id}
              className="flex items-center gap-2.5 rounded-lg border border-line-soft bg-shell px-2.5 py-2"
            >
              <Initials initials={person.initials} accent={person.accent} size={26} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] font-semibold leading-4 text-ink">{person.name}</p>
                <p className="mt-0.5 text-[10px] leading-3.5 text-green-soft">
                  {person.role} · {person.connected ? 'Connected' : 'Offline'}
                </p>
              </div>
              {isSharing ? (
                <span className="shrink-0 rounded bg-violet-soft px-1.5 py-0.5 text-[9px] font-semibold text-accent-200">
                  Sharing
                </span>
              ) : (
                <Icon name="micActive" size={14} className="shrink-0 text-green-soft" />
              )}
            </div>
          )
        })}
        {filteredParticipants.length === 0 && (
          <p className="py-3 text-center text-[11px] text-ink-dim">No matching participants</p>
        )}
      </div>

      {pendingInvite && (
        <p className="mt-2 flex items-center justify-between text-[11px] font-semibold tracking-[0.03em] text-ink-dim">
          Pending Invitations (1)
          <button
            type="button"
            onClick={() => toast('Invite link copied', { description: 'SYNQ-8492 · valid for this session' })}
            className="text-[11px] font-semibold text-ink-muted hover:text-ink"
          >
            Invite
          </button>
        </p>
      )}

      {pendingInvite && (
        <div className="flex items-center gap-2.5 rounded-lg border border-line-soft bg-shell px-3 py-2">
          <Initials initials={pendingCollaborator.initials} accent="amber" size={26} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold leading-4 text-ink">{pendingCollaborator.name}</p>
            <p className="mt-0.5 text-[11px] leading-4 text-amber">Invite pending</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setPendingInvite(false)
              toast('Invitation cancelled', { description: pendingCollaborator.name })
            }}
            aria-label={`Cancel invitation for ${pendingCollaborator.name}`}
            className="grid size-6 place-items-center rounded-md bg-surface-3 text-ink-muted transition-colors hover:bg-surface-4 hover:text-ink"
          >
            <Icon name="close" size={14} />
          </button>
        </div>
      )}
    </div>
  )

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-shell">
      <StudioTopBar
        room={roomName}
        daw="FL Studio 24"
        clock={clock}
        producerCount={studioParticipants.length}
        sharing={sharingOn}
        view={view}
        onViewChange={setView}
        onLeave={() => navigate('ended')}
        onBack={() => navigate('dashboard')}
      />

      <div className="scrollbar-slim flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto p-2.5 xl:overflow-hidden">
        {banner}

        <div className="grid min-h-0 flex-1 gap-2.5 xl:grid-cols-[212px_minmax(0,1fr)_350px]">
          {/* Workspace + collaborators */}
          <aside className="hidden h-full min-h-0 flex-col overflow-y-auto rounded-xl border border-line bg-canvas p-3 scrollbar-slim xl:flex">
            <p className="px-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-dim">Workspace</p>
            <p className="mt-1 truncate px-1 text-[14px] font-semibold leading-5 text-[#f2eaf8]">{roomName}</p>
            <p className="px-1 text-[11px] leading-4 text-ink-faint">Collaboration channel</p>

            <div className="my-3 h-px bg-line-soft" />

            <p className="px-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-dim">Channels</p>
            <div className="mt-2 flex flex-col gap-1">
              {(
                [
                  { key: 'chat', label: 'Session chat', prefix: '#', count: undefined },
                  { key: 'files', label: 'Shared files', prefix: '▤', count: sessionFiles.length },
                  { key: 'studio', label: 'Live studio', prefix: '◉', count: undefined },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setChannel(item.key)
                    if (item.key === 'studio') setExpanded(true)
                    if (item.key === 'files') openFiles()
                    if (item.key === 'chat') openChat()
                  }}
                  className={cn(
                    'flex h-8 items-center gap-2 rounded-md px-2 text-left text-[12px] font-medium transition-colors',
                    channel === item.key
                      ? 'bg-violet-soft text-[#e5caff]'
                      : 'text-ink-muted hover:bg-surface-2 hover:text-ink',
                  )}
                >
                  <span className="w-3.5 text-center text-[11px] opacity-80">{item.prefix}</span>
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {item.count !== undefined && (
                    <span className="rounded bg-surface-3 px-1.5 py-0.5 font-mono text-[10px] text-ink-dim">
                      {item.count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <p className="mt-5 px-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-dim">
              Collaborators ({studioParticipants.length})
            </p>

            {studioParticipants.length > 5 && (
              <div className="relative mt-2 px-1">
                <Icon
                  name="search"
                  size={12}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-dim"
                />
                <input
                  value={participantQuery}
                  onChange={(event) => setParticipantQuery(event.target.value)}
                  placeholder="Filter…"
                  aria-label="Filter collaborators"
                  className="h-7 w-full rounded-md border border-line-soft bg-surface pl-7 pr-2 text-[11px] text-ink placeholder:text-ink-dim focus:border-violet focus:outline-hidden"
                />
              </div>
            )}

            <div className="scrollbar-slim mt-2 flex max-h-[210px] flex-col gap-2 overflow-y-auto px-1 pr-1.5">
              {filteredParticipants.map((person) => {
                const isSharing = activeShares.includes(person.id)
                return (
                  <div key={person.id} className="flex items-center gap-2 rounded-md py-0.5">
                    <Initials initials={person.initials} accent={person.accent} size={26} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-semibold leading-4 text-[#ede5f5]">{person.name}</p>
                      <p className="text-[10px] leading-3.5 text-green-soft">
                        {person.role} · {person.connected ? 'Connected' : 'Offline'}
                      </p>
                    </div>
                    {isSharing && (
                      <span className="shrink-0 rounded bg-violet-soft px-1.5 py-0.5 text-[9px] font-semibold text-accent-200">
                        Sharing
                      </span>
                    )}
                  </div>
                )
              })}
              {filteredParticipants.length === 0 && (
                <p className="py-2 text-[11px] text-ink-dim">No matches</p>
              )}
            </div>
            <p className="mt-1.5 px-1 text-[10px] leading-4 text-ink-faint">
              {studioParticipants.length} online in this channel
            </p>

            {pendingInvite && (
              <div className="mt-3 flex items-center gap-1.5 rounded-lg border border-line-soft bg-surface p-1.5">
                <Initials initials={pendingCollaborator.initials} accent="amber" size={22} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-semibold leading-4 text-ink">{pendingCollaborator.name}</p>
                  <p className="text-[9px] leading-3.5 text-amber">Invite pending</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPendingInvite(false)
                    toast('Invitation cancelled', { description: pendingCollaborator.name })
                  }}
                  aria-label={`Cancel invitation for ${pendingCollaborator.name}`}
                  className="grid size-5 place-items-center rounded-md bg-surface-3 text-ink-muted transition-colors hover:bg-surface-4 hover:text-ink"
                >
                  <Icon name="close" size={12} />
                </button>
              </div>
            )}

            <div className="mt-auto border-t border-line-soft pt-3">
              <p className="text-[11px] font-semibold leading-4 text-[#e6daef]">One session.</p>
              <p className="text-[10px] leading-4 text-ink-faint">FL Studio 24 · 48 kHz synced</p>
            </div>
          </aside>

          {/* Conversation */}
          <div ref={chatRef} className="h-full min-h-0 min-w-0">
            <ChatPanel
              room={roomName}
              messages={messages}
              collaboratorsOnline={2}
              sharedFileCount={sessionFiles.length}
              onSend={handleSend}
            />
          </div>

          {/* Live studio + files */}
          <div className="flex h-full min-h-0 flex-col gap-2.5">
            <section className="shrink-0 rounded-xl border border-line bg-surface p-3.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-[14px] leading-5 text-[#f2eaf8]">Live studio</h2>
                {sharingOn ? <LiveTag /> : <span className="text-[11px] font-semibold text-ink-dim">OFFLINE</span>}
              </div>

              <button
                type="button"
                onClick={() => setExpanded(true)}
                aria-label="Expand the live studio stage"
                className="mt-2.5 flex w-full flex-col overflow-hidden rounded-lg border border-line-soft bg-stage text-center transition-colors hover:border-line-strong"
              >
                <div className="flex w-full items-center justify-between border-b border-line-soft bg-canvas/80 px-2.5 py-1.5 text-[10px] text-ink-dim">
                  <span className="truncate font-medium text-ink-muted">
                    {primaryShare ? `${primaryShare.name} (${primaryShare.role})` : 'No active screen'}
                  </span>
                  <span className="font-mono">{primaryShare?.daw ?? '1920×1080'}</span>
                </div>
                <div className="grid min-h-[82px] w-full place-items-center gap-1 px-3 py-3">
                  <span className="text-[12px] font-semibold leading-5 text-[#e8ddf2]">
                    {primaryShare ? `${primaryShare.name.split(' ')[0]}’s shared screen` : 'Screen sharing is off'}
                  </span>
                  <span className="text-[11px] leading-4 text-ink-faint">
                    {sharedParticipants.length > 1
                      ? `${sharedParticipants.length} screens live · Click to view all`
                      : primaryShare
                        ? 'Sharing live · Click to expand'
                        : 'Click Share below to present'}
                  </span>
                </div>
              </button>

              {sharedParticipants.length > 1 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {sharedParticipants.map((person) => (
                    <button
                      key={person.id}
                      type="button"
                      onClick={() => {
                        setPinnedShareId(person.id)
                        setExpanded(true)
                      }}
                      className="rounded-md border border-line-soft bg-surface-2 px-2 py-0.5 text-[10px] font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
                    >
                      {person.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-2.5 flex items-center justify-between">
                <span className="text-[11px] leading-4 text-ink-faint">
                  {sharedParticipants.length === 0
                    ? 'Screen sharing is off'
                    : sharedParticipants.length === 1
                      ? '1 screen live'
                      : `${sharedParticipants.length} screens live`}
                </span>
                <button
                  type="button"
                  onClick={() => setExpanded(true)}
                  className="text-[11px] font-semibold text-[#d6b8ff] transition-colors hover:text-accent-100"
                >
                  Expand ↗
                </button>
              </div>
            </section>

            <div ref={filesRef} className="min-h-0 flex-1">
              <FilesPanel
                files={sessionFiles}
                upload={upload}
                onUpload={handleUpload}
                onDownload={handleDownload}
                variant="rail"
              />
            </div>
          </div>
        </div>
      </div>

      <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-line-soft bg-canvas px-4 py-2">
        <div className="hidden items-center gap-2 text-[11px] text-ink-dim xl:flex">
          <span className="size-1.5 rounded-full bg-green" />
          <span>ASIO Bridge · 12ms</span>
        </div>
        <div className="mx-auto xl:mx-0">{dock}</div>
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="hidden h-7 items-center gap-1.5 rounded-md border border-line-soft bg-surface px-2.5 text-[11px] font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-ink xl:flex"
        >
          <Icon name="screenShare" size={13} />
          Expand Stage
        </button>
      </footer>

      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded live studio"
          className="fixed inset-0 z-50 flex flex-col bg-shell fade-up"
        >
          <StudioTopBar
            room={roomName}
            daw="FL Studio 24"
            clock={clock}
            producerCount={studioParticipants.length}
            sharing={sharingOn}
            view={view}
            onViewChange={setView}
            onLeave={() => navigate('ended')}
          />

          <div className="flex min-h-0 flex-1 flex-col p-2.5">
            <div className="flex min-h-0 flex-1 flex-col gap-2.5 lg:flex-row">
              <div className="flex min-w-0 flex-1 flex-col gap-2.5">
                {banner}
                <div className="flex min-h-[320px] flex-1 flex-col rounded-xl border border-line bg-surface p-2.5">
                  <div className="flex items-center justify-between gap-2 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-semibold text-[#e8ddf2]">
                        {sharedParticipants.length > 1
                          ? `Shared Screens (${sharedParticipants.length})`
                          : primaryShare
                            ? `${primaryShare.name}’s Screen`
                            : 'Live Stage'}
                      </span>
                      {sharedParticipants.length > 1 && pinnedShareId && (
                        <button
                          type="button"
                          onClick={() => setPinnedShareId(null)}
                          className="rounded-md border border-line-soft bg-surface-2 px-2 py-0.5 text-[10px] font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
                        >
                          Show Grid
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {sharingOn && <LiveTag />}
                      <button
                        type="button"
                        onClick={() => setExpanded(false)}
                        aria-label="Collapse live studio"
                        title="Collapse (Esc)"
                        className="grid size-6 place-items-center rounded-md bg-surface-3 text-ink-muted transition-colors hover:bg-surface-4 hover:text-ink"
                      >
                        <Icon name="close" size={14} />
                      </button>
                    </div>
                  </div>

                  {sharedParticipants.length === 0 ? (
                    <div className="grid flex-1 place-items-center rounded-xl border border-line-soft bg-stage px-6 py-16 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <span className="grid size-11 place-items-center rounded-xl bg-surface-2 text-ink-dim">
                          <Icon name="screenShare" size={20} />
                        </span>
                        <p className="text-[13px] font-medium text-ink">No one is sharing a screen</p>
                        <p className="max-w-[300px] text-[11px] leading-5 text-ink-dim">
                          Click Share in the bottom bar to present your DAW, or request permission if you are a guest.
                        </p>
                      </div>
                    </div>
                  ) : pinnedShareId && primaryShare ? (
                    <div className="flex min-h-0 flex-1 flex-col gap-2.5">
                      <div className="relative flex flex-1 flex-col overflow-hidden rounded-xl border border-line-soft bg-stage">
                        <div className="flex items-center justify-between border-b border-line-soft bg-canvas/80 px-3 py-2 text-[11px]">
                          <span className="font-semibold text-[#e8ddf2]">
                            {primaryShare.name} ({primaryShare.role})
                          </span>
                          <span className="text-ink-dim">{primaryShare.daw ?? 'FL Studio 24'} · 1920×1080</span>
                        </div>
                        <div className="grid flex-1 place-items-center px-6 py-12 text-center">
                          <div className="flex flex-col items-center gap-2">
                            <span className="grid size-11 place-items-center rounded-xl bg-surface-2 text-accent-200">
                              <Icon name="screenShare" size={20} />
                            </span>
                            <p className="text-[13px] font-medium text-[#e8ddf2]">
                              {primaryShare.name} is sharing {primaryShare.daw ?? 'their screen'}
                            </p>
                            <p className="max-w-[320px] text-[11px] leading-5 text-ink-dim">
                              Pinned to main stage · click Show Grid to view all {sharedParticipants.length} screens.
                            </p>
                          </div>
                        </div>
                      </div>

                      {sharedParticipants.length > 1 && (
                        <div className="scrollbar-slim flex shrink-0 gap-2 overflow-x-auto pb-0.5">
                          {sharedParticipants
                            .filter((person) => person.id !== primaryShare.id)
                            .map((person) => (
                              <button
                                key={person.id}
                                type="button"
                                onClick={() => setPinnedShareId(person.id)}
                                className="flex min-w-[180px] items-center justify-between gap-2 rounded-lg border border-line-soft bg-stage px-3 py-2 text-left transition-colors hover:border-line-strong"
                              >
                                <div className="min-w-0">
                                  <p className="truncate text-[11px] font-semibold text-[#e8ddf2]">{person.name}</p>
                                  <p className="truncate text-[10px] text-ink-dim">{person.daw ?? 'Shared screen'}</p>
                                </div>
                                <span className="size-1.5 shrink-0 rounded-full bg-green" />
                              </button>
                            ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div
                      className={cn(
                        'grid flex-1 gap-2.5',
                        sharedParticipants.length === 1 && 'grid-cols-1',
                        sharedParticipants.length === 2 && 'grid-cols-1 md:grid-cols-2',
                        sharedParticipants.length >= 3 && 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3',
                      )}
                    >
                      {sharedParticipants.map((person) => (
                        <button
                          key={person.id}
                          type="button"
                          onClick={() => sharedParticipants.length > 1 && setPinnedShareId(person.id)}
                          className="group relative flex flex-1 flex-col overflow-hidden rounded-xl border border-line-soft bg-stage text-center transition-colors hover:border-line-strong"
                        >
                          <div className="flex w-full items-center justify-between border-b border-line-soft bg-canvas/80 px-3 py-2 text-[11px]">
                            <span className="truncate font-semibold text-[#e8ddf2]">
                              {person.name} ({person.role})
                            </span>
                            <span className="text-ink-dim">
                              {sharedParticipants.length > 1 ? 'Click to pin' : person.daw ?? '1920×1080'}
                            </span>
                          </div>
                          <div className="grid flex-1 place-items-center px-4 py-10">
                            <div className="flex flex-col items-center gap-2">
                              <span className="grid size-10 place-items-center rounded-xl bg-surface-2 text-accent-200">
                                <Icon name="screenShare" size={18} />
                              </span>
                              <p className="text-[13px] font-medium text-[#e8ddf2]">
                                {person.name} is sharing
                              </p>
                              <p className="text-[11px] text-ink-dim">{person.daw ?? 'Desktop Screen'} · 1920×1080</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <aside className="flex w-full shrink-0 flex-col rounded-xl border border-line bg-surface lg:w-[340px]">
                <div className="grid grid-cols-3 gap-1 rounded-t-xl border-b border-line-soft bg-surface-2 p-1">
                  {(['people', 'chat', 'files'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setRailTab(tab)}
                      aria-pressed={railTab === tab}
                      className={cn(
                        'h-9 rounded-lg text-[12px] font-semibold capitalize transition-colors',
                        railTab === tab ? 'bg-surface-3 text-ink' : 'text-ink-muted hover:text-ink',
                      )}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="scrollbar-slim min-h-0 flex-1 overflow-y-auto p-3">
                  {railTab === 'people' && peopleList}
                  {railTab === 'chat' && (
                    <div className="h-full min-h-[360px]">
                      <ChatPanel
                        room={roomName}
                        messages={messages}
                        collaboratorsOnline={2}
                        sharedFileCount={sessionFiles.length}
                        onSend={handleSend}
                        variant="rail"
                      />
                    </div>
                  )}
                  {railTab === 'files' && (
                    <div className="h-full min-h-[360px]">
                      <FilesPanel
                        files={sessionFiles}
                        upload={upload}
                        onUpload={handleUpload}
                        onDownload={handleDownload}
                        variant="rail"
                      />
                    </div>
                  )}
                </div>
              </aside>
            </div>
          </div>

          <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-line-soft bg-canvas px-4 py-2">
            <div className="hidden items-center gap-2 text-[11px] text-ink-dim lg:flex">
              <span className="size-1.5 rounded-full bg-green" />
              <span>ASIO Bridge · 12ms</span>
            </div>
            <div className="mx-auto lg:mx-0">{dock}</div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="hidden h-7 items-center gap-1.5 rounded-md border border-line-soft bg-surface px-2.5 text-[11px] font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-ink lg:flex"
            >
              <Icon name="close" size={12} />
              Exit Stage (Esc)
            </button>
          </footer>
        </div>
      )}
    </div>
  )
}
