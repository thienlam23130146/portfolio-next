"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { ArrowRight, Code2, Atom, Brush, Sparkles } from "lucide-react";
import { animate, scrambleText, stagger, utils } from "animejs";
import { PERSONAS } from "@/lib/persona";

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);

  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentMode = mounted && resolvedTheme === "dark" ? "dark" : "light";
  const content = PERSONAS[currentMode];

  // Hủy animation cũ trước khi chạy hiệu ứng tên mới
  const playNameReveal = useCallback(() => {
    const el = nameRef.current;
    if (!el) return;

    // 1. Dừng và xóa mọi animation scrambleText đang chạy dở trên thẻ span này
    utils.remove(el);

    // 2. Gán chính xác tên của chế độ hiện tại
    el.textContent = content.name;

    // 3. Chạy hiệu ứng mới
    animate(el, {
      innerHTML: scrambleText({
        revealRate: 20,
      }),
    });
  }, [content.name]);

  // 1. Animation Hero khi mới vào trang
  useEffect(() => {
    if (!rootRef.current) return;

    animate(".hero-stagger", {
      opacity: [0, 1],
      translateY: [20, 0],
      delay: stagger(100),
      duration: 800,
      ease: "outExpo",
    });

    animate(".hero-avatar", {
      opacity: [0, 1],
      scale: [0.92, 1],
      duration: 900,
      delay: 200,
      ease: "outExpo",
    });
  }, []);

  // 2. Chạy lại hiệu ứng tên + 3 thẻ Highlights mỗi khi đổi Sáng <-> Tối
  useEffect(() => {
    if (!mounted) return;

    playNameReveal();

    utils.remove(".highlight-card");
    animate(".highlight-card", {
      opacity: [0, 1],
      translateY: [16, 0],
      delay: stagger(100),
      duration: 650,
      ease: "outExpo",
    });

    // Dọn dẹp animation khi unmount hoặc đổi theme tiếp theo
    return () => {
      if (nameRef.current) utils.remove(nameRef.current);
      utils.remove(".highlight-card");
    };
  }, [mounted, currentMode, playNameReveal]);

  return (
    <div
      ref={rootRef}
      className="min-h-[calc(100vh-4rem)] flex flex-col justify-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-300"
    >
      <main className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24">
        {/* Hero Section */}
        <section className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
          {/* Cột nội dung bên trái */}
          <div className="space-y-6 md:col-span-7 text-center md:text-left">
            {/* Badge trạng thái */}
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              {currentMode === "light" ? (
                <Atom
                  className="h-3.5 w-3.5 text-blue-600 animate-spin"
                  style={{ animationDuration: "8s" }}
                />
              ) : (
                <Brush className="h-3.5 w-3.5 text-cyan-400" />
              )}
              <span>{content.badge}</span>
            </div>

            {/* Tiêu đề & Bio thay đổi linh hoạt giữa Light & Dark mode */}
            <div className="hero-stagger space-y-2">
              <h1
                onClick={playNameReveal}
                title="Nhấn để chạy lại hiệu ứng"
                className="text-4xl font-extrabold tracking-tight sm:text-5xl cursor-pointer"
              >
                <span
                  key={currentMode}
                  ref={nameRef}
                  className="text-blue-600 dark:text-cyan-400"
                >
                  {content.name}
                </span>
              </h1>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl mx-auto md:mx-0">
                {content.bio}
              </p>
            </div>

            {/* Các nút điều hướng tới thư mục app/projects và app/about */}
            <div className="hero-stagger flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 transition-all"
              >
                Xem dự án
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-all"
              >
                Về bản thân
              </Link>
            </div>

            {/* Danh sách kỹ năng nổi bật */}
            <div className="hero-stagger pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3">
                {content.skillsLabel}
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2">
                {content.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-zinc-200/70 px-2.5 py-1 text-xs font-medium text-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Cột hình ảnh Avatar bên phải */}
          <div className="hero-avatar md:col-span-5 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-500 opacity-25 blur-lg transition duration-500 group-hover:opacity-50 dark:from-cyan-500 dark:to-blue-600" />
              <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
                <Image
                  src={content.avatar}
                  alt={content.avatarAlt}
                  width={400}
                  height={400}
                  priority
                  className="rounded-xl object-cover aspect-square"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Phần nổi bật nhanh (Quick Highlights) */}
        <section className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-3 border-t border-zinc-200 dark:border-zinc-800/80 pt-12">
          {content.highlights.map((item, idx) => (
            <div
              key={`${currentMode}-${idx}`}
              className="highlight-card rounded-xl border border-zinc-200/80 bg-white p-5 dark:border-zinc-800/80 dark:bg-zinc-900/50"
            >
              {idx === 0 &&
                (currentMode === "light" ? (
                  <Atom className="h-6 w-6 text-blue-600 mb-3" />
                ) : (
                  <Brush className="h-6 w-6 text-cyan-400 mb-3" />
                ))}
              {idx === 1 && (
                <Code2 className="h-6 w-6 text-blue-600 dark:text-cyan-400 mb-3" />
              )}
              {idx === 2 && (
                <Sparkles className="h-6 w-6 text-blue-600 dark:text-cyan-400 mb-3" />
              )}
              <h3 className="font-semibold text-base">{item.title}</h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {item.description}
              </p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}