import Link from 'next/link';
import { FolderKanban, GitBranch, ArrowRight } from 'lucide-react';
import { projects } from '@/lib/projects';
import { ProjectList } from '@/components/ProjectList';

export default function ProjectsPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] overflow-x-hidden bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="mx-auto w-full max-w-5xl px-6 py-16 space-y-12">
        <ProjectList projects={projects} />
      </main>
    </div>
  );
}