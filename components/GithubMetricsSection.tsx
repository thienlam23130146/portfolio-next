'use client';

import { useState } from 'react';
import { BarChart3, Terminal } from 'lucide-react';

export function GithubMetricsSection() {
  const [hasError, setHasError] = useState(false);

  return (
    <section 
        style={{ marginBottom: '2.5rem', paddingBottom: '2rem' }}
        className="border-b github-stagger space-y-5"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          @thienlam23130146 &bull; Auto-synced
        </span>
      </div>

      {hasError ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-white/60 px-6 py-10 text-center dark:border-zinc-800 dark:bg-zinc-900/40">
          <Terminal className="mb-2.5 h-6 w-6 text-blue-600 dark:text-cyan-400" />
          <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
            Chưa tìm thấy file SVG trong <code>public/metrics/</code>
          </p>
          <p className="mt-1 max-w-md text-xs text-zinc-500 dark:text-zinc-400">
            Hãy chạy workflow <strong>Generate GitHub Metrics SVG</strong> trong tab Actions trên GitHub rồi chạy <code>git pull</code>.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Cột 1: Isometric Commit Calendar */}
          <div className="flex items-center justify-center overflow-hidden rounded-xl border border-zinc-200/80 bg-white p-4 shadow-xs transition-colors dark:border-zinc-800/80 dark:bg-zinc-900/50">
            <img
              src="/metrics/isometric-calendar-light.svg"
              alt="Isometric commit calendar (Light)"
              onError={() => setHasError(true)}
              className="block h-auto w-full object-contain dark:hidden"
            />
            <img
              src="/metrics/isometric-calendar-dark.svg"
              alt="Isometric commit calendar (Dark)"
              onError={() => setHasError(true)}
              className="hidden h-auto w-full object-contain dark:block"
            />
          </div>

          {/* Cột 2: Languages Activity */}
          <div className="flex items-center justify-center overflow-hidden rounded-xl border border-zinc-200/80 bg-white p-4 shadow-xs transition-colors dark:border-zinc-800/80 dark:bg-zinc-900/50">
            <img
              src="/metrics/languages-activity-light.svg"
              alt="Languages activity (Light)"
              onError={() => setHasError(true)}
              className="block h-auto w-full object-contain dark:hidden"
            />
            <img
              src="/metrics/languages-activity-dark.svg"
              alt="Languages activity (Dark)"
              onError={() => setHasError(true)}
              className="hidden h-auto w-full object-contain dark:block"
            />
          </div>
        </div>
      )}
    </section>
  );
}