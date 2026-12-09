import type { Metadata } from 'next';
import { GitHubActivityView } from '@/components/GitHubActivityView';

export const metadata: Metadata = {
  title: 'GitHub Activity | Portfolio',
  description:
    'Danh sách các dự án mã nguồn mở và hoạt động lập trình trên GitHub của Nguyễn Thị Thiên Lam.',
};

export default function GitHubPage() {
  return <GitHubActivityView />;
}