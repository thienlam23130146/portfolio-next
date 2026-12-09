'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface ArtworkItem {
  src: string;
  title: string;
}

interface ArtworkDialogProps {
  items: ArtworkItem[];
  selectedIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ArtworkDialog({
  items,
  selectedIndex,
  onClose,
  onPrev,
  onNext,
}: ArtworkDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const selected =
    selectedIndex !== null && items[selectedIndex]
      ? items[selectedIndex]
      : null;

  // Mở / đóng <dialog> modal theo selectedIndex
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  // Hỗ trợ phím mũi tên trái/phải khi đang mở dialog
  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, onPrev, onNext]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          dialogRef.current.close();
          onClose();
        }
      }}
      className="m-auto max-h-[92vh] max-w-5xl overflow-visible bg-transparent p-0 text-white backdrop:bg-black/85 backdrop:backdrop-blur-xs focus:outline-none"
    >
      {selected && selectedIndex !== null && (
        <div className="relative flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl">
          {/* Thanh tiêu đề Dialog */}
          <div className="flex items-center justify-between border-b border-zinc-800/80 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="rounded bg-zinc-800 px-2 py-0.5 font-mono text-xs text-cyan-400">
                {selectedIndex + 1} / {items.length}
              </span>
              <h2 className="text-sm font-medium text-zinc-100">
                {selected.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                dialogRef.current?.close();
                onClose();
              }}
              aria-label="Đóng hộp thoại"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Khung hiển thị ảnh kích thước lớn */}
          <div
            style={{ height: '74vh', width: '88vw', maxWidth: '58rem' }}
            className="relative bg-zinc-950"
          >
            <Image
              key={selected.src}
              src={selected.src}
              alt={selected.title}
              fill
              sizes="90vw"
              className="object-contain p-2"
            />

            {/* Nút chuyển ảnh trước / sau */}
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Ảnh trước"
                  className="absolute top-1/2 left-3 -translate-y-1/2 cursor-pointer rounded-full bg-black/60 p-2.5 text-white/85 backdrop-blur-xs transition-all hover:bg-black hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Ảnh tiếp theo"
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full bg-black/60 p-2.5 text-white/85 backdrop-blur-xs transition-all hover:bg-black hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}