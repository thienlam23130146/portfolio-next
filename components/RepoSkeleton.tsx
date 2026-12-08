// components/RepoSkeleton.tsx
interface RepoSkeletonProps {
  count?: number;
}

export default function RepoSkeleton({ count = 6 }: RepoSkeletonProps) {
  return (
    <ul
      aria-busy="true"
      aria-label="Đang tải danh sách repository"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }).map((_, index) => (
        <li
          key={index}
          style={{ padding: '1.375rem' }}
          className="flex animate-pulse flex-col justify-between rounded-xl border border-zinc-200/80 bg-white dark:border-zinc-800/80 dark:bg-zinc-900/50"
        >
          <div>
            {/* Header: Icon + Tên repo + Mũi tên */}
            <div
              style={{ marginBottom: '0.875rem' }}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex w-3/4 items-center gap-2">
                <div className="h-4 w-4 shrink-0 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-5 w-full rounded-md bg-zinc-200 dark:bg-zinc-800" />
              </div>
              <div className="h-8 w-8 shrink-0 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
            </div>

            {/* Mô tả 2 dòng */}
            <div className="space-y-2">
              <div className="h-3.5 w-full rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
              <div className="h-3.5 w-4/5 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
            </div>
          </div>

          {/* Footer: Ngôn ngữ + Stars/Forks */}
          <div
            style={{ marginTop: '1.25rem', paddingTop: '0.875rem' }}
            className="flex items-center justify-between border-t border-zinc-200/70 dark:border-zinc-800/80"
          >
            <div className="h-5 w-20 rounded-md bg-zinc-200 dark:bg-zinc-800" />
            <div className="flex items-center gap-3">
              <div className="h-4 w-8 rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-4 w-8 rounded bg-zinc-200 dark:bg-zinc-800" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}