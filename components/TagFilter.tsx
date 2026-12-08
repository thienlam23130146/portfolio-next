// components/TagFilter.tsx
'use client';

interface TagFilterProps {
  tags: string[];
  activeTag: string;
  onSelectTag: (tag: string) => void;
  totalCount?: number;
  tagCounts?: Record<string, number>;
}

export function TagFilter({
  tags,
  activeTag,
  onSelectTag,
  totalCount,
  tagCounts,
}: TagFilterProps) {
  return (
    <div
      style={{ marginBottom: '2rem' }}
      className="flex flex-wrap items-center gap-2 pb-2"
      role="group"
      aria-label="Lọc dự án theo thẻ"
    >
      <button
        type="button"
        onClick={() => onSelectTag('')}
        aria-pressed={activeTag === ''}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
          activeTag === ''
            ? 'bg-blue-600 text-white shadow-xs hover:bg-blue-700 dark:bg-cyan-400 dark:text-zinc-950 dark:hover:bg-cyan-300'
            : 'bg-zinc-200/70 font-medium text-zinc-700 hover:bg-zinc-300/80 hover:text-zinc-950 dark:bg-zinc-800/80 dark:text-zinc-300 dark:hover:bg-zinc-700 dark:hover:text-white'
        }`}
      >
        <span>Tất cả</span>
        {typeof totalCount === 'number' && (
          <span
            className={`rounded px-1.5 py-0.2 text-[10px] ${
              activeTag === ''
                ? 'bg-white/20 text-white dark:bg-zinc-950/15 dark:text-zinc-950'
                : 'bg-zinc-300/70 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-400'
            }`}
          >
            {totalCount}
          </span>
        )}
      </button>

      {tags.map((tag) => {
        const isActive = activeTag.toLowerCase() === tag.toLowerCase();
        const count = tagCounts?.[tag.toLowerCase()];

        return (
          <button
            key={tag}
            type="button"
            onClick={() => onSelectTag(isActive ? '' : tag)}
            aria-pressed={isActive}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs transition-all ${
              isActive
                ? 'bg-blue-600 font-semibold text-white shadow-xs hover:bg-blue-700 dark:bg-cyan-400 dark:text-zinc-950 dark:hover:bg-cyan-300'
                : 'bg-zinc-200/70 font-medium text-zinc-700 hover:bg-zinc-300/80 hover:text-zinc-950 dark:bg-zinc-800/80 dark:text-zinc-300 dark:hover:bg-zinc-700 dark:hover:text-white'
            }`}
          >
            <span>{tag}</span>
            {typeof count === 'number' && (
              <span
                className={`rounded px-1.5 py-0.2 text-[10px] ${
                  isActive
                    ? 'bg-white/20 text-white dark:bg-zinc-950/15 dark:text-zinc-950'
                    : 'bg-zinc-300/70 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-400'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}