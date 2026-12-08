import { Icon, type IconComponentName } from '@/components/ui/Icon'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

type DockButtonProps = {
  icon: IconComponentName
  label: string
  active?: boolean
  danger?: boolean
  tooltip: string
  onClick?: () => void
}

function DockButton({ icon, label, active, danger, tooltip, onClick }: DockButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={onClick}
          aria-pressed={active}
          className={cn(
            'flex h-7 items-center gap-1 rounded-lg px-2 text-[12px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-violet/50 focus-visible:outline-hidden',
            active
              ? 'bg-violet text-accent-100 hover:bg-violet/90'
              : danger
                ? 'bg-[#3a2430] text-danger-text hover:bg-[#472b39]'
                : 'bg-surface-3 text-ink hover:bg-[#363139]',
          )}
        >
          <Icon name={icon} size={18} />
          {label}
        </button>
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={8} className="border border-line-strong bg-surface-3 text-[11px] text-ink">
        {tooltip}
      </TooltipContent>
    </Tooltip>
  )
}

type ControlDockProps = {
  micOn: boolean
  audioOn: boolean
  sharingOn: boolean
  remoteAllowed: boolean
  microphone: string
  output: string
  microphoneOptions: string[]
  outputOptions: string[]
  onToggleMic: () => void
  onToggleAudio: () => void
  onToggleSharing: () => void
  onMicrophoneChange: (value: string) => void
  onOutputChange: (value: string) => void
  onToggleRemote: () => void
  onOpenFiles: () => void
  onOpenChat: () => void
  transparency?: boolean
}

export function ControlDock({
  micOn,
  audioOn,
  sharingOn,
  remoteAllowed,
  microphone,
  output,
  microphoneOptions,
  outputOptions,
  onToggleMic,
  onToggleAudio,
  onToggleSharing,
  onMicrophoneChange,
  onOutputChange,
  onToggleRemote,
  onOpenFiles,
  onOpenChat,
  transparency = false,
}: ControlDockProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-center gap-2 rounded-xl border border-line-strong bg-surface-2 p-[9px]',
        transparency ? 'shadow-2xl shadow-black/50' : 'shadow-lg shadow-black/30',
      )}
      role="toolbar"
      aria-label="Studio controls"
    >
      <DockButton
        icon="mic"
        label={micOn ? 'Mic On' : 'Mic Off'}
        danger={!micOn}
        tooltip={micOn ? 'Mute microphone' : 'Unmute microphone'}
        onClick={onToggleMic}
      />
      <DockButton
        icon="speaker"
        label={audioOn ? 'Audio On' : 'Audio Off'}
        danger={!audioOn}
        tooltip={audioOn ? 'Turn off session audio' : 'Turn on session audio'}
        onClick={onToggleAudio}
      />
      <DockButton
        icon="share"
        label={sharingOn ? 'Sharing' : 'Share'}
        active={sharingOn}
        tooltip={sharingOn ? 'Stop sharing your screen' : 'Share your screen'}
        onClick={onToggleSharing}
      />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="flex h-7 items-center gap-1 rounded-lg bg-surface-3 px-2 text-[12px] font-medium text-ink transition-colors hover:bg-[#363139] focus-visible:ring-2 focus-visible:ring-violet/50 focus-visible:outline-hidden"
          >
            <Icon name="devices" size={18} />
            Devices
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="center"
          sideOffset={10}
          className="w-72 border border-line-strong bg-surface p-1 text-ink shadow-2xl shadow-black/60"
        >
          <DropdownMenuLabel className="px-2 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-ink-dim uppercase">
            Microphone
          </DropdownMenuLabel>
          <DropdownMenuRadioGroup value={microphone} onValueChange={onMicrophoneChange}>
            {microphoneOptions.map((option) => (
              <DropdownMenuRadioItem
                key={option}
                value={option}
                className="py-2 text-[12px] focus:bg-surface-2 data-highlighted:bg-surface-2"
              >
                {option}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator className="bg-line" />
          <DropdownMenuLabel className="px-2 py-1.5 text-[11px] font-semibold tracking-[0.06em] text-ink-dim uppercase">
            Speaker
          </DropdownMenuLabel>
          <DropdownMenuRadioGroup value={output} onValueChange={onOutputChange}>
            {outputOptions.map((option) => (
              <DropdownMenuRadioItem
                key={option}
                value={option}
                className="py-2 text-[12px] focus:bg-surface-2 data-highlighted:bg-surface-2"
              >
                {option}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className={cn(
              'flex h-7 items-center gap-1 rounded-lg px-2 text-[12px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-violet/50 focus-visible:outline-hidden',
              remoteAllowed
                ? 'bg-[#2c3a31] text-green-soft hover:bg-[#33453a]'
                : 'bg-surface-3 text-ink hover:bg-[#363139]',
            )}
          >
            <Icon name="remote" size={18} />
            {remoteAllowed ? 'Control On' : 'Remote Control'}
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="center"
          sideOffset={10}
          className="w-64 border border-line-strong bg-surface p-1 text-ink shadow-2xl shadow-black/60"
        >
          <DropdownMenuItem
            onSelect={onToggleRemote}
            className="gap-2 py-2 text-[12px] focus:bg-surface-2 data-highlighted:bg-surface-2"
          >
            <Icon name="remote" size={16} />
            {remoteAllowed ? 'Revoke control access' : 'Allow control requests'}
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={onOpenFiles}
            className="gap-2 py-2 text-[12px] focus:bg-surface-2 data-highlighted:bg-surface-2"
          >
            <Icon name="file" size={16} />
            Open shared files
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DockButton icon="file" label="Files" tooltip="Show shared files" onClick={onOpenFiles} />
      <DockButton icon="chat" label="Chat" tooltip="Jump to the conversation" onClick={onOpenChat} />
    </div>
  )
}
