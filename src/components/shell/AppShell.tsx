import {
  useEffect,
  useReducer,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { toast } from 'sonner'
import { Icon, type IconComponentName } from '@/components/ui/Icon'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useApp } from '@/state/AppProvider'
import { cn } from '@/lib/utils'
import type { Route } from '@/lib/types'

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

const NAV_ITEMS: { label: string; route: Route; icon: IconComponentName }[] = [
  { label: 'Dashboard', route: 'dashboard', icon: 'dashboard' },
  { label: 'Create Room', route: 'create', icon: 'addRoom' },
  { label: 'Join Room', route: 'join', icon: 'joinRoom' },
  { label: 'Recent Sessions', route: 'recent', icon: 'history' },
  { label: 'Shared Files', route: 'files', icon: 'folder' },
  { label: 'Messages', route: 'messages', icon: 'mail' },
  { label: 'Settings', route: 'settings', icon: 'settings' },
]

const NOTIFICATION_ICONS: Record<string, IconComponentName> = {
  invite: 'mail',
  file: 'file',
  session: 'calendar',
  remote: 'mouse',
}

const SIDEBAR_OPEN = 220
const SIDEBAR_RAIL = 56

/* ------------------------------------------------------------------ */
/* Desktop helpers                                                     */
/* ------------------------------------------------------------------ */

/**
 * Drag regions. Electron reads -webkit-app-region, Tauri reads the
 * data-tauri-drag-region attribute. Everything clickable inside a drag
 * region MUST be marked noDrag or it will swallow clicks.
 */
const drag = { WebkitAppRegion: 'drag' } as CSSProperties
const noDrag = { WebkitAppRegion: 'no-drag' } as CSSProperties

/**
 * Back/forward history that survives AppShell remounting between pages.
 * Lives at module level on purpose.
 */
const historyStack: Route[] = []
let historyCursor = -1
let skipNextPush = false

function useRouteHistory(active: Route, navigate: (route: Route) => void) {
  const [, rerender] = useReducer((n: number) => n + 1, 0)

  useEffect(() => {
    if (skipNextPush) {
      skipNextPush = false
    } else if (historyStack[historyCursor] !== active) {
      historyStack.splice(historyCursor + 1)
      historyStack.push(active)
      historyCursor = historyStack.length - 1
    }
    rerender()
  }, [active])

  const go = (delta: number) => {
    const target = historyCursor + delta
    if (target < 0 || target >= historyStack.length) return
    historyCursor = target
    skipNextPush = true
    navigate(historyStack[target])
  }

  return {
    canBack: historyCursor > 0,
    canForward: historyCursor < historyStack.length - 1,
    back: () => go(-1),
    forward: () => go(1),
  }
}

function readCollapsed() {
  try {
    return localStorage.getItem('synq.sidebar') === 'rail'
  } catch {
    return false
  }
}

