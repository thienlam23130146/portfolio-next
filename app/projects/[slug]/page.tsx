// app/projects/[slug]/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, FolderKanban, Tag } from 'lucide-react';
import { getProject, projects } from '@/lib/projects';

// Tạo sẵn các route tĩnh lúc build
export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project ? `${project.title} | Portfolio` : 'Không tìm thấy dự án',
    description: project?.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="mx-auto w-full max-w-3xl px-6 py-16 space-y-8">
        {/* Nút quay lại */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-blue-600 dark:text-zinc-400 dark:hover:text-cyan-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại danh sách dự án
        </Link>

        {/* Header dự án */}
        <header className="space-y-4 border-b border-zinc-200 pb-6 dark:border-zinc-800">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <FolderKanban className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
            <span>Chi tiết dự án</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {project.title}
          </h1>

          {/* Danh sách tags */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Tag className="h-3.5 w-3.5 text-zinc-400" />
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-zinc-200/70 px-2.5 py-0.5 text-xs font-medium text-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300"
              >
                {tag === 'web' ? 'Web' : tag}
              </span>
            ))}
          </div>
        </header>

        {/* Hình ảnh minh họa (nếu có trong lib/projects.ts) */}
        {project.image && (
          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <Image
              src={project.image}
              alt={project.imageAlt || project.title}
              width={800}
              height={450}
              className="w-full object-cover"
            />
          </div>
        )}

        {/* Nội dung mô tả */}
        <section className="rounded-xl border border-zinc-200/80 bg-white p-6 leading-relaxed text-zinc-700 dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:text-zinc-300">
          <h2 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Tổng quan dự án
          </h2>
          <p>{project.description}</p>
        </section>
      </main>
    </div>
  );
}