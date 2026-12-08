// components/GitHubRepos.tsx
'use client';

import { useEffect, useRef } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  FolderGit2,
  GitFork,
  Star,
} from 'lucide-react';
import { animate, stagger, utils } from 'animejs';
import { useRepos } from '@/hooks/useRepos';
import RepoSkeleton from './RepoSkeleton';

interface GitHubReposProps {
  username: string;
  limit?: number;
}

export default function GitHubRepos({
  username,
  limit = 6,
}: GitHubReposProps) {
  const cleanUsername = username.trim();
  const { repos, loading, error } = useRepos(cleanUsername);
  const listRef = useRef<HTMLUListElement>(null);

  const visibleRepos = repos ? repos.slice(0, limit) : [];

  useEffect(() => {
    if (loading || !listRef.current || visibleRepos.length === 0) return;

    const cards = listRef.current.querySelectorAll('.repo-card');
    if (cards.length === 0) return;

    utils.remove(cards);
    animate(cards, {
      opacity: [0, 1],
      translateY: [16, 0],
      delay: stagger(70),
      duration: 600,
      ease: 'outExpo',
    });

    return () => {
      utils.remove(cards);
    };
  }, [loading, visibleRepos.length]);

  if (!cleanUsername) return null;
  if (loading) return <RepoSkeleton count={limit} />;

  if (error) {
    return (
      <div
        role="alert"
        className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50/80 px-4 py-3.5 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400"
      >
        <AlertCircle className="h-4 w-4 shrink-0" />
        <span>Không thể tải dữ liệu GitHub: {error.message}</span>
      </div>
    );
  }

  if (visibleRepos.length === 0) {
    return (
      <p className="rounded-xl border border-zinc-200/80 bg-white p-8 text-center text-sm text-zinc-500 dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:text-zinc-400">
        Chưa có repository công khai nào.
      </p>
    );
  }

  return (
    <ul
      ref={listRef}
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {visibleRepos.map((repo) => {
        const item = repo as typeof repo & {
          description?: string | null;
          language?: string | null;
          stargazers_count?: number;
          forks_count?: number;
        };

        return (
          <li key={item.id} className="repo-card h-full">
            <a
              href={item.html_url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ padding: '1.375rem' }}
              className="group relative flex h-full flex-col justify-between rounded-xl border border-zinc-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:hover:border-cyan-400/40"
            >
              {/* Quầng sáng mờ khi hover đồng bộ trang chủ */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-px -z-10 rounded-xl bg-gradient-to-tr from-blue-500/15 to-indigo-500/15 opacity-0 blur-sm transition-opacity duration-300 group-hover:opacity-100 dark:from-cyan-500/15 dark:to-blue-600/15"
              />

              <div>
                {/* Header: Icon FolderGit2 + Tên repo + Nút mũi tên */}
                <div
                  style={{ marginBottom: '0.75rem' }}
                  className="flex items-start justify-between gap-3"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <FolderGit2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                    <h2 className="truncate text-base font-bold text-zinc-900 transition-colors group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-cyan-400">
                      {item.name}
                    </h2>
                  </div>

                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-zinc-500 transition-colors duration-200 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:group-hover:border-cyan-400 dark:group-hover:bg-cyan-400 dark:group-hover:text-zinc-950">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Mô tả repository */}
                <p className="line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.description || 'Repository mã nguồn mở trên GitHub.'}
                </p>
              </div>

              {/* Footer: Ngôn ngữ lập trình + Số Star / Fork */}
              <div
                style={{ marginTop: '1.25rem', paddingTop: '0.875rem' }}
                className="flex items-center justify-between gap-2 border-t border-zinc-200/70 text-xs text-zinc-600 dark:border-zinc-800/80 dark:text-zinc-400"
              >
                {item.language ? (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-zinc-200/70 px-2.5 py-1 font-medium text-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300">
                    <span className="h-2 w-2 rounded-full bg-blue-600 dark:bg-cyan-400" />
                    {item.language}
                  </span>
                ) : (
                  <span className="rounded-md bg-zinc-200/70 px-2.5 py-1 font-medium text-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-400">
                    Code
                  </span>
                )}

                <div className="flex items-center gap-3 font-mono text-xs">
                  <span
                    title="Stars"
                    className="inline-flex items-center gap-1 transition-colors group-hover:text-zinc-900 dark:group-hover:text-zinc-200"
                  >
                    <Star className="h-3.5 w-3.5 text-amber-500" />
                    {item.stargazers_count ?? 0}
                  </span>

                  <span
                    title="Forks"
                    className="inline-flex items-center gap-1 transition-colors group-hover:text-zinc-900 dark:group-hover:text-zinc-200"
                  >
                    <GitFork className="h-3.5 w-3.5" />
                    {item.forks_count ?? 0}
                  </span>
                </div>
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  );
}