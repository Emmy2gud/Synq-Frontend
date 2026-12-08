import type { CSSProperties, ReactNode } from 'react'
import { ICONS, type IconName } from './glyphs'

/**
 * Semantic aliases mapped onto the icon set captured from the Synq design file.
 */
const ALIASES = {
  brand: 'aside-persistent-left-sidebar-shell-parity',
  brandSmall: 'left-brand-room-info',
  dashboard: 'link',
  addRoom: 'link-2',
  joinRoom: 'link-3',
  history: 'link-4',
  folder: 'link-5',
  mail: 'link-6',
  settings: 'link-7',
  help: 'link-8',
  bell: 'button-notifications',
  chevronDown: 'button-open-profile-menu',
  cloudUpload: 'section-upload-files',
  download: 'button-3',
  search: 'margin',
  calendar: 'horizontalborder',
  check: 'input',
  waveform: 'button-4',
  clock: 'background-border',
  users: 'text',
  screenShare: 'text-2',
  headset: 'button',
  mouse: 'host-permission-request-banner-visible-in-host-view',
  close: 'button-cancel-invitation-for-marcus-chen',
  mic: 'button-toggle-microphone',
  speaker: 'button-toggle-speaker',
  share: 'button-toggle-screen-sharing',
  devices: 'button-studio-device-and-share-settings',
  remote: 'button-remote-control',
  fileUp: 'button-file-sharing',
  chat: 'button-toggle-chat',
  file: 'button-2',
  selectCaret: 'options-filter-by-file-type',
  micActive: 'microphone-active',
} as const satisfies Record<string, IconName>

export type AppIconName = keyof typeof ALIASES
type ExtraName = 'plus' | 'copy' | 'play' | 'pulse'

/** Small geometric marks that are not present in the exported icon set. */
const EXTRAS: Record<ExtraName, ReactNode> = {
  plus: <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" fill="currentColor" fillRule="nonzero" />,
  copy: (
    <path
      d="M9 18c-.55 0-1.02-.2-1.41-.59C7.2 17.02 7 16.55 7 16V4c0-.55.2-1.02.59-1.41C7.98 2.2 8.45 2 9 2h9c.55 0 1.02.2 1.41.59.39.39.59.86.59 1.41v12c0 .55-.2 1.02-.59 1.41-.39.39-.86.59-1.41.59H9Zm0-2h9V4H9v12ZM5 22c-.55 0-1.02-.2-1.41-.59C3.2 21.02 3 20.55 3 20V6h2v14h11v2H5Z"
      fill="currentColor"
      fillRule="nonzero"
    />
  ),
  play: <path d="M8 5.14v13.72L19 12 8 5.14Z" fill="currentColor" />,
  pulse: (
    <path
      d="M3 12h3l2-6 3 12 3-9 2 3h5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
}

export type IconComponentName = AppIconName | ExtraName

type IconProps = {
  name: IconComponentName
  size?: number
  className?: string
  style?: CSSProperties
  title?: string
}

function isExtra(name: IconComponentName): name is ExtraName {
  return name === 'plus' || name === 'copy' || name === 'play' || name === 'pulse'
}

export function Icon({ name, size = 18, className, style, title }: IconProps) {
  return (
    <span
      className={['inline-flex shrink-0 items-center justify-center', className].filter(Boolean).join(' ')}
      style={{ width: size, height: size, ...style }}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      title={title}
    >
      {isExtra(name) ? (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true" focusable="false">
          {EXTRAS[name]}
        </svg>
      ) : (
        <span className="inline-flex h-full w-full items-center justify-center [&>svg]:h-full [&>svg]:w-full">
          {ICONS[ALIASES[name]]}
        </span>
      )}
    </span>
  )
}
