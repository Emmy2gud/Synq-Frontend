import { cn } from '@/lib/utils'

type TablePaginationProps = {
  totalItems: number
  pageSize: number
  currentPage: number
  onPageChange: (page: number) => void
  className?: string
}

/** Compact desktop pagination bar for data tables. */
export function TablePagination({
  totalItems,
  pageSize,
  currentPage,
  onPageChange,
  className,
}: TablePaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
  const safePage = Math.min(Math.max(1, currentPage), totalPages)
  const start = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1
  const end = Math.min(totalItems, safePage * pageSize)

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-between gap-3 border-t border-line-soft px-4 py-3 text-[12px] text-ink-dim',
        className,
      )}
    >
      <p>
        Showing <span className="font-medium text-ink">{start}</span>–
        <span className="font-medium text-ink">{end}</span> of{' '}
        <span className="font-medium text-ink">{totalItems}</span>
      </p>

      <nav aria-label="Table pagination" className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(safePage - 1)}
          disabled={safePage <= 1}
          className="h-7 rounded-md border border-line-soft bg-surface-2 px-2.5 text-[11px] font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          Prev
        </button>

        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={page === safePage ? 'page' : undefined}
            className={cn(
              'grid h-7 min-w-7 place-items-center rounded-md border px-2 font-mono text-[11px] font-medium transition-colors',
              page === safePage
                ? 'border-violet bg-violet text-white'
                : 'border-line-soft bg-surface-2 text-ink-muted hover:border-line-strong hover:text-ink',
            )}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange(safePage + 1)}
          disabled={safePage >= totalPages}
          className="h-7 rounded-md border border-line-soft bg-surface-2 px-2.5 text-[11px] font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </nav>
    </div>
  )
}

