'use client'; 

import { useEffect, useState } from 'react';
import { getRepos, GitHubRepo } from '../lib/github'; // Bỏ đuôi .js, TS tự hiểu file .ts

// Định nghĩa kiểu dữ liệu cho kết quả trả về
interface RepoResult {
  username: string;
  repos?: GitHubRepo[];
  error?: Error;
}

export function useRepos(username: string) {
  const [result, setResult] = useState<RepoResult | null>(null);

  useEffect(() => {
    // Không gọi API nếu username rỗng
    if (!username.trim()) return;

    let ignore = false;

    getRepos(username)
      .then((repos): RepoResult => ({ username, repos }))
      .catch((err): RepoResult => ({
        username,
        error: err instanceof Error ? err : new Error(String(err)),
      }))
      .then((next) => {
        if (!ignore) setResult(next);
      });

    return () => {
      ignore = true;
    };
  }, [username]);

  // Nếu username rỗng thì không loading
  const isFetching = Boolean(username.trim()) && result?.username !== username;

  return {
    repos: result?.username === username ? result.repos : undefined,
    error: result?.username === username ? result.error : undefined,
    loading: isFetching,
  };
}