
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '@/components/ui/Icon'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { EmptyState, StatusPill } from '@/components/ui/bits'
import { TablePagination } from '@/components/ui/TablePagination'
import { controlClass } from '@/components/ui/fields'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { sessionStatusOptions, sessions } from '@/lib/data'
import { cn } from '@/lib/utils'
import type { Route } from '@/lib/types'

type SessionsPageProps = {
  navigate: (route: Route) => void
  onOpenSession: (room: string) => void
}

function getDurationInMinutes(duration: string): number {
  const hours = duration.match(/(\d+)\s*h/i)
  const minutes = duration.match(/(\d+)\s*m/i)

  return (
    (hours ? Number(hours[1]) * 60 : 0) +
    (minutes ? Number(minutes[1]) : 0)
  )
}

function formatDuration(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  if (hours === 0) {
    return `${minutes}m`
  }

  return `${hours}h ${minutes}m`
}

export function SessionsPage({
  onOpenSession,
}: SessionsPageProps) {
  const routerNavigate = useNavigate()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState(sessionStatusOptions[0])
  const [page, setPage] = useState(1)
  const pageSize = 5

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()

    return sessions.filter((session) => {
      const matchesTerm =
        !term ||
        session.room.toLowerCase().includes(term) ||
        session.participants.some((person) =>
          person.toLowerCase().includes(term),
        )

      const matchesStatus =
        status === 'All Statuses' || session.status === status

      return matchesTerm && matchesStatus
    })
  }, [query, status])

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize
    return filtered.slice(start, start + pageSize)
  }, [filtered, page])

  const completedSessions = sessions.filter(
    (session) => session.status === 'Completed',
  )

  const totalMinutes = sessions.reduce(
    (total, session) => total + getDurationInMinutes(session.duration),
    0,
  )

  const collaborators = Array.from(
    new Set(sessions.flatMap((session) => session.participants)),
  )

  const latestSession = sessions[0]

  return (
    <div className="min-h-full bg-[#0D1016] px-5 py-7 text-[#E7EAF2] md:px-8">

      {/* Page Heading */}
      <div>
        <h1 className="font-display text-[30px] font-semibold leading-tight tracking-tight text-[#F0F2F8] md:text-[36px]">
          Recent Sessions
        </h1>

        <p className="mt-2 text-[14px] leading-6 text-[#929DB3]">
          Every collaboration, project, and late-night breakthrough.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">

        {/* Completed Sessions */}
        <div className="rounded-2xl border border-[#293447] bg-[#151A24] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[#8291AB]">
              Completed Sessions
            </span>

            <span className="text-[12px] text-[#8492AA]">
              Your recent sessions
            </span>
          </div>

          <p className="mt-3 font-display text-[28px] font-semibold leading-none text-[#B99AFF]">
            {String(completedSessions.length).padStart(2, '0')}
          </p>
        </div>

        {/* Collaboration Time */}
        <div className="rounded-2xl border border-[#293447] bg-[#151A24] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[#8291AB]">
              Time Collaborating
            </span>

            <span className="text-[12px] text-[#8492AA]">
              Across the sessions below
            </span>
          </div>

          <p className="mt-3 font-display text-[28px] font-semibold leading-none text-[#83BFA9]">
            {formatDuration(totalMinutes)}
          </p>
        </div>

        {/* Collaborators */}
        <div className="rounded-2xl border border-[#293447] bg-[#151A24] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[#8291AB]">
              Collaborators
            </span>

            <span className="text-[12px] text-[#8492AA]">
              {collaborators.slice(0, 3).join(', ')}
              {collaborators.length > 3 ? '...' : ''}
            </span>
          </div>

          <p className="mt-3 font-display text-[28px] font-semibold leading-none text-[#91B3E0]">
            {String(collaborators.length).padStart(2, '0')}
          </p>
        </div>
      </div>

      {/* Latest Session Highlight */}
      {latestSession && (
        <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-[#403052] bg-[#1B1828] p-6 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex min-w-0 items-center gap-5">
            {/* Session Icon */}
            <div className="grid size-[90px] shrink-0 place-items-center rounded-2xl bg-[#342448]">
              <Icon
                name="waveform"
                size={46}
                className="text-[#B99AFF]"
              />
            </div>

            {/* Session Information */}
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[#A997C6]">
                Latest Session · {latestSession.date}
              </p>

              <h2 className="mt-2 truncate text-[23px] font-semibold leading-tight text-[#F0EAF9] md:text-[26px]">
                {latestSession.room}
              </h2>

              <p className="mt-2 text-[13px] leading-5 text-[#A397B8]">
                {latestSession.participants.join(', ')}
                <span className="mx-2">·</span>
                {latestSession.daw}
                <span className="mx-2">·</span>
                {latestSession.duration}
              </p>
            </div>
          </div>

          {/* Session Actions */}
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <StatusPill>{latestSession.status}</StatusPill>

            <Button
              type="button"
              onClick={() => routerNavigate(`/sessions/${latestSession.id}/files`)}
              className="h-11 gap-2 rounded-xl bg-[#7650E2] px-4 text-[13px] font-semibold text-white hover:bg-[#865FF0]"
            >
              View Files
              <Icon name="joinRoom" size={16} />
            </Button>
          </div>
        </div>
      )}

      {/* Session History Heading & Filters */}
      <div className="mt-7 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">

        <h2 className="text-[16px] font-semibold text-[#DDE2ED]">
          Session history
        </h2>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

          {/* Search */}
          <div className="relative w-full sm:w-[445px]">
            <Icon
              name="search"
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8492AA]"
            />

            <Input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
              placeholder="Search by room name or producer..."
              aria-label="Search sessions"
              className={cn(
                controlClass,
                'h-[46px] rounded-xl border-[#293447] bg-[#11151E] pl-9 text-[13px] text-[#DDE2ED] placeholder:text-[#75839C]',
              )}
            />
          </div>

          {/* Status Filter */}
          <Select
            value={status}
            onValueChange={(value) => {
              setStatus(value)
              setPage(1)
            }}
          >
            <SelectTrigger
              aria-label="Filter sessions by status"
              className={cn(
                controlClass,
                'h-[46px] w-full rounded-xl border-[#293447] bg-[#202636] text-[13px] text-[#DDE2ED] sm:w-[145px]',
              )}
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent className="border border-[#293447] bg-[#151A24] text-[#E7EAF2] shadow-2xl">
              {sessionStatusOptions.map((option) => (
                <SelectItem
                  key={option}
                  value={option}
                  className="text-[13px] focus:bg-[#202636] data-highlighted:bg-[#202636]"
                >
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Session History Table */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-[#293447] bg-[#151A24]">

        <Table>
          <TableHeader>
            <TableRow className="border-[#293447] bg-[#1A202C] hover:bg-[#1A202C]">
              {[
                'Room Name',
                'Participants',
                'DAW',
                'Date',
                'Duration',
                'Status',
                'Actions',
              ].map((column) => (
                <TableHead
                  key={column}
                  className={cn(
                    'h-[50px] whitespace-nowrap px-5 text-[12px] font-medium text-[#8492AA]',
                    column === 'Actions' && 'text-right',
                  )}
                >
                  {column}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {paginated.map((session) => (
              <TableRow
                key={session.id}
                className="group border-[#293447] transition-colors hover:bg-[#1B2230]"
              >
                {/* Room Name */}
                <TableCell className="h-[70px] whitespace-nowrap px-5">
                  <button
                    type="button"
                    onClick={() => onOpenSession(session.room)}
                    className="text-left text-[13px] font-semibold text-[#DDE2ED] transition-colors hover:text-[#B99AFF] focus-visible:underline focus-visible:outline-none"
                  >
                    {session.room}
                  </button>
                </TableCell>

                {/* Participants */}
                <TableCell className="whitespace-nowrap px-5 text-[13px] text-[#929DB3]">
                  {session.participants.join(', ')}
                </TableCell>

                {/* DAW */}
                <TableCell className="whitespace-nowrap px-5 text-[13px] text-[#929DB3]">
                  {session.daw}
                </TableCell>

                {/* Date */}
                <TableCell className="whitespace-nowrap px-5 text-[13px] text-[#929DB3]">
                  {session.date}
                </TableCell>

                {/* Duration */}
                <TableCell className="whitespace-nowrap px-5 text-[13px] text-[#BFC7D7]">
                  {session.duration}
                </TableCell>

                {/* Status */}
                <TableCell className="whitespace-nowrap px-5">
                  <StatusPill>{session.status}</StatusPill>
                </TableCell>

                {/* Actions */}
                <TableCell className="whitespace-nowrap px-5 text-right">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => routerNavigate(`/sessions/${session.id}/files`)}
                    className="h-9 rounded-lg border-[#293447] bg-[#202636] px-3 text-[13px] font-medium text-[#DDE2ED] hover:bg-[#30394B] hover:text-white"
                  >
                    View Files
                  </Button>
                </TableCell>
              </TableRow>
            ))}

            {filtered.length === 0 && (
              <TableRow className="border-0 hover:bg-transparent">
                <TableCell colSpan={7} className="p-0">
                  <EmptyState
                    icon="history"
                    title="No sessions match this filter"
                    description="Try a different room name, producer, or clear the status filter to see every session in your workspace."
                  />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {/* Table Pagination */}
        <TablePagination
          totalItems={filtered.length}
          pageSize={pageSize}
          currentPage={page}
          onPageChange={setPage}
          className="border-[#293447] text-[#8492AA]"
        />
      </div>

      {/* Bottom Information */}
      {filtered.length > 0 && (
        <p className="mt-4 flex flex-wrap items-center gap-2 text-[12px] text-[#8492AA]">
          <Badge
            variant="outline"
            className="rounded-md border-[#293447] bg-[#151A24] px-2 text-[11px] text-[#BFC7D7]"
          >
            {filtered.length}
          </Badge>

          <span>
            of {sessions.length} sessions available · files stay in your workspace after a session ends
          </span>
        </p>
      )}
    </div>
  )
}
