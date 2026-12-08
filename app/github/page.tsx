import type { Metadata } from 'next';
import { GitBranch, ArrowUpRight } from 'lucide-react';
import GitHubRepos from '@/components/GitHubRepos';

export const metadata: Metadata = {
  title: 'GitHub | Portfolio',
  description: 'Danh sách các repository mã nguồn mở trên GitHub của Nguyễn Thị Thiên Lam',
};

export default function GitHubPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] overflow-x-hidden bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="mx-auto w-full max-w-5xl px-6 py-16 space-y-12">
        {/* Header trang GitHub */}
        <section className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-8 sm:flex-row sm:items-end dark:border-zinc-800/80">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              GitHub Activity
            </h1>
          </div>

          <a
            href="https://github.com/thienlam23130146"
            target="_blank"
            rel="noopener noreferrer" >
            my GitHub
          </a>
        </section>

        {/* Danh sách Repositories */}
        <section>
          <GitHubRepos username="thienlam23130146" limit={12} />
        </section>
      </main>
    </div>
  );
}