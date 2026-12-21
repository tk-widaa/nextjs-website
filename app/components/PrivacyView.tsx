"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import ServiceNav from './ServiceNav';
import SiteFooter from './SiteFooter';
import { useApp } from '../context/AppContext';

export default function PrivacyView() {
  const { language, t, emailAddress, whatsappNumber, whatsappUrl } = useApp();
  const isAr = language === 'ar';

  useEffect(() => {
    document.title = `${t('privacyPolicyTitle')} | ${t('brandName')}`;
  }, [t]);

  const paragraphs = t('privacyPolicyBody')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="w-full bg-background text-foreground font-sans min-h-screen flex flex-col transition-colors duration-200">
      <ServiceNav />
      <main id="main-content" className="flex-grow py-16 md:py-24 px-6 max-w-4xl mx-auto w-full">
        <div className="mb-10 border-primary rtl:border-r-4 rtl:pr-4 ltr:border-l-4 ltr:pl-4">
          <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2">
            {isAr ? 'الشفافية والخصوصية' : 'Transparency & Privacy'}
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">
            {t('privacyPolicyTitle')}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {t('brandName')} - {t('brandSub')}
          </p>
        </div>

        <div className="space-y-6">
          {paragraphs.map((text, idx) => (
            <section
              key={idx}
              className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-soft"
            >
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm md:text-base whitespace-pre-line">
                {text}
              </p>
            </section>
          ))}

          <section className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-soft">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
              {isAr ? 'التواصل معنا' : 'Contact Us'}
            </h2>
            <div className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-300">
              <a href={`mailto:${emailAddress}`} className="text-primary font-bold hover:underline">
                {emailAddress}
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
              >
                {isAr ? `واتساب (${whatsappNumber})` : `WhatsApp (${whatsappNumber})`}
              </a>
            </div>
          </section>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link href="/" className="btn-primary text-sm">
            {isAr ? 'العودة إلى الرئيسية' : 'Back to Home'}
          </Link>
          <Link
            href="/terms"
            className="px-5 py-2.5 rounded-xl border border-gray-300 dark:border-slate-700 text-sm font-bold text-gray-700 dark:text-gray-200 hover:border-primary transition-colors"
          >
            {isAr ? 'الانتقال إلى شروط الاستخدام' : 'View Terms of Use'}
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
