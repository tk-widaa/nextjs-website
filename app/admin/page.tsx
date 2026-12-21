"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

interface AdminUserInfo {
  id: string;
  email: string;
  display_name?: string;
}

export default function AdminPage() {
  const [checking, setChecking] = useState(true);
  const [user, setUser] = useState<AdminUserInfo | null>(null);
  const [expiredMessage, setExpiredMessage] = useState<string | null>(null);

  const handleLogout = useCallback(async (expiredMsg?: string) => {
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' });
    } catch {
      // Ignore network errors during logout
    }
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    if (expiredMsg) {
      setExpiredMessage(expiredMsg);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const verify = async () => {
      if (!supabase) {
        setChecking(false);
        return;
      }

      try {
        // Server-side 15-minute inactivity verification
        const res = await fetch('/api/admin/auth/session', { method: 'GET' });
        if (!res.ok) {
          const data = (await res.json().catch(() => ({}))) as {
            expired?: boolean;
            error?: string;
          };
          if (data.expired && active) {
            setExpiredMessage(data.error || 'انتهت الجلسة بسبب عدم النشاط لمدة 15 دقيقة.');
          }
          await supabase.auth.signOut();
          if (active) {
            setUser(null);
            setChecking(false);
          }
          return;
        }

        const serverSession = (await res.json()) as {
          authenticated?: boolean;
          userId?: string;
          email?: string;
        };

        const { data: sbData } = await supabase.auth.getSession();
        if (active && serverSession.authenticated && sbData.session?.user) {
          setUser({
            id: sbData.session.user.id,
            email: sbData.session.user.email || serverSession.email || '',
            display_name:
              (sbData.session.user.user_metadata?.display_name as string | undefined) || '',
          });
        } else if (active) {
          setUser(null);
        }
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setChecking(false);
      }
    };

    verify();
    return () => {
      active = false;
    };
  }, []);

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6" dir="rtl">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900 rounded-2xl p-8 text-center shadow-lg">
          <h1 className="text-xl font-bold text-red-600 mb-3">إعدادات Supabase غير مكتملة</h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
            يرجى التأكد من وجود NEXT_PUBLIC_SUPABASE_URL و NEXT_PUBLIC_SUPABASE_ANON_KEY في متغيرات البيئة.
          </p>
          <Link href="/" className="btn-primary inline-block px-6 py-2.5 text-sm">
            العودة للموقع
          </Link>
        </div>
      </div>
    );
  }

  if (checking) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6" dir="rtl">
        <p className="text-sm font-bold text-gray-600 dark:text-gray-300">
          جاري التحقق من أمان الجلسة...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <AdminLogin
        expiredMessage={expiredMessage}
        onSuccess={(u) => {
          setExpiredMessage(null);
          setUser(u);
        }}
      />
    );
  }

  return <AdminDashboard user={user} onLogout={handleLogout} />;
}
