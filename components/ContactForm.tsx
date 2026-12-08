// components/ContactForm.tsx
'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  User,
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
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

  const inputBaseClass =
    'w-full rounded-lg border bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors outline-none focus:bg-white dark:bg-zinc-950/60 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:bg-zinc-950';

  const getInputStateClass = (hasError?: string) =>
    hasError
      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 dark:border-red-500/80'
      : 'border-zinc-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 dark:border-zinc-800 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20';

  return (
    <div className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:p-8 dark:border-zinc-800/80 dark:bg-zinc-900/50">
      <form className="space-y-5" onSubmit={submit} noValidate>
        {/* Thông báo gửi thành công */}
        {sent && (
          <div
            role="status"
            className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/90 px-4 py-3 text-sm font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-400"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Cảm ơn bạn! Lời nhắn đã được gửi thành công.</span>
          </div>
        )}

        {/* Hàng 1: Họ tên & Email */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
              placeholder="Nguyễn Văn A"
              aria-invalid={Boolean(errors.name)}
              className={`${inputBaseClass} ${getInputStateClass(errors.name)}`}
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
              className={`${inputBaseClass} ${getInputStateClass(errors.email)}`}
            />
            {errors.email && (
              <p className="flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Hàng 2: Nội dung lời nhắn */}
        <div className="space-y-1.5">
          <label
            htmlFor="contact-message"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
          >
            <MessageSquare className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
            Nội dung lời nhắn
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={form.message}
            onChange={update}
            placeholder="Nhập nội dung trao đổi, hợp tác dự án hoặc góp ý của bạn..."
            aria-invalid={Boolean(errors.message)}
            className={`${inputBaseClass} resize-y ${getInputStateClass(errors.message)}`}
          />
          {errors.message && (
            <p className="flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.message}
            </p>
          )}
        </div>

        {/* Nút gửi */}
        <div className="flex justify-end pt-1">
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-blue-700 active:translate-y-px dark:bg-cyan-400 dark:text-zinc-950 dark:hover:bg-cyan-300"
          >
            <Send className="h-4 w-4" />
            Gửi lời nhắn
          </button>
        </div>
      </form>
    </div>
  );
}

export default ContactForm;