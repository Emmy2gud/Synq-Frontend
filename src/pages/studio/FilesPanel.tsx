import { useRef, useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { EmptyState, FileTile } from '@/components/ui/bits'
import { cn } from '@/lib/utils'
import type { SharedFile } from '@/lib/types'

export type ActiveUpload = { name: string; progress: number; label: string } | null

type FilesPanelProps = {
  files: SharedFile[]
  upload: ActiveUpload
  onUpload: (files: FileList) => void
  onDownload: (file: SharedFile) => void
  variant?: 'card' | 'rail'
  className?: string
}

export function FilesPanel({ files, upload, onUpload, onDownload, variant = 'card', className }: FilesPanelProps) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <section
      aria-label="Shared files"
      className={cn(
        'flex flex-col gap-4 border border-line bg-surface p-5',
        variant === 'card' ? 'rounded-2xl' : 'h-full rounded-xl',
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[18px] leading-6 text-ink">Shared files</h2>
        <span className="text-[12px] font-medium text-ink-faint">{files.length} files</span>
      </div>

      <div
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          if (event.dataTransfer.files.length) onUpload(event.dataTransfer.files)
        }}
        className={cn(
          'flex flex-col items-center gap-2 rounded-[10px] border border-dashed bg-[#2a2035] p-3 transition-colors',
          dragging ? 'border-violet-200 bg-[#33264a]' : 'border-[#614675]',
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
            if (event.target.files?.length) onUpload(event.target.files)
            event.target.value = ''
          }}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex h-[38px] w-full items-center justify-center gap-1.5 rounded-lg bg-violet text-[13px] font-semibold text-white transition-colors hover:bg-violet/90"
        >
          <Icon name="plus" size={12} />
          Upload files
        </button>
        <p className="text-[11px] leading-4 text-[#c8bbd4]">or drop WAV, MP3, MIDI, ZIP · Up to 2 GB</p>
      </div>

      <div className="scrollbar-slim flex flex-col gap-3 overflow-y-auto">
        {files.map((file) => (
          <div
            key={file.id}
            className="group flex items-center gap-2.5 rounded-[10px] bg-surface-4 p-3 transition-colors hover:bg-[#312736]"
          >
            <FileTile kind={file.kind} size={40} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-semibold leading-5 text-[#ede5f5]" title={file.name}>
                {file.name}
              </p>
              <p className="text-[12px] leading-5 text-ink-faint">
                {file.uploadedBy} · {file.size}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onDownload(file)}
              aria-label={`Download ${file.name}`}
              title={`Download ${file.name}`}
              className="grid size-7 shrink-0 place-items-center rounded-md text-accent-200 transition-colors hover:bg-[#3c2b50] focus-visible:ring-2 focus-visible:ring-violet/50 focus-visible:outline-hidden"
            >
              <Icon name="download" size={18} />
            </button>
          </div>
        ))}

        {files.length === 0 && !upload && (
          <EmptyState
            icon="cloudUpload"
            title="No files shared yet"
            description="Upload stems, project files or ZIP packs to share them with everyone in the session."
          />
        )}

        {upload && (
          <div className="rounded-[10px] bg-surface-2 p-3">
            <div className="flex items-center justify-between">
              <p className="truncate text-[13px] font-medium text-[#e4d8ed]">{upload.name}</p>
              <p className="text-[12px] font-medium text-accent-200">{Math.round(upload.progress)}%</p>
            </div>
            <div
              role="progressbar"
              aria-valuenow={Math.round(upload.progress)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Uploading ${upload.name}`}
              className="mt-2 h-[5px] w-full overflow-hidden rounded-full bg-[#42364e]"
            >
              <div
                className="h-full rounded-full bg-violet-300 transition-[width] duration-300 ease-linear"
                style={{ width: `${upload.progress}%` }}
              />
            </div>
            <p className="mt-2 text-[12px] leading-5 text-ink-faint">{upload.label}</p>
          </div>
        )}
      </div>

      <p className="mt-auto text-[12px] leading-5 text-ink-faint">Files are shared with everyone in this session.</p>
    </section>
  )
}
