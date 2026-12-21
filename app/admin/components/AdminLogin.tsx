"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { validateAdminIdentifier } from '../../lib/cmsValidation';
import { supabase } from '../../lib/supabase';

interface AdminLoginProps {
  expiredMessage?: string | null;
  onSuccess: (user: { id: string; email: string; display_name?: string }) => void;
}

export default function AdminLogin({ expiredMessage, onSuccess }: AdminLoginProps) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Client-side validation (mirrored strictly on server)
    const validation = validateAdminIdentifier(identifier);
    if (!validation.valid) {
      setError(validation.error || 'اسم المستخدم غير صالح.');
      return;
    }

    if (!password) {
      setError('يرجى إدخال كلمة المرور.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: identifier.trim(), password }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        session?: { access_token: string; refresh_token: string };
        user?: { id: string; email: string; display_name?: string };
      };

      if (!res.ok || !data.ok || !data.session || !data.user) {
        setError(data.error || 'بيانات الدخول غير صحيحة.');
        setSubmitting(false);
        return;
      }

      if (supabase) {
        await supabase.auth.setSession({
          access_token: data.session.access_token,
          refresh_token: data.session.refresh_token,
        });
      }

      onSuccess(data.user);
    } catch {
      setError('تعذر الاتصال بخادم تسجيل الدخول.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6"
      dir="rtl"
    >
      <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-8 shadow-xl">
        <div className="text-center mb-7">
          <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-white border border-gray-200 dark:border-slate-700 flex items-center justify-center overflow-hidden shadow-xs">
            <img src="/icon-192.png" alt="miyar" className="w-11 h-11 object-cover" />
          </div>
          <h1 className="text-2xl font-black text-primary mb-1.5">لوحة إدارة معيار - miyar</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            نظام إدارة المحتوى المتكامل (CMS)
          </p>
        </div>

        {expiredMessage && (
          <div
            role="alert"
            className="mb-4 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs font-bold"
          >
            {expiredMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <div>
            <label
              htmlFor="admin-identifier"
              className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5"
            >
              البريد الإلكتروني أو اسم المستخدم
            </label>
            <input
              id="admin-identifier"
              type="text"
              autoComplete="username"
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
                if (error) setError(null);
              }}
              placeholder="admin@example.com"
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <p className="text-[11px] text-gray-400 mt-1">
              يُسمح بالحروف الإنجليزية والأرقام والنقطة والشرطة السفلية والشرطة العادية فقط.
            </p>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5"
            >
              كلمة المرور
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="••••••••"
                className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 ps-4 pe-11 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                title={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                className="absolute end-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-primary p-1 cursor-pointer"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="text-xs font-bold text-red-600 dark:text-red-300 bg-red-50 dark:bg-red-950/40 p-3 rounded-xl border border-red-200 dark:border-red-900"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full py-3 text-sm font-bold justify-center cursor-pointer disabled:opacity-60"
          >
            {submitting ? 'جاري التحقق والدخول...' : 'تسجيل الدخول'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs font-bold text-primary hover:underline">
            العودة إلى الموقع العام
          </Link>
        </div>
      </div>
    </div>
  );
}
