import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Giới thiệu & Liên hệ | Portfolio',
  description:
    'Thông tin cá nhân, định hướng nghiên cứu và biểu mẫu liên hệ của Nguyễn Thị Thiên Lam',
};

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}