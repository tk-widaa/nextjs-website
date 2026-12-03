"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import ServiceNav from './ServiceNav';
import SiteFooter from './SiteFooter';
import { useApp } from '../context/AppContext';

export default function NotFoundView() {
  const { language } = useApp();
  const isAr = language === 'ar';

  useEffect(() => {
    document.title = isAr ? '404 | الصفحة غير موجودة - معيار' : '404 | Page Not Found - miyar';
  }, [isAr]);

  return (
    <div className="w-full bg-background text-foreground font-sans min-h-screen flex flex-col transition-colors duration-200">
      <ServiceNav />

      <main id="main-content" className="flex-grow flex items-center justify-center px-6 py-20">
        <div className="max-w-xl w-full text-center bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-8 md:p-12 shadow-soft relative overflow-hidden">
          {/* Subtle Blueprint Background */}
          <svg
            aria-hidden="true"
            className="absolute -top-10 -end-10 w-48 h-48 text-primary/5 pointer-events-none"
            viewBox="0 0 120 120"
            fill="none"
          >
            <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
            <circle cx="60" cy="60" r="26" stroke="currentColor" strokeWidth="2" />
            <path d="M60 8V112M8 60H112" stroke="currentColor" strokeWidth="1.5" />
          </svg>

          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 text-primary mb-6">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>

            <p className="text-6xl md:text-7xl font-black text-primary tracking-tight mb-3">404</p>

            <h1 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white mb-4">
              {isAr ? 'الصفحة غير موجودة' : 'Page Not Found'}
            </h1>

            <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed mb-8">
              {isAr
                ? 'عذراً، المسار الذي تحاول الوصول إليه غير متوفر أو تم نقله. يمكنك العودة إلى الصفحة الرئيسية أو استعراض خدمات معيار.'
                : 'Sorry, the page you are looking for does not exist or has been moved. You can return home or browse miyar services.'}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/" className="btn-primary px-6 py-3 text-sm justify-center">
                {isAr ? 'العودة إلى الرئيسية' : 'Return Home'}
              </Link>
              <Link
                href="/#services"
                className="px-6 py-3 rounded-xl border border-gray-300 dark:border-slate-700 text-sm font-bold text-gray-700 dark:text-gray-200 hover:border-primary hover:text-primary transition-colors"
              >
                {isAr ? 'استعراض الخدمات' : 'Browse Services'}
              </Link>
              <Link
                href="/#contact"
                className="px-6 py-3 rounded-xl border border-gray-300 dark:border-slate-700 text-sm font-bold text-gray-700 dark:text-gray-200 hover:border-primary hover:text-primary transition-colors"
              >
                {isAr ? 'تواصل معنا' : 'Contact Us'}
              </Link>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
