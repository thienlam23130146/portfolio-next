// app/github/page.tsx
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { ArrowUpRight, GitBranch } from 'lucide-react';
import { animate, scrambleText, stagger, utils } from 'animejs';
import GitHubRepos from '@/components/GitHubRepos';
import { GithubMetricsSection } from '@/components/GithubMetricsSection';

export default function GitHubPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);

  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentMode = mounted && resolvedTheme === 'dark' ? 'dark' : 'light';
  const pageTitle = 'GitHub Activity';

  // Hiệu ứng scrambleText giống hệt trang Projects và trang chủ
  const playTitleReveal = useCallback(() => {
    const el = titleRef.current;
    if (!el) return;

    utils.remove(el);
    el.textContent = pageTitle;

    animate(el, {
      innerHTML: scrambleText({
        revealRate: 20,
      }),
    });
  }, []);

  // Animation xuất hiện từng khối khi mới vào trang
  useEffect(() => {
    if (!rootRef.current) return;

    animate('.github-stagger', {
      opacity: [0, 1],
      translateY: [20, 0],
      delay: stagger(100),
      duration: 800,
      ease: 'outExpo',
    });
  }, []);

  // Chạy lại hiệu ứng scrambleText mỗi khi đổi Sáng <-> Tối
  useEffect(() => {
    if (!mounted) return;
    playTitleReveal();

    return () => {
      if (titleRef.current) utils.remove(titleRef.current);
    };
  }, [mounted, currentMode, playTitleReveal]);

  return (
    <div
      ref={rootRef}
      className="min-h-[calc(100vh-4rem)] overflow-x-hidden bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100"
    >
      <main className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24">
        {/* Header trang GitHub */}
        <section
          style={{ marginBottom: '2.5rem', paddingBottom: '2rem' }}
          className="flex flex-col justify-between gap-6 border-b border-zinc-200 sm:flex-row sm:items-end dark:border-zinc-800/80"
        >
          <div className="max-w-2xl space-y-3">
            {/* Tiêu đề có hiệu ứng Reveal */}
            <h1
              onClick={playTitleReveal}
              title="Nhấn để chạy lại hiệu ứng"
              className="github-stagger cursor-pointer text-4xl font-extrabold tracking-tight sm:text-5xl"
            >
              <span
                key={currentMode}
                ref={titleRef}
                className="text-blue-600 dark:text-cyan-400"
              >
                {pageTitle}
              </span>
            </h1>

            <p className="github-stagger text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
              Mã nguồn 6 dự án cập nhật gần nhất được lưu trữ công khai tại.
            </p>
          </div>

          {/* Nút truy cập trang cá nhân GitHub */}
          <a
            href="https://github.com/thienlam23130146"
            target="_blank"
            rel="noopener noreferrer"
            className="github-stagger inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-zinc-800 sm:self-end dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <GitBranch className="h-4 w-4" />
            <span>Trang GitHub</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </section>

        {/* <GithubMetricsSection /> */}

        <section className="github-stagger">
          <GitHubRepos username="thienlam23130146" limit={6} />
        </section>
      </main>
    </div>
  );
}