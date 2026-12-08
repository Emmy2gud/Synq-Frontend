import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { Icon } from '@/components/ui/Icon'
import { FileTile, Initials } from '@/components/ui/bits'
import { cn } from '@/lib/utils'
import type { ChatMessage } from '@/lib/types'

type ChatPanelProps = {
  room: string
  messages: ChatMessage[]
  collaboratorsOnline: number
  sharedFileCount?: number
  onSend: (body: string) => void
  variant?: 'primary' | 'rail'
}

export function ChatPanel({
  room,
  messages,
  collaboratorsOnline,
  sharedFileCount = 0,
  onSend,
  variant = 'primary',
}: ChatPanelProps) {
  const [draft, setDraft] = useState('')
  const [findOpen, setFindOpen] = useState(false)
  const [find, setFind] = useState('')
  const [playing, setPlaying] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const attachRef = useRef<HTMLInputElement>(null)
  const isRail = variant === 'rail'

  useEffect(() => {
    const node = listRef.current
    if (node) node.scrollTop = node.scrollHeight
  }, [messages.length])

  const visible = find.trim()
    ? messages.filter((message) => message.body.toLowerCase().includes(find.trim().toLowerCase()))
    : messages

  const send = () => {
    const body = draft.trim()
    if (!body) return
    onSend(body)
    setDraft('')
  }

  return (
    <section
      aria-label="Session chat"
      className={cn(
        'flex h-full min-h-0 flex-col border border-line bg-surface',
        isRail ? 'rounded-xl' : 'rounded-xl',
      )}
    >
      {!isRail && (
        <>
          <div className={cn('flex items-center gap-3', isRail ? 'p-3' : 'px-4 py-3 sm:px-5 sm:py-4')}>
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#362448] text-[14px] font-semibold text-[#d8baff] sm:size-11">
              #
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="truncate font-display text-[18px] leading-6 text-ink-strong sm:text-[22px]">{room}</h2>
              <p className="mt-0.5 truncate text-[12px] leading-5 text-ink-faint sm:mt-1 sm:text-[13px]">
                Session chat · {collaboratorsOnline} collaborators online
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setFindOpen((open) => !open)
                setFind('')
              }}
              className="h-8 shrink-0 rounded-lg bg-[#2a2332] px-3 text-[12px] font-semibold text-[#ded4e9] transition-colors hover:bg-surface-3 sm:h-[38px] sm:px-4 sm:text-[13px]"
            >
              Find
            </button>
          </div>
          {findOpen && (
            <div className="px-5 pb-3">
              <div className="relative">
                <Icon
                  name="search"
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-dim"
                />
                <input
                  autoFocus
                  value={find}
                  onChange={(event) => setFind(event.target.value)}
                  placeholder="Search this conversation"
                  aria-label="Search this conversation"
                  className="h-9 w-full rounded-lg border border-line-strong bg-canvas pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-dim focus-visible:border-violet focus-visible:outline-hidden"
                />
              </div>
            </div>
          )}
          <div className="h-px bg-line" />
        </>
      )}

      <div
        ref={listRef}
        className={cn(
          'scrollbar-slim flex-1 overflow-y-auto px-3 py-3 sm:px-5 sm:py-4',
          isRail ? 'max-h-none' : 'min-h-[220px]',
        )}
      >
        {!isRail && (
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px flex-1 bg-line" />
            <span className="text-[12px] font-medium text-ink-dim">Today</span>
            <span className="h-px flex-1 bg-line" />
          </div>
        )}

        <ul className="flex flex-col gap-5">
          {visible.map((message) => (
            <li key={message.id} className="flex items-start gap-3">
              <Initials initials={message.initials} accent={message.accent} size={isRail ? 30 : 36} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2.5">
                  <p className="truncate text-[13px] font-semibold text-ink">{message.author}</p>
                  {message.mine && <span className="text-[11px] font-medium text-[#cbb5e5]">You</span>}
                  <span className="text-[11px] font-medium text-ink-dim">{message.time}</span>
                </div>

                <div
                  className={cn(
                    'mt-1.5 inline-block max-w-[92%] rounded-xl px-3.5 py-3 text-[15px] leading-6 text-[#eee7f4]',
                    message.mine ? 'bg-violet-soft2' : 'bg-[#2a2332]',
                  )}
                >
                  {message.body}
                </div>

                {message.attachment && (
                  <div className="mt-2 w-full max-w-[520px] rounded-[10px] border border-[#59416e] bg-[#241d2e] p-3">
                    <div className="flex items-start gap-2.5">
                      <FileTile kind={message.attachment.kind} size={40} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-semibold leading-5 text-[#eee7f4]">
                          {message.attachment.name}
                        </p>
                        <p className="truncate text-[12px] leading-5 text-ink-faint">
                          Audio file · {message.attachment.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Download ${message.attachment.name}`}
                        onClick={() => toast('Download started', { description: message.attachment?.name })}
                        className="grid size-7 place-items-center rounded-md text-accent-200 transition-colors hover:bg-[#3c2b50]"
                      >
                        <Icon name="download" size={18} />
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setPlaying((value) => !value)}
                        className="flex h-[30px] items-center gap-2 rounded-lg bg-[#3c2b50] px-3 text-[13px] font-semibold text-[#e5caff] transition-colors hover:bg-[#4a3563]"
                      >
                        {playing ? (
                          <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                            {[0, 1, 2].map((bar) => (
                              <span
                                key={bar}
                                style={{ animationDelay: `${bar * 0.14}s` }}
                                className="w-[2px] origin-bottom rounded-full bg-[#e5caff] [animation:synq-meter_0.9s_ease-in-out_infinite] h-3"
                              />
                            ))}
                          </span>
                        ) : (
                          <Icon name="play" size={11} />
                        )}
                        {playing ? 'Playing' : 'Play audio'}
                      </button>
                      <span className="text-[12px] leading-5 text-ink-faint">{message.sharedNote}</span>
                    </div>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>

        {!isRail && visible.length > 0 && (
          <p className="mt-3 flex items-center gap-2 text-[13px] leading-5 text-ink-faint">
            <span aria-hidden="true" className="text-[#a88cbf]">
              ↳
            </span>
            {sharedFileCount} {sharedFileCount === 1 ? 'file' : 'files'} shared in this channel
          </p>
        )}

        {visible.length === 0 && (
          <p className="py-6 text-center text-[12px] text-ink-dim">No messages match “{find}”.</p>
        )}
      </div>

      <div className={cn('shrink-0', isRail ? 'p-2.5' : 'px-3 pb-3 sm:px-5 sm:pb-5')}>
        <div className={cn('rounded-xl border border-[#655073] bg-surface-5', isRail ? 'p-2.5' : 'p-2.5 sm:p-3.5')}>
          <label htmlFor="composer" className="sr-only">
            Message {room}
          </label>
          <textarea
            id="composer"
            rows={1}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault()
                send()
              }
            }}
            placeholder={`Message ${room}…`}
            className="max-h-24 min-h-6 w-full resize-none bg-transparent text-[14px] leading-6 text-ink placeholder:text-ink-dim focus:outline-hidden sm:text-[15px]"
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <input
              ref={attachRef}
              type="file"
              multiple
              className="hidden"
              aria-hidden="true"
              tabIndex={-1}
              onChange={(event) => {
                const file = event.target.files?.[0]
                if (file) toast('File attached', { description: file.name })
                event.target.value = ''
              }}
            />
            <button
              type="button"
              onClick={() => attachRef.current?.click()}
              className="flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#393040] px-2.5 text-[12px] font-semibold text-[#e6daef] transition-colors hover:bg-[#463a4f] sm:px-3 sm:text-[13px]"
            >
              <Icon name="plus" size={12} />
              <span>Attach{!isRail && <span className="hidden sm:inline"> file</span>}</span>
            </button>
            <button
              type="button"
              onClick={send}
              disabled={!draft.trim()}
              aria-label="Send message"
              className="ml-auto flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-violet px-3 text-[12px] font-semibold text-white transition-colors hover:bg-violet/90 disabled:cursor-not-allowed disabled:opacity-45 sm:px-3.5 sm:text-[13px]"
            >
              <span>Send{!isRail && <span className="hidden sm:inline"> message</span>}</span>
              <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
        {!isRail && (
          <p className="mt-2 hidden text-[12px] leading-5 text-ink-dim sm:block">
            Enter to send · Shift + Enter for a new line
          </p>
        )}
      </div>
    </section>
  )
}
