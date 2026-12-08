import { formatClock } from '@/hooks/useElapsed'

/** '48.6', 120 -> '48.6 GB of 120 GB' */
export function formatStorage(usedGb: number, quotaGb: number) {
  return `${usedGb.toFixed(1)} GB of ${quotaGb} GB`
}

/** 48.6, 120 -> 41 (integer percent, clamped) */
export function storagePercent(usedGb: number, quotaGb: number) {
  if (quotaGb <= 0) return 0
  return Math.max(0, Math.min(100, Math.round((usedGb / quotaGb) * 100)))
}

/** 120 -> '120 min' */
export const formatMinutes = (minutes: number) => `${minutes} min`

/** 'Late Night 808s', 2 -> 'Late Night 808s · 2 producers' */
export function formatRoomMeta(room: string, count: number) {
  return `${room} · ${count} ${count === 1 ? 'producer' : 'producers'}`
}

export const formatSessionClock = (seconds: number) => formatClock(seconds)
