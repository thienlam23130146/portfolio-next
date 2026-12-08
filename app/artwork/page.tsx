// app/artwork/page.tsx
import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Palette } from 'lucide-react';
import { ArtworkGallery, type ArtworkItem } from '@/components/ArtworkGallery';

export const metadata: Metadata = {
  title: 'Artwork | Portfolio',
  description: 'Bộ sưu tập tranh minh họa và thiết kế 2D cá nhân.',
};

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);

// Tự động đọc tất cả ảnh trong public/artworks (fallback sang các ảnh sẵn có ở public/)
function getArtworksFromPublic(): ArtworkItem[] {
  const artworksDir = path.join(process.cwd(), 'public', 'artworks');

  if (fs.existsSync(artworksDir)) {
    const files = fs
      .readdirSync(artworksDir)
      .filter((file) =>
        IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase())
      );

    if (files.length > 0) {
      return files.map((file) => {
        const rawName = path.parse(file).name;
        const cleanTitle = rawName.replace(/[-_]+/g, ' ').trim();
        return {
          src: `/artworks/${file}`,
          title: cleanTitle,
        };
      });
    }
  }

  // Dự phòng khi chưa tạo thư mục public/artworks: lấy các ảnh sẵn có trong public/
  const fallbackFiles = ['thienlam.png', 'avatablue.jpg', 'avatabluedark.png'];
  return fallbackFiles
    .filter((file) => fs.existsSync(path.join(process.cwd(), 'public', file)))
    .map((file) => ({
      src: `/${file}`,
      title: path.parse(file).name.replace(/[-_]+/g, ' '),
    }));
}

export default function ArtworkPage() {
  const artworks = getArtworksFromPublic();

  return (
    <div className="min-h-[calc(100vh-4rem)] w-full bg-white text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <header
        style={{ marginBottom: '16px' }}
        className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-8 text-center"
      >
        {/* Brand */}
        <div className="flex flex-col items-center">
          <div className="inline-flex items-center gap-2 text-lg font-black tracking-tighter leading-none">
            <Palette className="h-5 w-5 text-blue-600 dark:text-cyan-400" />
            <span>THIENLAM ART</span>
          </div>
          <span className="mt-1 text-[8px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            Illustration &amp; 2D
          </span>
        </div>
      </header>

      {/* 2. Ảnh bìa BG giữ nguyên định dạng aspectRatio 6/2 full chiều ngang */}
      <div
        style={{ aspectRatio: '6 / 2' }}
        className="relative w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900"
      >
        <Image
          src="/BG.jpg"
          alt="BG"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* 3. Khu vực RECENT WORKS + Lưới tranh tự động sinh */}
      <main className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
        <div className="mb-12 text-center">
          <h1 className="text-xl font-medium uppercase tracking-[0.18em] text-zinc-800 sm:text-2xl dark:text-zinc-100">
            RECENT WORKS
          </h1>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            Characters &amp; relevant theme belong to their respective owners.
          </p>
        </div>

        <ArtworkGallery items={artworks} />
      </main>
    </div>
  );
}