import type { Metadata } from 'next';
import { TIMELINE_MILESTONES } from '@/lib/TimeLines';
import { SOCIAL_LINKS } from '@/lib/SocialLinks';
import { ContactForm } from '@/components/ContactForm';
import { SKILLS } from '@/lib/Skills';
import {
  SocialIcon,
  AboutGraduationIcon,
  AboutMapPinIcon,
  AboutCpuIcon,
  AboutMailIcon,
} from '@/components/PulsoIcons';

export const metadata: Metadata = {
  title: 'Giới thiệu & Liên hệ | Portfolio',
  description:
    'Thông tin cá nhân, định hướng nghiên cứu và biểu mẫu liên hệ của Nguyễn Thị Thiên Lam',
};

export default function AboutPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] overflow-x-hidden bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="mx-auto w-full max-w-5xl space-y-16 px-6 py-16">
        {/* 1. Header & Giới thiệu tổng quan */}
        <section className="flex flex-col items-center border-b border-zinc-200 pb-12 text-center sm:items-start sm:text-left dark:border-zinc-800/80">
          <div
            aria-hidden="true"
            className="mb-6 h-1.5 w-24 rounded-full bg-linear-to-r from-blue-600 to-indigo-500 sm:w-32 dark:from-cyan-400 dark:to-blue-500"
          />

          <div className="w-full space-y-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
              Nguyễn Thị Thiên Lam
            </h1>

            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-zinc-600 sm:mx-0 sm:text-base dark:text-zinc-400">
              Sinh viên ngành Vật lý – Trường Đại học Khoa học Tự nhiên (HCMUS).
            </p>

            {/* Danh sách thông tin & mạng xã hội từ lib/SocialLinks.ts */}
            <div className="flex flex-col items-center gap-2.5 pt-2 text-xs text-zinc-600 sm:items-start dark:text-zinc-400">
              <span className="inline-flex items-center gap-2">
                <AboutMapPinIcon
                  size={15}
                  className="shrink-0 text-blue-600 dark:text-cyan-400"
                />
                <span>TP. Hồ Chí Minh, Việt Nam</span>
              </span>

              {SOCIAL_LINKS.map((item) => {
                const isExternal = item.href.startsWith('http');

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    className="group inline-flex w-fit items-center gap-2 transition-colors hover:text-blue-600 dark:hover:text-cyan-400"
                  >
                    <SocialIcon
                      iconKey={item.iconKey}
                      size={15}
                      className="shrink-0 text-blue-600 dark:text-cyan-400"
                    />
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                      {item.label}:
                    </span>
                    <span>{item.handle}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Thanh mốc thời gian dựng đứng & Công cụ kỹ năng */}
        <section className="grid grid-cols-1 gap-10 border-b border-zinc-200 pb-12 lg:grid-cols-12 dark:border-zinc-800/80">
          {/* Cột trái: Tự động sinh từ lib/TimeLines.ts */}
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-2">
              <AboutGraduationIcon
                size={20}
                className="text-blue-600 dark:text-cyan-400"
              />
              <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                Hành trình học tập
              </h2>
            </div>

            <ol className="relative ml-2.5 border-l-2 border-zinc-200 dark:border-zinc-800">
              {TIMELINE_MILESTONES.map((item) => (
                <li key={item.period} className="mb-8 ml-6 last:mb-0">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-2.25 mt-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                      item.isCurrent
                        ? 'border-blue-600 bg-blue-600/20 dark:border-cyan-400 dark:bg-cyan-400/20'
                        : 'border-zinc-300 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        item.isCurrent
                          ? 'bg-blue-600 dark:bg-cyan-400'
                          : 'bg-zinc-400 dark:bg-zinc-500'
                      }`}
                    />
                  </span>

                  <time className="inline-block rounded-md bg-zinc-200/70 px-2.5 py-0.5 font-mono text-xs font-semibold text-blue-600 dark:bg-zinc-800/80 dark:text-cyan-400">
                    {item.period}
                  </time>

                  <h3 className="mt-2 text-base font-bold text-zinc-900 dark:text-zinc-100">
                    {item.title}
                  </h3>

                  <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {item.subtitle}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Cột phải: Công cụ và kỹ năng */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-2">
              <AboutCpuIcon
                size={20}
                className="text-blue-600 dark:text-cyan-400"
              />
              <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                Công cụ và kỹ năng
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {SKILLS.map((skill) => {
                if (!skill.path) return null;

                return (
                  <div
                    key={skill.name}
                    title={skill.name}
                    className="flex items-center justify-center transition-transform duration-200 hover:-translate-y-1 hover:scale-110"
                  >
                    <svg
                      role="img"
                      viewBox="0 0 24 24"
                      aria-label={skill.name}
                      style={
                        skill.invertOnDark
                          ? undefined
                          : { fill: `#${skill.hex}` }
                      }
                      className={`h-8 w-8 ${
                        skill.invertOnDark
                          ? 'fill-zinc-900 dark:fill-zinc-100'
                          : ''
                      }`}
                    >
                      <path d={skill.path} />
                    </svg>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Biểu mẫu liên hệ */}
        <section id="contact" className="space-y-6 pb-12">
          <div className="flex items-center gap-2">
            <AboutMailIcon
              size={20}
              className="text-blue-600 dark:text-cyan-400"
            />
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              Liên hệ
            </h2>
          </div>

          <ContactForm />
        </section>
      </main>
    </div>
  );
}