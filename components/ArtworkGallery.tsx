'use client';

import { useCallback, useState } from 'react';
import Image from 'next/image';
import { Maximize2 } from 'lucide-react';
import { ArtworkDialog, type ArtworkItem } from '@/components/ArtworkDialog';

export type { ArtworkItem };

export function ArtworkGallery({ items }: { items: ArtworkItem[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? items.length - 1 : prev - 1;
    });
  }, [items.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return prev === items.length - 1 ? 0 : prev + 1;
    });
  }, [items.length]);

  if (items.length === 0) {
    return (
      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
        Chưa có tranh nào trong thư mục <code>public/artworks</code>.
      </p>
    );
  }

  return (
    <>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2.5rem 2rem',
        }}
      >
        {items.map((art, index) => {
          const isWide = (index + 1) % 3 === 0;

          return (
            <figure
              key={art.src}
              onClick={() => setSelectedIndex(index)}
              style={
                isWide
                  ? {
                      gridColumn: '1 / -1',
                      maxWidth: '80%',
                      margin: '0 auto',
                      width: '100%',
                    }
                  : undefined
              }
              className="group cursor-pointer"
            >
              <div
                style={{ aspectRatio: '16 / 10' }}
                className="relative w-full overflow-hidden rounded-sm border border-zinc-200/70 bg-zinc-100 shadow-xs transition-all duration-300 group-hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900"
              >
                <Image
                  src={art.src}
                  alt={art.title}
                  fill
                  sizes={
                    isWide
                      ? '(max-width: 768px) 100vw, 800px'
                      : '(max-width: 768px) 100vw, 480px'
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/15">
                  <span className="rounded-full bg-black/55 p-2.5 text-white opacity-0 backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
              </div>

              <figcaption className="mt-3 text-center text-xs tracking-wide text-zinc-500 transition-colors group-hover:text-blue-600 dark:text-zinc-400 dark:group-hover:text-cyan-400">
                {art.title}
              </figcaption>
            </figure>
          );
        })}
      </div>

      <ArtworkDialog
        items={items}
        selectedIndex={selectedIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </>
  );
}