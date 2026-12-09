'use client';

import { useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, FolderKanban } from 'lucide-react';
import type { Project } from '@/lib/projects';

type Props = {
  project: Project;
  onOpen?: (project: Project) => void;
};

// Đường dẫn ảnh mặc định trong thư mục public/
const DEFAULT_PROJECT_IMAGE = '/projects/default.png';

export function ProjectCard({ project, onOpen }: Props) {
  const [imgSrc, setImgSrc] = useState(
    project.image?.trim() ? project.image : DEFAULT_PROJECT_IMAGE
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (!onOpen) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen(project);
    }
  };

  const detailHref = `/projects/${project.slug}`;
  const primaryTag =
    project.tags[0]?.toLowerCase() === 'web'
      ? 'Web'
      : project.tags[0] || 'Project';

  return (
    <article
      onClick={() => onOpen?.(project)}
      onKeyDown={handleKeyDown}
      tabIndex={onOpen ? 0 : undefined}
      role={onOpen ? 'button' : undefined}
      style={{ padding: '1.375rem' }}
      className={`project-card group relative flex h-full flex-col justify-between rounded-xl border border-zinc-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:hover:border-cyan-400/40 ${
        onOpen
          ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 dark:focus-visible:outline-cyan-400'
          : ''
      }`}
    >
      {/* Quầng sáng mờ khi hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px -z-10 rounded-xl bg-linear-to-tr from-blue-500/15 to-indigo-500/15 opacity-0 blur-sm transition-opacity duration-300 group-hover:opacity-100 dark:from-cyan-500/15 dark:to-blue-600/15"
      />

      <div>
        {/* Ảnh thumbnail: luôn hiển thị, tự dùng ảnh mặc định nếu thiếu hoặc lỗi */}
        <div
          style={{ marginBottom: '1rem', aspectRatio: '16 / 9' }}
          className="w-full overflow-hidden rounded-lg border border-zinc-200/80 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800/60"
        >
          <Image
            src={imgSrc}
            alt={project.imageAlt || project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => {
              if (imgSrc !== DEFAULT_PROJECT_IMAGE) {
                setImgSrc(DEFAULT_PROJECT_IMAGE);
              }
            }}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Hàng trên cùng: Danh mục chính + Nút mở chi tiết */}
        <div
          style={{ marginBottom: '0.875rem' }}
          className="flex items-center justify-between gap-3"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-blue-600 dark:text-cyan-400">
            <FolderKanban className="h-4 w-4 shrink-0" />
            <span>{primaryTag}</span>
          </span>

          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-zinc-500 transition-colors duration-200 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:group-hover:border-cyan-400 dark:group-hover:bg-cyan-400 dark:group-hover:text-zinc-950">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        {/* Tiêu đề dự án */}
        <h3 className="text-base font-bold leading-snug text-zinc-900 transition-colors group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-cyan-400">
          {!onOpen ? (
            <Link href={detailHref} className="after:absolute after:inset-0">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>

        {/* Mô tả ngắn gọn */}
        <p
          style={{ marginTop: '0.5rem' }}
          className="line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
        >
          {project.description}
        </p>
      </div>

      {/* Footer: Các thẻ công nghệ */}
      <div
        style={{ marginTop: '1.25rem', paddingTop: '0.875rem' }}
        className="flex flex-wrap gap-1.5 border-t border-zinc-200/70 dark:border-zinc-800/80"
      >
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-zinc-200/70 px-2.5 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300"
          >
            {tag.toLowerCase() === 'web' ? 'Web' : tag}
          </span>
        ))}
      </div>
    </article>
  );
}