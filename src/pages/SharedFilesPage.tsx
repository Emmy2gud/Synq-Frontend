import { useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/ui/bits'
import { TablePagination } from '@/components/ui/TablePagination'
import { controlClass } from '@/components/ui/fields'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { fileTypeOptions, sessions } from '@/lib/data'
import { useApp } from '@/state/AppProvider'
import { cn } from '@/lib/utils'
import type { FileKind, Route, SharedFile } from '@/lib/types'

const kindFromName = (name: string): FileKind => {
  const ext = name.split('.').pop()?.toUpperCase()
  if (ext === 'FLP') return 'FLP'
  if (ext === 'ZIP') return 'ZIP'
  if (ext === 'MP3') return 'MP3'
  return 'WAV'
}

export function SharedFilesPage({ navigate }: { navigate: (route: Route) => void }) {
  const { sessionId } = useParams<{ sessionId?: string }>()
  const routerNavigate = useNavigate()
  const { files, addFile } = useApp()
  const [query, setQuery] = useState('')
  const [type, setType] = useState(fileTypeOptions[0])
  const [page, setPage] = useState(1)
  const pageSize = 5
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const activeSession = useMemo(
    () => (sessionId ? sessions.find((item) => item.id === sessionId) : undefined),
    [sessionId],
  )

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return files
      .filter((file) => (activeSession ? file.room === activeSession.room : file.library !== false))
      .filter((file) => {
        const matchesTerm =
          !term || file.name.toLowerCase().includes(term) || file.room.toLowerCase().includes(term)
        const matchesType = type === 'All File Types' || file.kind === type
        return matchesTerm && matchesType
      })
  }, [files, query, type, activeSession])

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize
    return filtered.slice(start, start + pageSize)
  }, [filtered, page])

  const handleFiles = (list: FileList) => {
    Array.from(list).forEach((file) => {
      const sizeMb = Math.max(0.1, file.size / (1024 * 1024))
      const record: SharedFile = {
        id: `upload-${file.name}-${Date.now()}`,
        name: file.name,
        kind: kindFromName(file.name),
        room: activeSession?.room ?? 'Late Night 808s',
        uploadedBy: 'Kairo Vance',
        date: 'Dec 5, 2026',
        size: `${sizeMb.toFixed(1)} MB`,
        sizeBytes: sizeMb,
        mine: true,
      }
      addFile(record)
    })
    toast.success(list.length > 1 ? `${list.length} files uploaded` : 'File uploaded', {
      description: 'Synced to everyone in the room.',
    })
  }

  return (
    <div className="px-5 py-7 md:px-8">
      {activeSession && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('recent')}
              className="flex h-8 items-center gap-1.5 rounded-lg border border-line-soft bg-surface-2 px-2.5 text-[12px] font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              ← Sessions
            </button>
            <div className="min-w-0">
              <p className="truncate text-[14px] font-semibold text-ink">{activeSession.room}</p>
              <p className="truncate text-[11px] text-ink-dim">
                {activeSession.daw} · {activeSession.date} · {activeSession.participants.join(', ')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => routerNavigate('/files')}
            className="text-[12px] font-medium text-violet-200 transition-colors hover:text-accent-100"
          >
            View all workspace files
          </button>
        </div>
      )}
      <div
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          if (event.dataTransfer.files.length) handleFiles(event.dataTransfer.files)
        }}
        className={cn(
          'flex flex-wrap items-center gap-4 rounded-xl border border-dashed bg-surface px-5 py-4 transition-colors',
          dragging ? 'border-violet-200 bg-surface-2' : 'border-line-strong',
        )}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".wav,.mp3,.mid,.midi,.zip,.flp"
          className="hidden"
          aria-hidden="true"
          tabIndex={-1}
          onChange={(event) => {
            if (event.target.files?.length) handleFiles(event.target.files)
            event.target.value = ''
          }}
        />
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-surface-2 text-ink-muted">
          <Icon name="cloudUpload" size={22} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-semibold leading-5 text-ink">
            Drop .flp projects, .wav stems, or .zip packs here
          </p>
          <p className="mt-0.5 truncate text-[12px] leading-5 text-ink-faint">
            Files are synced across your room participants.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="h-9 gap-2 rounded-lg bg-violet px-4 text-[13px] font-semibold text-white hover:bg-violet/90"
        >
          <Icon name="fileUp" size={16} />
          Upload File
        </Button>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full max-w-[445px]">
          <Icon
            name="search"
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-dim"
          />
          <Input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
            placeholder="Search files or rooms..."
            aria-label="Search files or rooms"
            className={cn(controlClass, 'pl-9')}
          />
        </div>

        <Select
          value={type}
          onValueChange={(value) => {
            setType(value)
            setPage(1)
          }}
        >
          <SelectTrigger aria-label="Filter by file type" className={cn(controlClass, 'w-[160px] justify-between')}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="border border-line-strong bg-surface text-ink shadow-2xl shadow-black/60">
            {fileTypeOptions.map((option) => (
              <SelectItem key={option} value={option} className="text-[13px] focus:bg-surface-2 data-highlighted:bg-surface-2">
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
        <Table>
          <TableHeader>
            <TableRow className="border-line-soft hover:bg-transparent">
              {['File Name', 'Associated Room', 'Uploaded By', 'Date', 'Size', 'Download'].map((column) => (
                <TableHead
                  key={column}
                  className={cn(
                    'h-[34px] px-4 text-[12px] font-medium text-ink-dim',
                    column === 'Download' && 'pr-4 text-right',
                  )}
                >
                  {column}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginated.map((file) => (
              <TableRow key={file.id} className="border-line-soft transition-colors hover:bg-surface-2/60">
                <TableCell className="h-14 px-4">
                  <span className="block truncate text-[14px] font-medium leading-5 text-ink" title={file.name}>
                    {file.name}
                  </span>
                </TableCell>
                <TableCell className="px-4 text-[13px] text-ink-faint">{file.room}</TableCell>
                <TableCell className="px-4 text-[13px] text-ink-faint">{file.uploadedBy}</TableCell>
                <TableCell className="px-4 text-[13px] text-ink-faint">{file.date}</TableCell>
                <TableCell className="px-4 text-[13px] text-ink-faint">{file.size}</TableCell>
                <TableCell className="px-4 text-right">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => toast('Download started', { description: `${file.name} · ${file.size}` })}
                    className="h-8 gap-1.5 rounded-lg border-line-strong bg-transparent px-3 text-[13px] font-medium text-ink hover:bg-surface-3"
                  >
                    <Icon name="download" size={16} />
                    Download
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow className="border-0 hover:bg-transparent">
                <TableCell colSpan={6} className="p-0">
                  <EmptyState
                    icon="folder"
                    title="No files match this search"
                    description="Try another file name or room, or upload a WAV, MP3, MIDI or ZIP to share it with your room."
                  />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <TablePagination
          totalItems={filtered.length}
          pageSize={pageSize}
          currentPage={page}
          onPageChange={setPage}
        />
      </div>

      {filtered.length > 0 && (
        <p className="mt-3 text-[12px] text-ink-dim">
          {filtered.length} {filtered.length === 1 ? 'file' : 'files'} ·{' '}
          <button
            type="button"
            onClick={() => navigate('recent')}
            className="font-medium text-violet-200 hover:text-accent-100"
          >
            view session history
          </button>
        </p>
      )}
    </div>
  )
}
