// app/projects/page.tsx
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { Atom, Brush } from 'lucide-react';
import { animate, scrambleText, stagger, utils } from 'animejs';
import { projects } from '@/lib/projects';
import { ProjectList } from '@/components/ProjectList';

export default function ProjectsPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);

  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentMode = mounted && resolvedTheme === 'dark' ? 'dark' : 'light';
  const pageTitle = 'Dự án đã thực hiện';

  // Hiệu ứng scrambleText giống hệt tiêu đề ở trang chủ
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

  // Animation Hero khi mới vào trang
  useEffect(() => {
    if (!rootRef.current) return;

    animate('.projects-stagger', {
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
      className="min-h-[calc(100vh-4rem)] flex flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-300"
    >
      <main className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24">
        {/* Header Section giống bố cục Hero ở trang chủ */}
        <section className="space-y-5 border-b border-zinc-200 dark:border-zinc-800/80 pb-12">
          {/* Badge trạng thái đổi icon theo Light / Dark mode */}
          {/* <div className="projects-stagger inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            {currentMode === 'light' ? (
              <Atom
                className="h-3.5 w-3.5 text-blue-600 animate-spin"
                style={{ animationDuration: '8s' }}
              />
            ) : (
              <Brush className="h-3.5 w-3.5 text-cyan-400" />
            )}
            <span>
              {currentMode === 'light'
                ? 'Vật lý & Kỹ thuật hệ thống'
                : 'Sáng tạo Web, AI & Game'}
            </span>
          </div> */}

          {/* Tiêu đề ScrambleText */}
          <div className="projects-stagger space-y-3">
            <h1
              onClick={playTitleReveal}
              title="Nhấn để chạy lại hiệu ứng"
              className="text-4xl font-extrabold tracking-tight sm:text-5xl cursor-pointer"
            >
              <span
                key={currentMode}
                ref={titleRef}
                className="text-blue-600 dark:text-cyan-400"
              >
                {pageTitle}
              </span>
            </h1>

            <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
              Tổng hợp các sản phẩm phần mềm, hệ thống nhúng IoT, mô hình học máy và ứng dụng thực tế tăng cường mà mình đã xây dựng.
            </p>
          </div>
        </section>

        {/* Danh sách dự án & Bộ lọc Tag */}
        <section className="projects-stagger pt-12">
          <ProjectList projects={projects} />
        </section>
      </main>
    </div>
  );
}