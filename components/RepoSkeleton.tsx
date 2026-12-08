export default function RepoSkeleton() {
  return (
    <ul
      aria-busy="true"
      aria-label="Đang tải danh sách repository"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <li
          key={index}
          className="animate-pulse rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-900/50"
        >
          {/* Header: Tên repo & Icon mũi tên */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 w-2/3">
              <div className="h-4 w-4 shrink-0 rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-5 w-full rounded-md bg-zinc-200 dark:bg-zinc-800" />
            </div>
            <div className="h-4 w-4 shrink-0 rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </li>
      ))}
    </ul>
  );
}