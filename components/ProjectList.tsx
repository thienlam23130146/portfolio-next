'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, FolderKanban, RotateCcw } from 'lucide-react';
import { animate, stagger, utils } from 'animejs';
import type { Project } from '@/lib/projects';
import { TagFilter } from '@/components/TagFilter';

interface ProjectListProps {
  projects: Project[];
  onSelectProject?: (project: Project) => void;
}

const DEFAULT_PROJECT_IMAGE = '/projects/fanart_blue_11.jpg';
const FALLBACK_BG_IMAGE = '/BG.jpg';

export function ProjectList({ projects, onSelectProject }: ProjectListProps) {
  const [activeTag, setActiveTag] = useState('');
  const [activeSlug, setActiveSlug] = useState<string>(projects[0]?.slug ?? '');
  const [imgSrc, setImgSrc] = useState<string>(
    projects[0]?.image?.trim() || DEFAULT_PROJECT_IMAGE
  );

  const containerRef = useRef<HTMLDivElement>(null);

  // Gom các tag duy nhất và chuẩn hóa chữ hoa/thường ('web' -> 'Web')
  const { uniqueTags, tagCounts } = useMemo(() => {
    const labelMap = new Map<string, string>();
    const counts: Record<string, number> = {};

    projects.forEach((project) => {
      const seenInProject = new Set<string>();
      project.tags.forEach((tag) => {
        const key = tag.toLowerCase();
        if (!labelMap.has(key)) {
          const label = key === 'web' ? 'Web' : tag;
          labelMap.set(key, label);
        }
        if (!seenInProject.has(key)) {
          seenInProject.add(key);
          counts[key] = (counts[key] || 0) + 1;
        }
      });
    });

    return {
      uniqueTags: Array.from(labelMap.values()),
      tagCounts: counts,
    };
  }, [projects]);

  // Lọc danh sách dự án theo tag đang chọn
  const filteredProjects = useMemo(() => {
    if (!activeTag) return projects;
    return projects.filter((project) =>
      project.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase())
    );
  }, [projects, activeTag]);

  // Đồng bộ dự án đang active khi danh sách lọc thay đổi
  const activeProject = useMemo(() => {
    if (filteredProjects.length === 0) return null;
    return (
      filteredProjects.find((p) => p.slug === activeSlug) || filteredProjects[0]
    );
  }, [filteredProjects, activeSlug]);

  // Cập nhật ảnh bên phải mỗi khi đổi dự án active
  useEffect(() => {
    if (!activeProject) return;
    setImgSrc(
      activeProject.image?.trim() ? activeProject.image : DEFAULT_PROJECT_IMAGE
    );
  }, [activeProject]);

  // Hiệu ứng stagger khi lọc tag
  useEffect(() => {
    if (!containerRef.current) return;
    const rows = containerRef.current.querySelectorAll('.project-row');
    if (rows.length === 0) return;

    utils.remove(rows);
    animate(rows, {
      opacity: [0, 1],
      translateX: [-12, 0],
      delay: stagger(60),
      duration: 500,
      ease: 'outExpo',
    });

    return () => {
      utils.remove(rows);
    };
  }, [filteredProjects]);

  return (
    <div className="flex flex-col">
      {/* Bộ lọc Tag giữ nguyên như cũ */}
      <TagFilter
        tags={uniqueTags}
        activeTag={activeTag}
        onSelectTag={setActiveTag}
        totalCount={projects.length}
        tagCounts={tagCounts}
      />

      {filteredProjects.length > 0 && activeProject ? (
        <div
          ref={containerRef}
          className="overflow-hidden rounded-xl border border-zinc-200/80 bg-white shadow-xs dark:border-zinc-800/80 dark:bg-zinc-900/50"
        >
          {/* Khung chia 2 cột: Trái danh sách 5 hàng có thanh cuộn | Phải ảnh theme dự án */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* CỘT TRÁI: Danh sách dự án (hiển thị đúng 5 hàng x 72px = 360px + thanh cuộn) */}
            <div
              style={{ maxHeight: '360px' }}
              className="divide-y divide-zinc-200/70 overflow-y-auto border-b border-zinc-200/80 lg:col-span-6 lg:border-r lg:border-b-0 dark:divide-zinc-800/80 dark:border-zinc-800/80"
            >
              {filteredProjects.map((project) => {
                const isActive = project.slug === activeProject.slug;
                const primaryTag =
                  project.tags[0]?.toLowerCase() === 'web'
                    ? 'Web'
                    : project.tags[0] || 'Project';
                const secondaryTag = project.tags[1] || '';

                return (
                  <div
                    key={project.slug}
                    onMouseEnter={() => setActiveSlug(project.slug)}
                    onClick={() => {
                      setActiveSlug(project.slug);
                      onSelectProject?.(project);
                    }}
                    style={{ height: '72px' }}
                    className={`project-row group relative flex cursor-pointer items-center justify-between gap-3 px-4 transition-colors duration-200 ${
                      isActive
                        ? 'bg-blue-50/70 dark:bg-cyan-950/25'
                        : 'hover:bg-zinc-100/70 dark:hover:bg-zinc-800/40'
                    }`}
                  >
                    {/* Thanh nhấn màu chủ đạo bên mép trái khi active giống đường kẻ highlight của mẫu */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 bottom-0 left-0 w-1 transition-opacity duration-200 ${
                        isActive
                          ? 'bg-blue-600 opacity-100 dark:bg-cyan-400'
                          : 'opacity-0'
                      }`}
                    />

                    {/* Badge Tag bo tròn bên trái (giống badge Notice trong mẫu) */}
                    <span
                      className={`inline-flex w-28 shrink-0 items-center justify-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                        isActive
                          ? 'border-blue-600/40 bg-blue-600/10 text-blue-600 dark:border-cyan-400/40 dark:bg-cyan-400/10 dark:text-cyan-400'
                          : 'border-zinc-300/80 bg-zinc-100/80 text-zinc-600 dark:border-zinc-700/80 dark:bg-zinc-800/70 dark:text-zinc-400'
                      }`}
                    >
                      <span
                        className={`h-1 w-1 rounded-full ${
                          isActive
                            ? 'bg-blue-600 dark:bg-cyan-400'
                            : 'bg-zinc-400 dark:bg-zinc-500'
                        }`}
                      />
                      <span className="truncate">{primaryTag}</span>
                    </span>

                    {/* Tiêu đề dự án ở giữa */}
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/projects/${project.slug}`}
                        className={`block truncate text-sm font-semibold transition-colors ${
                          isActive
                            ? 'text-blue-600 dark:text-cyan-400'
                            : 'text-zinc-800 group-hover:text-blue-600 dark:text-zinc-200 dark:group-hover:text-cyan-400'
                        }`}
                      >
                        {project.title}
                      </Link>
                    </div>

                    {/* Nhãn phụ + Nút mũi tên sang chi tiết bên phải */}
                    <div className="flex shrink-0 items-center gap-2.5">
                      {secondaryTag && (
                        <span className="hidden font-mono text-xs text-zinc-400 sm:inline dark:text-zinc-500">
                          {secondaryTag}
                        </span>
                      )}

                      <Link
                        href={`/projects/${project.slug}`}
                        aria-label={`Xem chi tiết ${project.title}`}
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-md border transition-colors ${
                          isActive
                            ? 'border-blue-600 bg-blue-600 text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-zinc-950'
                            : 'border-zinc-200/80 bg-zinc-50 text-zinc-500 group-hover:border-blue-600 group-hover:text-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:group-hover:border-cyan-400 dark:group-hover:text-cyan-400'
                        }`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CỘT PHẢI: Ảnh theme của dự án đang chọn */}
            <div
              style={{ minHeight: '360px' }}
              className="group relative flex flex-col justify-end overflow-hidden bg-zinc-100 lg:col-span-6 dark:bg-zinc-950"
            >
              <Link
                href={`/projects/${activeProject.slug}`}
                className="absolute inset-0 block"
              >
                <img
                  key={activeProject.slug}
                  src={imgSrc}
                  alt={activeProject.imageAlt || activeProject.title}
                  onError={() => {
                    setImgSrc((currentSrc) =>
                      currentSrc === DEFAULT_PROJECT_IMAGE
                        ? FALLBACK_BG_IMAGE
                        : currentSrc === FALLBACK_BG_IMAGE
                          ? currentSrc
                          : DEFAULT_PROJECT_IMAGE
                    );
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Lớp gradient mờ phía dưới để chữ tiêu đề và mô tả luôn rõ nét */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/35 to-transparent"
                />
              </Link>

              {/* Thông tin tóm tắt dự án đè gọn ở góc dưới ảnh theme */}
              <div className="pointer-events-none relative z-10 p-5 text-white">
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-xs"
                    >
                      {tag.toLowerCase() === 'web' ? 'Web' : tag}
                    </span>
                  ))}
                </div>

                <h2 className="text-lg font-bold leading-snug text-white">
                  {activeProject.title}
                </h2>

                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-300">
                  {activeProject.description}
                </p>

                <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cyan-300">
                  <span>Xem chi tiết dự án</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-white/60 px-6 py-16 text-center dark:border-zinc-800 dark:bg-zinc-900/40">
          <FolderKanban className="mb-3 h-7 w-7 text-blue-600 dark:text-cyan-400" />
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Không tìm thấy dự án nào
          </h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Chưa có dự án nào thuộc thẻ{' '}
            <span className="font-medium text-zinc-900 dark:text-zinc-200">
              &quot;{activeTag}&quot;
            </span>
            .
          </p>
          <button
            type="button"
            onClick={() => setActiveTag('')}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-all hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Xem tất cả</span>
          </button>
        </div>
      )}
    </div>
  );
}