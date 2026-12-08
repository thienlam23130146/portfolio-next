// components/TagFilter.tsx
'use client';

interface TagFilterProps {
  tags: string[];
  activeTag: string;
  onSelectTag: (tag: string) => void;
}

export function TagFilter({ tags, activeTag, onSelectTag }: TagFilterProps) {
  return (
    <div
      className="flex flex-wrap items-center gap-2"
      role="group"
      aria-label="Lọc dự án theo thẻ"
    >
      <button
        type="button"
        onClick={() => onSelectTag('')}
        aria-pressed={activeTag === ''}
        className={
          activeTag === ''
            ? 'cursor-pointer rounded-lg border-0 bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 dark:bg-cyan-400 dark:text-zinc-950 dark:hover:bg-cyan-300'
            : 'cursor-pointer rounded-lg border-0 bg-zinc-200/80 px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-300/80 hover:text-zinc-950 dark:bg-zinc-800/90 dark:text-zinc-300 dark:hover:bg-zinc-700 dark:hover:text-white'
        }
      >
        Tất cả
      </button>

      {tags.map((tag) => {
        const isActive = activeTag.toLowerCase() === tag.toLowerCase();
        return (
          <button
            key={tag}
            type="button"
            onClick={() => onSelectTag(isActive ? '' : tag)}
            aria-pressed={isActive}
            className={
              isActive
                ? 'cursor-pointer rounded-lg border-0 bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 dark:bg-cyan-400 dark:text-zinc-950 dark:hover:bg-cyan-300'
                : 'cursor-pointer rounded-lg border-0 bg-zinc-200/80 px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-300/80 hover:text-zinc-950 dark:bg-zinc-800/90 dark:text-zinc-300 dark:hover:bg-zinc-700 dark:hover:text-white'
            }
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}