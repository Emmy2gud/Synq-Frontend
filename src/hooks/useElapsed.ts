import { useEffect, useState } from 'react'

export function formatClock(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, '0')).join(':')
}

/** Ticking session clock, starting from the elapsed time captured in the design. */
export function useElapsed(startSeconds: number) {
  const [elapsed, setElapsed] = useState(startSeconds)

  useEffect(() => {
    const id = window.setInterval(() => setElapsed((value) => value + 1), 1000)
    return () => window.clearInterval(id)
  }, [])

  return formatClock(elapsed)
}
