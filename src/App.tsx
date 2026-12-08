
import { useEffect, useState } from 'react'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AppShell } from '@/components/shell/AppShell'
import { SplashScreen } from '@/components/shell/SplashScreen'
import { useApp } from '@/state/AppProvider'

import { AuthPage } from '@/pages/AuthPage'
import { CreateRoomPage } from '@/pages/CreateRoomPage'
import { DashboardPage } from '@/pages/dashboard/DashboardPage'
import { JoinRoomPage } from '@/pages/JoinRoomPage'
import { LandingPage } from '@/pages/landing/LandingPage'
import { MessagesPage } from '@/pages/MessagesPage'
import { SessionEndedPage } from '@/pages/SessionEndedPage'
import { SessionsPage } from '@/pages/SessionsPage'
import { SettingsPage } from '@/pages/SettingsPage'
import { SharedFilesPage } from '@/pages/SharedFilesPage'
import { StudioPage } from '@/pages/studio/StudioPage'

import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from 'react-router-dom'

import type { Route as AppRoute } from '@/lib/types'

const SHELL_TITLES: Record<
  Exclude<AppRoute, 'landing' | 'auth' | 'studio' | 'ended'>,
  string
> = {
  dashboard: 'Dashboard',
  recent: 'Recent Sessions',
  create: 'Create Room',
  join: 'Join Room',
  files: 'Shared Files',
  messages: 'Messages & Invitations',
  settings: 'Settings',
}

function AppContent() {
  const navigate = useNavigate()
  const location = useLocation()

  const { setRoomName } = useApp()

  const [booted, setBooted] = useState(false)

  const currentRoute = location.pathname.replace('/', '') as AppRoute

  useEffect(() => {
    if (currentRoute === 'landing') return

    window.scrollTo({ top: 0 })
  }, [currentRoute])

  const openSession = (room: string) => {
    setRoomName(room)
    navigate('/studio')
  }

  const navigateTo = (route: AppRoute) => {
    navigate(`/${route}`)
  }

  return (
    <TooltipProvider delayDuration={250}>
      {!booted && <SplashScreen onDone={() => setBooted(true)} />}
      <Routes>
          <Route
            path="/"
            element={<LandingPage navigate={navigateTo} />}
          />

          <Route
            path="/landing"
            element={<LandingPage navigate={navigateTo} />}
          />

          <Route
            path="/auth"
            element={<AuthPage navigate={navigateTo} />}
          />

          <Route
            path="/studio"
            element={<StudioPage navigate={navigateTo} />}
          />

          <Route
            path="/ended"
            element={<SessionEndedPage navigate={navigateTo} />}
          />

          <Route
            path="/dashboard"
            element={
              <AppShell
                active="dashboard"
                title={SHELL_TITLES.dashboard}
                navigate={navigateTo}
              >
                <DashboardPage
                  navigate={navigateTo}
                  onOpenSession={openSession}
                />
              </AppShell>
            }
          />

          <Route
            path="/recent"
            element={
              <AppShell
                active="recent"
                title={SHELL_TITLES.recent}
                navigate={navigateTo}
              >
                <SessionsPage
                  navigate={navigateTo}
                  onOpenSession={openSession}
                />
              </AppShell>
            }
          />

          <Route
            path="/create"
            element={
              <AppShell
                active="create"
                title={SHELL_TITLES.create}
                navigate={navigateTo}
              >
                <CreateRoomPage navigate={navigateTo} />
              </AppShell>
            }
          />

          <Route
            path="/join"
            element={
              <AppShell
                active="join"
                title={SHELL_TITLES.join}
                navigate={navigateTo}
              >
                <JoinRoomPage navigate={navigateTo} />
              </AppShell>
            }
          />

          <Route
            path="/files"
            element={
              <AppShell
                active="files"
                title={SHELL_TITLES.files}
                navigate={navigateTo}
              >
                <SharedFilesPage navigate={navigateTo} />
              </AppShell>
            }
          />

          <Route
            path="/sessions/:sessionId/files"
            element={
              <AppShell
                active="files"
                title={SHELL_TITLES.files}
                navigate={navigateTo}
              >
                <SharedFilesPage navigate={navigateTo} />
              </AppShell>
            }
          />

          <Route
            path="/messages"
            element={
              <AppShell
                active="messages"
                title={SHELL_TITLES.messages}
                navigate={navigateTo}
              >
                <MessagesPage navigate={navigateTo} />
              </AppShell>
            }
          />

          <Route
            path="/settings"
            element={
              <AppShell
                active="settings"
                title={SHELL_TITLES.settings}
                navigate={navigateTo}
              >
                <SettingsPage />
              </AppShell>
            }
          />

          <Route
            path="*"
            element={<LandingPage navigate={navigateTo} />}
          />
        </Routes>


      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          classNames: {
            toast:
              'border border-line-strong bg-surface text-ink shadow-2xl shadow-black/50',
            description: 'text-ink-faint',
            actionButton: 'bg-violet text-white',
          },
        }}
      />
    </TooltipProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
