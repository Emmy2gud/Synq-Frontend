import type { ReactNode } from 'react'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

type RevealProps = {
  children: ReactNode
  delay?: number
  className?: string
}

/** Fades and lifts content in once, using the shared soft easing. */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        'transition-[opacity,transform] duration-700 ease-[var(--ease-out-soft)] motion-reduce:transition-none',
        inView ? 'reveal-shown' : 'reveal-hidden',
        className,
      )}
    >
      {children}
    </div>
  )
}
