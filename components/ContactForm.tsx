'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import Image from 'next/image';
import {
  User,
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';

type FormValues = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_FORM: FormValues = {
  name: '',
  email: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [form, setForm] = useState<FormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  function update(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    const field = name as keyof FormValues;

    setSent(false);
    setForm((old) => ({ ...old, [field]: value }));

    if (errors[field]) {
      setErrors((old) => {
        const next = { ...old };
        delete next[field];
        return next;
      });
    }
  }

  function validate(values: FormValues): FormErrors {
    const next: FormErrors = {};
    if (!values.name.trim()) {
      next.name = 'Chưa nhập họ tên';
    }
    if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Email chưa hợp lệ';
    }
    if (!values.message.trim()) {
      next.message = 'Chưa nhập nội dung lời nhắn';
    }
    return next;
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);

    if (Object.keys(next).length === 0) {
      setSent(true);
      setForm(INITIAL_FORM);
    } else {
      setSent(false);
    }
  }

  function resetForm() {
    setForm(INITIAL_FORM);
    setErrors({});
    setSent(false);
  }

  const inputBaseClass =
    'w-full rounded-xl border px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all duration-200 outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500';

  const getInputStateClass = (hasError?: string) =>
    hasError
      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 dark:border-red-500/80'
      : 'border-zinc-200/90 hover:border-zinc-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 dark:border-zinc-800 dark:hover:border-zinc-700 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/15';

  return (
    <form
      onSubmit={submit}
      noValidate
      className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-xs transition-colors dark:border-zinc-800/80 dark:bg-zinc-900/50"
    >
      {/* Dải nhấn màu chủ đạo ở mép trên */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-linear-to-r from-blue-600 via-indigo-500 to-blue-500 dark:from-cyan-400 dark:via-blue-500 dark:to-cyan-300"
      />

      {/* Bố cục 3 cột ngang liền khối trên desktop (lg:grid-cols-12) */}
      <div className="grid grid-cols-1 lg:grid-cols-5">
        {/* CỘT 1 (TRÁI): Thông tin người gửi (Họ tên & Email) trên nền xám nhạt tách biệt */}
        <div className="flex flex-col justify-between bg-zinc-100/80 p-6 sm:p-8 lg:col-span-2 dark:bg-zinc-900/90">
          <div className="space-y-6">
            <div className="space-y-1.5">
              
              <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                Kết nối trực tiếp
              </h3>
              <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                Để lại thông tin để mình có thể phản hồi lại bạn sớm nhất.
              </p>
            </div>

            <div className="space-y-4">
              {/* Trường Họ tên */}
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  <User className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                  Họ và tên
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={update}
                  placeholder="Nhập họ và tên của bạn"
                  aria-invalid={Boolean(errors.name)}
                  className={`${inputBaseClass} bg-white focus:bg-white dark:bg-zinc-950/80 dark:focus:bg-zinc-950 ${getInputStateClass(errors.name)}`}
                />
                {errors.name && (
                  <p className="flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Trường Email */}
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  <Mail className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                  Email liên hệ
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={update}
                  placeholder="ban@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`${inputBaseClass} bg-white focus:bg-white dark:bg-zinc-950/80 dark:focus:bg-zinc-950 ${getInputStateClass(errors.email)}`}
                />
                {errors.email && (
                  <p className="flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* CỘT 2 (GIỮA): Hình ảnh galaxy-blue.jpg tràn đều chiều cao khối */}
        <div className="relative min-h-56 w-full overflow-hidden border-y border-zinc-200/70 lg:col-span-1 lg:min-h-full lg:border-x lg:border-y-0 dark:border-zinc-800/80">
          <Image
            src="/galaxy-blue.jpg"
            alt="Galaxy Blue"
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover"
          />
        </div>

        {/* CỘT 3 (PHẢI): Nội dung lời nhắn & Nút gửi */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-2">
          <div className="flex flex-1 flex-col space-y-4">
            <div className="flex items-start justify-between gap-2">
              {(form.name || form.email || form.message) && (
                <button
                  type="button"
                  onClick={resetForm}
                  title="Xóa nội dung đang nhập"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Làm mới</span>
                </button>
              )}
            </div>

            {sent && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/90 px-3.5 py-2.5 text-xs font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-400"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Cảm ơn bạn! Lời nhắn đã được gửi thành công.</span>
              </div>
            )}

            {/* Trường Nội dung lời nhắn */}
            <div className="flex flex-1 flex-col space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="contact-message"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                  Lời nhắn
                </label>
                <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                  {form.message.length} ký tự
                </span>
              </div>

              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={update}
                placeholder="Nhập nội dung trao đổi, hợp tác dự án hoặc góp ý của bạn..."
                aria-invalid={Boolean(errors.message)}
                className={`${inputBaseClass} min-h-32 flex-1 resize-y bg-zinc-50/80 focus:bg-white dark:bg-zinc-950/70 dark:focus:bg-zinc-950 ${getInputStateClass(errors.message)}`}
              />

              {errors.message && (
                <p className="flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.message}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-blue-700 active:translate-y-px dark:bg-cyan-400 dark:text-zinc-950 dark:hover:bg-cyan-300"
          >
            <Send className="h-4 w-4" />
            Gửi lời nhắn
          </button>
        </div>
      </div>
    </form>
  );
}

export default ContactForm;