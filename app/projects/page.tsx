import { projects } from '@/lib/projects';
import { TagFilter } from '@/components/TagFilter';

export default function ProjectsPage() {
  const allTags = Array.from(new Set(projects.flatMap((p) => p.tags)));

  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-1 flex-col bg-white px-6 py-12 dark:bg-black sm:px-16">
        <h1 className="mb-6 text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Dự án
        </h1>
        <TagFilter tags={allTags} />
      </main>
    </div>
  );
}