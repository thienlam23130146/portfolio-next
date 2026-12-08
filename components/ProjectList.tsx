// components/ProjectList.tsx
'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { FolderKanban, RotateCcw } from 'lucide-react';
import { animate, stagger, utils } from 'animejs';
import type { Project } from '@/lib/projects';
import { TagFilter } from '@/components/TagFilter';
import { ProjectCard } from '@/components/ProjectCard';

interface ProjectListProps {
  projects: Project[];
  onSelectProject?: (project: Project) => void;
}

export function ProjectList({ projects, onSelectProject }: ProjectListProps) {
  const [activeTag, setActiveTag] = useState('');
  const gridRef = useRef<HTMLDivElement>(null);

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

  // Hiệu ứng stagger giống trang chủ mỗi khi lọc tag
  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.project-card');
    if (cards.length === 0) return;

    utils.remove(cards);
    animate(cards, {
      opacity: [0, 1],
      translateY: [16, 0],
      delay: stagger(80),
      duration: 600,
      ease: 'outExpo',
    });

    return () => {
      utils.remove(cards);
    };
  }, [filteredProjects]);

  return (
    <div className="flex flex-col gap-8">
      {/* Thanh filter + số lượng */}
      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <TagFilter
          tags={uniqueTags}
          activeTag={activeTag}
          onSelectTag={setActiveTag}
        />
      </div>

      {/* Lưới dự án 3 cột đồng bộ với Quick Highlights của trang chủ */}
      {filteredProjects.length > 0 ? (
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onOpen={onSelectProject}
            />
          ))}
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
              "{activeTag}"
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