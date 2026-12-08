// components/ProjectList.tsx
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, FolderKanban } from 'lucide-react';
import { Project } from '@/lib/projects';
import { TagFilter } from '@/components/TagFilter';

interface ProjectListProps {
  projects: Project[];
}

export function ProjectList({ projects }: ProjectListProps) {
  const [activeTag, setActiveTag] = useState('');

  // Gom các tag duy nhất và chuẩn hóa chữ hoa/thường ('web' -> 'Web')
  const uniqueTags = useMemo(() => {
    const map = new Map<string, string>();
    projects.forEach((project) => {
      project.tags.forEach((tag) => {
        const key = tag.toLowerCase();
        if (!map.has(key)) {
          const label = tag === 'web' ? 'Web' : tag;
          map.set(key, label);
        }
      });
    });
    return Array.from(map.values());
  }, [projects]);

  // Lọc danh sách dự án theo tag đang chọn
  const filteredProjects = useMemo(() => {
    if (!activeTag) return projects;
    return projects.filter((project) =>
      project.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase())
    );
  }, [projects, activeTag]);

  return (
    <div className="flex flex-col gap-8">
      
    </div>
  );
}