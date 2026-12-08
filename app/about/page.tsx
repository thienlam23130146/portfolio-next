// app/about/page.tsx
import type { Metadata } from 'next';
import Image from 'next/image';
import {
  GraduationCap,
  Cpu,
  Palette,
  Mail,
  MapPin,
  GitBranch,
} from 'lucide-react';
import { PERSONAS } from '@/lib/persona';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Giới thiệu & Liên hệ | Portfolio',
  description: 'Thông tin cá nhân, định hướng nghiên cứu và biểu mẫu liên hệ của Nguyễn Thị Thiên Lam',
};

export default function AboutPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] overflow-x-hidden bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="mx-auto w-full max-w-5xl px-6 py-16 space-y-20">
        
      </main>
    </div>
  );
}