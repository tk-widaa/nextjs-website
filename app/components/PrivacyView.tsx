"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import ServiceNav from './ServiceNav';
import SiteFooter from './SiteFooter';
import { useApp } from '../context/AppContext';

export default function PrivacyView() {
  const { language } = useApp();
  const isAr = language === 'ar';

  useEffect(() => {
    document.title = isAr ? 'سياسة الخصوصية | معيار' : 'Privacy Policy | miyar';
  }, [isAr]);

  const sections = isAr
    ? [
        {
          title: '1. المعلومات التي نتعامل معها',
          body: 'نحن في مؤسسة معيار (miyar) نحترم خصوصيتك بالكامل. لا يجمع هذا الموقع بيانات شخصية تلقائية أو حسابات مستخدمين. المعلومات التي ترسلها عبر نموذج طلب الخدمة يتم توجيهها مباشرة بإرادتك عبر تطبيق واتساب أو تطبيق البريد الإلكتروني الخاص بك.',
        },
        {
          title: '2. التفضيلات المحفوظة محلياً (Local Storage)',
          body: 'يستخدم الموقع ذاكرة المتصفح المحلية فقط لحفظ تفضيلات العرض الخاصة بك مثل اللغة (العربية أو الإنجليزية)، وضع الإضاءة (الفاتح أو الداكن)، وإعدادات تسهيل الوصول (التباين العالي وتكبير الخط). هذه البيانات تبقى داخل جهازك ولا تُرسل إلى خوادم خارجية.',
        },
        {
          title: '3. التحليلات والأداء',
          body: 'قد نستخدم إحصائيات أداء مجهولة المصدر (مثل Vercel Analytics) لقياس سرعة الموقع وتحسين تجربة التصفح دون تتبع هويتك الشخصية أو بيع أي بيانات لأطراف ثالثة.',
        },
        {
          title: '4. التواصل معنا',
          body: 'إذا كانت لديك أي استفسارات حول سياسة الخصوصية أو إدارة بيانات التواصل، يمكنك مراسلتنا مباشرة عبر البريد الإلكتروني hamzaelzain.eng@gmail.com أو عبر واتساب.',
        },
      ]
    : [
        {
          title: '1. Information We Handle',
          body: 'At miyar, we fully respect your privacy. This website does not require user accounts or automatically harvest personal profiles. Details you enter into the service request form are transmitted directly by you via your chosen WhatsApp or email client.',
        },
        {
          title: '2. Local Browser Preferences',
          body: 'We store display preferences locally in your browser (localStorage), including selected language (Arabic/English), color theme (Light/Dark), and accessibility settings (High Contrast, Larger Text, Reduced Motion). These preferences remain on your device.',
        },
        {
          title: '3. Privacy-Focused Analytics',
          body: 'We may use aggregated, privacy-preserving performance metrics (such as Vercel Analytics) to monitor site reliability and loading speed without tracking personal identities or sharing data with third parties.',
        },
        {
          title: '4. Contact Us',
          body: 'For any privacy inquiries, please contact us directly at hamzaelzain.eng@gmail.com or via our official WhatsApp line.',
        },
      ];

  return (
    <div className="w-full bg-background text-foreground font-sans min-h-screen flex flex-col transition-colors duration-200">
      <ServiceNav />
      <main id="main-content" className="flex-grow py-16 md:py-24 px-6 max-w-4xl mx-auto w-full">
        <div className="mb-10 border-primary rtl:border-r-4 rtl:pr-4 ltr:border-l-4 ltr:pl-4">
          <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2">
            {isAr ? 'الشفافية والخصوصية' : 'Transparency & Privacy'}
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">
            {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {isAr ? 'مؤسسة معيار للحلول الهندسية والبرمجية (miyar)' : 'miyar Engineering & Software Solutions'}
          </p>
        </div>

        <div className="space-y-6">
          {sections.map((sec, idx) => (
            <section
              key={idx}
              className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-soft"
            >
              <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-3">
                {sec.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm md:text-base">
                {sec.body}
              </p>
            </section>
          ))}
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