/* Small inline icons so this file doesn't depend on extra Icon names */
function Glyph({ d, size = 16 }: { d: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={d} />
    </svg>
  )
}
const G = {
  back: 'M15 18l-6-6 6-6',
  forward: 'M9 18l6-6-6-6',
  search: 'M11 4a7 7 0 105 12l4 4M11 4a7 7 0 010 14',
  panel: 'M4 5h16v14H4zM9 5v14',
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

type AppShellProps = {
  active: Route
  title: string
  navigate: (route: Route) => void
  children: ReactNode
  headerAction?: ReactNode
  /** Hook up your command palette here. Falls back to a toast. */
  onSearch?: () => void
}

export function AppShell({
  active,
  title,
  navigate,
  children,
  headerAction,
  onSearch,
}: AppShellProps) {
  const { user, roomName, invitations, notifications, unreadCount, markAllRead } =
    useApp()

  const [collapsed, setCollapsed] = useState(readCollapsed)
  const { canBack, canForward, back, forward } = useRouteHistory(active, navigate)

  const openSearch = () =>
    onSearch ? onSearch() : toast('Search', { description: 'Command palette coming soon.' })

  const toggleSidebar = () =>
    setCollapsed((v) => {
      try {
        localStorage.setItem('synq.sidebar', v ? 'open' : 'rail')
      } catch {
        /* storage unavailable, ignore */
      }
      return !v
    })

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    else document.documentElement.requestFullscreen().catch(() => {})
  }

  /* Keyboard shortcuts + no browser context menu, like a native app */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey
      if (mod && e.key.toLowerCase() === 'b') {
        e.preventDefault()
        toggleSidebar()
      } else if (mod && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        openSearch()
      } else if (e.altKey && e.key === 'ArrowLeft') {
        back()
      } else if (e.altKey && e.key === 'ArrowRight') {
        forward()
      }
    }
    const onContext = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('input, textarea, [contenteditable="true"]')) return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('contextmenu', onContext)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('contextmenu', onContext)
    }
  })

  const accountItems = (
    <>
      <DropdownMenuItem onSelect={() => navigate('settings')}>
        <Icon name="settings" size={15} />
        Account & Settings
      </DropdownMenuItem>
      <DropdownMenuItem onSelect={() => navigate('messages')}>
        <Icon name="mail" size={15} />
        Messages & Invitations
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        variant="destructive"
        onSelect={() =>
          toast('Signed out', { description: 'Synq Studio Desktop session closed.' })
        }
      >
        <Icon name="joinRoom" size={15} />
        Sign out
      </DropdownMenuItem>
    </>
  )

  const titleBtn =
    'grid size-7 place-items-center rounded-md text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-200 disabled:pointer-events-none disabled:opacity-30'

  return (
    <div className="flex h-screen cursor-default select-none flex-col overflow-hidden overscroll-none bg-canvas text-ink [&_input]:select-text [&_textarea]:select-text">
      {/* ============================================================ */}
      {/* TITLEBAR: full width, draggable, owns window chrome           */}
      {/* ============================================================ */}
      <header
        data-tauri-drag-region
        style={drag}
        onDoubleClick={toggleFullscreen}
        className="relative flex h-10 shrink-0 items-center bg-canvas pl-3"
      >
        {/* Left: brand + history + sidebar toggle */}
        <div className="flex items-center gap-1" style={noDrag} onDoubleClick={(e) => e.stopPropagation()}>
          <span className="mr-2 grid size-6 place-items-center rounded-md bg-accent-deep text-accent-100">
            <Icon name="brand" size={14} />
          </span>
          <button
            type="button"
            aria-label="Toggle sidebar (Ctrl+B)"
            title="Toggle sidebar (Ctrl+B)"
            onClick={toggleSidebar}
            className={titleBtn}
          >
            <Glyph d={G.panel} size={15} />
          </button>
          <button
            type="button"
            aria-label="Back (Alt+Left)"
            title="Back"
            disabled={!canBack}
            onClick={back}
            className={cn(titleBtn, 'rounded-full bg-surface-2/60')}
          >
            <Glyph d={G.back} />
          </button>
          <button
            type="button"
            aria-label="Forward (Alt+Right)"
            title="Forward"
            disabled={!canForward}
            onClick={forward}
            className={cn(titleBtn, 'rounded-full bg-surface-2/60')}
          >
            <Glyph d={G.forward} />
          </button>
        </div>

        {/* Center: search pill, absolutely centered like Spotify/Slack */}
        <div className="pointer-events-none absolute inset-x-0 flex justify-center">
          <button
            type="button"
            onClick={openSearch}
            style={noDrag}
            onDoubleClick={(e) => e.stopPropagation()}
            className="pointer-events-auto flex h-7 w-[min(420px,36vw)] items-center gap-2 rounded-md border border-line-soft bg-surface px-2.5 text-left text-[12px] text-ink-dim transition-colors hover:border-line-strong hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-200"
          >
            <Glyph d={G.search} size={13} />
            <span className="truncate">Search rooms, files and people</span>
            <kbd className="ml-auto hidden rounded border border-line-strong px-1 text-[10px] text-ink-faint sm:inline">
              Ctrl K
            </kbd>
          </button>
        </div>

        {/* Right: status, actions, window controls */}
        <div className="ml-auto flex h-full items-center">
          <div className="flex items-center gap-1.5 pr-1" style={noDrag} onDoubleClick={(e) => e.stopPropagation()}>
            <div className="mr-2 hidden items-center gap-1.5 text-[11px] text-ink-dim lg:flex">
              <span className="size-1.5 rounded-full bg-green" />
              {user.machine}
            </div>

            {headerAction}

            <DropdownMenu>
              <DropdownMenuTrigger aria-label="Notifications" className={cn(titleBtn, 'relative')}>
                <Icon name="bell" size={15} />
                {unreadCount > 0 && (
                  <span className="absolute right-1 top-1 size-1.5 rounded-full bg-violet" />
                )}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72 border-line-strong bg-surface text-ink">
                <div className="flex items-center justify-between px-2 py-2">
                  <span className="text-[12px] font-semibold">Notifications</span>
                  <button
                    type="button"
                    onClick={markAllRead}
                    className="text-[11px] text-accent-200 hover:text-accent-100"
                  >
                    Mark all read
                  </button>
                </div>
                <DropdownMenuSeparator />
                {notifications.map((item) => (
                  <DropdownMenuItem
                    key={item.id}
                    onSelect={() => navigate('messages')}
                    className="flex items-start gap-2 py-2"
                  >
                    <Icon name={NOTIFICATION_ICONS[item.kind]} size={15} />
                    <div className="min-w-0">
                      <p className="truncate text-[12px]">{item.title}</p>
                      <p className="truncate text-[10px] text-ink-dim">
                        {item.context} · {item.time}
                      </p>
                    </div>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Account menu"
                className="grid size-7 place-items-center rounded-full transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-200"
              >
                <Avatar className="size-6">
                  <AvatarImage src={user.avatar} alt="" />
                  <AvatarFallback className="bg-[#34464a] text-[10px] text-[#c4f3de]">KV</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 border-line-strong bg-surface text-ink">
                {accountItems}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Window controls: Windows-style 46px buttons, flush to the edge.
              Swap these for your Electron/Tauri window API calls. */}
          <div className="ml-2 flex h-full items-stretch" style={noDrag} onDoubleClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              aria-label="Minimize window"
              onClick={() => toast('Minimized to system tray')}
              className="grid w-[46px] place-items-center text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink"
            >
              <span className="h-px w-2.5 bg-current" />
            </button>
            <button
              type="button"
              aria-label="Maximize window"
              onClick={toggleFullscreen}
              className="grid w-[46px] place-items-center text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink"
            >
              <span className="size-2.5 border border-current" />
            </button>
            <button
              type="button"
              aria-label="Return to landing"
              onClick={() => navigate('landing')}
              className="grid w-[46px] place-items-center text-ink-muted transition-colors hover:bg-danger hover:text-white"
            >
              <Icon name="close" size={13} />
            </button>
          </div>
        </div>
      </header>

      {/* ============================================================ */}
      {/* BODY: sidebar sits on the canvas, content is an inset panel   */}
      {/* ============================================================ */}
      <div className="flex min-h-0 flex-1">
        <aside
          style={{ width: collapsed ? SIDEBAR_RAIL : SIDEBAR_OPEN }}
          className="flex h-full shrink-0 flex-col bg-canvas px-2 pb-2 transition-[width] duration-150 ease-out motion-reduce:transition-none"
        >
          <nav aria-label="Primary" className="flex flex-col gap-0.5 overflow-y-auto">
            {NAV_ITEMS.map((item) => {
              const isActive = item.route === active
              const badge = item.route === 'messages' ? invitations.length : 0

              return (
                <button
                  key={item.route}
                  type="button"
                  title={collapsed ? item.label : undefined}
                  onClick={() => navigate(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'group relative flex h-9 items-center rounded-md text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-200',
                    collapsed ? 'justify-center' : 'gap-3 px-3',
                    isActive
                      ? 'bg-surface-3 text-ink'
                      : 'text-ink-muted hover:bg-surface-2 hover:text-ink'
                  )}
                >
                  {isActive && (
                    <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r bg-violet" />
                  )}
                  <Icon
                    name={item.icon}
                    size={18}
                    className={cn(
                      'shrink-0',
                      isActive ? 'text-accent-200' : 'text-ink-faint group-hover:text-ink-muted'
                    )}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                  {badge > 0 &&
                    (collapsed ? (
                      <span className="absolute right-2 top-1.5 size-2 rounded-full bg-violet" />
                    ) : (
                      <span className="ml-auto rounded-full bg-violet/20 px-1.5 text-[10px] font-semibold text-accent-200">
                        {badge}
                      </span>
                    ))}
                </button>
              )
            })}
          </nav>

          {/* Active studio: pinned card, like Spotify's "now playing" */}
          <div className="mt-auto flex flex-col gap-1 pt-3">
            <button
              type="button"
              title={collapsed ? `Open ${roomName}` : undefined}
              onClick={() => navigate('studio')}
              className={cn(
                'flex items-center rounded-lg border border-line-soft bg-surface text-ink transition-colors hover:border-line-strong hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-200',
                collapsed ? 'h-10 justify-center' : 'gap-2.5 px-3 py-2.5'
              )}
            >
              <span className="live-dot size-2 shrink-0 rounded-full bg-green" />
              {!collapsed && (
                <span className="min-w-0 text-left">
                  <span className="block truncate text-[12px] font-medium">{roomName}</span>
                  <span className="block text-[10px] text-ink-dim">Live now · Open studio</span>
                </span>
              )}
            </button>

            <button
              type="button"
              title={collapsed ? 'Help & Support' : undefined}
              onClick={() =>
                toast('Help & Support', { description: 'Support chat opens in the desktop app.' })
              }
              className={cn(
                'flex h-9 items-center rounded-md text-[13px] text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-200',
                collapsed ? 'justify-center' : 'gap-3 px-3'
              )}
            >
              <Icon name="help" size={18} />
              {!collapsed && 'Help & Support'}
            </button>

            <DropdownMenu>
              <DropdownMenuTrigger
                title={collapsed ? user.name : undefined}
                className={cn(
                  'flex items-center rounded-md text-left transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-200',
                  collapsed ? 'h-10 justify-center' : 'gap-2.5 p-2'
                )}
              >
                <Avatar className="size-7 shrink-0">
                  <AvatarImage src={user.avatar} alt="" />
                  <AvatarFallback className="bg-[#34464a] text-[10px] text-[#c4f3de]">KV</AvatarFallback>
                </Avatar>
                {!collapsed && (
                  <>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-medium">{user.name}</p>
                      <p className="truncate text-[10px] text-ink-dim">
                        {user.plan} · {user.presence}
                      </p>
                    </div>
                    <Icon name="chevronDown" size={14} className="shrink-0 text-ink-faint" />
                  </>
                )}
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                side="top"
                className="w-56 border-line-strong bg-surface text-ink"
              >
                {accountItems}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </aside>

        {/* Content panel: rounded and inset so the window chrome frames it */}
        <main
          aria-label={title}
          className="scrollbar-slim mb-2 mr-2 min-h-0 min-w-0 p-2 w-full overflow-y-auto rounded-lg border border-line-soft bg-shell"
        >
          {children}
        </main>
      </div>

      {/* ============================================================ */}
      {/* STATUS BAR                                                    */}
      {/* ============================================================ */}
      <footer className="flex h-6 shrink-0 items-center justify-between bg-canvas px-3 text-[11px] text-ink-dim">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-green" />
            Bridge connected · FL Studio 24
          </span>
          <span className="hidden font-mono text-[10px] sm:inline">48 kHz · 256 smp</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden truncate sm:inline">Active room: {roomName}</span>
          <span className="font-mono text-[10px] text-ink-faint">v1.0.4</span>
        </div>
      </footer>
    </div>
  )
}