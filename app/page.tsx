import type { Metadata } from 'next';
import { HomeHero } from '@/components/HomeHero';

export const metadata: Metadata = {
  title: 'Trang chủ | Nguyễn Thị Thiên Lam',
  description:
    'Portfolio cá nhân của Nguyễn Thị Thiên Lam — Hệ thống nhúng IoT, Mô phỏng số (Digital Twin / WebAR) và Minh họa 2D.',
};

export default function HomePage() {
  return <HomeHero />;
}