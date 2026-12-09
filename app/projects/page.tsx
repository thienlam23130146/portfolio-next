import type { Metadata } from 'next';
import { projects } from '@/lib/projects';
import { ProjectsShowcase } from '@/components/ProjectsShowcase';

export const metadata: Metadata = {
  title: 'Dự án đã thực hiện | Portfolio',
  description:
    'Tổng hợp các sản phẩm phần mềm, hệ thống nhúng IoT, mô hình học máy và ứng dụng thực tế tăng cường của Nguyễn Thị Thiên Lam.',
};

export default function ProjectsPage() {
  return <ProjectsShowcase projects={projects} />;
}