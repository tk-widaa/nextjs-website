"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import ServiceNav from './ServiceNav';
import SiteFooter from './SiteFooter';
import { useApp } from '../context/AppContext';

export default function TermsView() {
  const { language } = useApp();
  const isAr = language === 'ar';

  useEffect(() => {
    document.title = isAr ? 'شروط الاستخدام | معيار' : 'Terms of Use | miyar';
  }, [isAr]);

  const sections = isAr
    ? [
        {
          title: '1. نطاق الحاسبات والأدوات الهندسية',
          body: 'الحاسبات السريعة الموجودة في الموقع (مثل حاسبة أحمال التكييف وحاسبة طفايات الحريق) مخصصة للتقدير الأولي والإرشادي فقط، ولا تغني عن الدراسة الهندسية التفصيلية والمراجعة الموقعية المعتمدة حسب الأكواد الهندسية (ASHRAE, NFPA).',
        },
        {
          title: '2. تقديم الطلبات والاستشارات',
          body: 'طلب الخدمة عبر الموقع أو عبر واتساب يمثل طلباً مبدئياً للتواصل وتحديد نطاق العمل، وتخضع جميع المشاريع الهندسية والبرمجية لعرض فني ومالي رسمي يتفق عليه الطرفان قبل التنفيذ.',
        },
        {
          title: '3. حقوق الملكية الفكرية',
          body: 'جميع التصاميم الهندسية والنماذج التوضيحية والشعار والمحتوى النصي والبرمجي في هذا الموقع مملوك لمؤسسة معيار (miyar). يُسمح بتحميل الصور التوضيحية للمراجعة والاطلاع الشخصي أو التجاري الخاص بطلب الخدمات، ولا يجوز إعادة نشرها تجارياً دون إذن خطي.',
        },
        {
          title: '4. تحديث الشروط',
          body: 'تحتفظ مؤسسة معيار بحق تحديث شروط الاستخدام أو سياسة الخصوصية عند الحاجة بما يواكب تطوير الخدمات والمعايير التقنية.',
        },
      ]
    : [
        {
          title: '1. Scope of Engineering Calculators',
          body: 'The quick estimation tools on this site (HVAC Load Calculator and Fire Extinguisher Estimator) provide preliminary estimates only and do not substitute formal engineering design, load audits, or code compliance checks (ASHRAE, NFPA).',
        },
        {
          title: '2. Service Requests & Project Agreements',
          body: 'Submitting a service inquiry via WhatsApp or Email initiates an exploratory consultation. All engineering and software development deliveries are governed by a formal scope and commercial agreement.',
        },
        {
          title: '3. Intellectual Property',
          body: 'All brand identity assets, copy, engineering descriptions, and software mockups on this site belong to miyar. Downloaded preview images are intended for reference and project evaluation and may not be redistributed commercially without consent.',
        },
        {
          title: '4. Policy Updates',
          body: 'miyar reserves the right to revise these Terms of Use as services evolve.',
        },
      ];

  return (
    <div className="w-full bg-background text-foreground font-sans min-h-screen flex flex-col transition-colors duration-200">
      <ServiceNav />
      <main id="main-content" className="flex-grow py-16 md:py-24 px-6 max-w-4xl mx-auto w-full">
        <div className="mb-10 border-primary rtl:border-r-4 rtl:pr-4 ltr:border-l-4 ltr:pl-4">
          <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2">
            {isAr ? 'الضوابط القانونية والفنية' : 'Legal & Technical Guidelines'}
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white">
            {isAr ? 'شروط الاستخدام' : 'Terms of Use'}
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
            href="/privacy"
            className="px-5 py-2.5 rounded-xl border border-gray-300 dark:border-slate-700 text-sm font-bold text-gray-700 dark:text-gray-200 hover:border-primary transition-colors"
          >
            {isAr ? 'الانتقال إلى سياسة الخصوصية' : 'View Privacy Policy'}
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
