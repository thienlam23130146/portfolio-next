const API = 'https://api.github.com';
const TTL = 10 * 60 * 1000; // 10 phút

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}

interface CachedRepos {
  time: number;
  data: GitHubRepo[];
}

export async function getRepos(username: string): Promise<GitHubRepo[]> {
  const key = `repos:${username}`;
  const isBrowser = typeof window !== 'undefined';

  if (isBrowser) {
    try {
      const rawSaved = localStorage.getItem(key);
      if (rawSaved) {
        const saved: CachedRepos = JSON.parse(rawSaved);
        if (Date.now() - saved.time < TTL) {
          return saved.data;
        }
      }
    } catch {
      localStorage.removeItem(key);
    }
  }

  const res = await fetch(`${API}/users/${username}/repos?sort=updated`);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  const data: GitHubRepo[] = await res.json();

  if (isBrowser) {
    try {
      const item: CachedRepos = { time: Date.now(), data };
      localStorage.setItem(key, JSON.stringify(item));
    } catch {
      // Bỏ qua nếu localStorage đầy
    }
  }

  return data;
}