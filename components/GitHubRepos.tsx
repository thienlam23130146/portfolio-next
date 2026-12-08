'use client';

import {
  AlertCircle,
  ArrowUpRight,
  FolderGit2,
  GitFork,
  Star,
} from 'lucide-react';
import { useRepos } from '@/hooks/useRepos'; // Đảm bảo file trong thư mục hooks/ có tên là useRepos.ts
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

  if (!cleanUsername) return null;
  if (loading) return <RepoSkeleton />;

  if (error) {
    return (
      <div
        role="alert"
        className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50/80 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400"
      >
        <AlertCircle className="h-4 w-4 shrink-0" />
        <span>Không thể tải dữ liệu GitHub: {error.message}</span>
      </div>
    );
  }

  if (!repos || repos.length === 0) {
    return (
      <p className="rounded-xl border border-zinc-200/80 bg-white p-6 text-center text-sm text-zinc-500 dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:text-zinc-400">
        Chưa có repository công khai nào.
      </p>
    );
  }

  return (
    <ul className="repo-list">
      {repos.slice(0, 6).map((repo) => (
        <li key={repo.id}>
          <a href={repo.html_url}>{repo.name}</a>
        </li>
      ))}
    </ul>
  );
}