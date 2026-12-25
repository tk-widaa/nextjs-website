
"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import ServiceNav from './ServiceNav';
import SiteFooter from './SiteFooter';
import InteractiveImage from './InteractiveImage';
import { useApp } from '../context/AppContext';
import { fetchSiteItemsBySection, SiteItem } from '../lib/supabase';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface ServiceFeature {
  title: BilingualText;
  description: BilingualText;

  // قائمة النقاط الاختيارية
  points?: BilingualText[];

  images: Array<{
    src: string;
    alt: BilingualText;
  }>;
  reverse?: boolean;
}

export interface ServicePageData {
  docTitle: BilingualText;
  badge: BilingualText;
  headerTitle: BilingualText;
  headerSubtitle: BilingualText;
  ctaText: BilingualText;
  features: ServiceFeature[];
}

export default function ServiceDetailView({
  data,
  sectionKey,
}: {
  data: ServicePageData;
  sectionKey?: string;
}) {
  const { language } = useApp();
  const isAr = language === 'ar';
  const [dbFeatures, setDbFeatures] = useState<SiteItem[]>([]);

  useEffect(() => {
    document.title = isAr ? data.docTitle.ar : data.docTitle.en;
  }, [isAr, data.docTitle.ar, data.docTitle.en]);

  useEffect(() => {
    if (!sectionKey) return;
    let active = true;
    fetchSiteItemsBySection(sectionKey).then((rows) => {
      if (active) setDbFeatures(rows);
    });
    return () => {
      active = false;
    };
  }, [sectionKey]);

  return (
    <div className="w-full bg-background text-foreground font-sans min-h-screen flex flex-col transition-colors duration-200">
      <ServiceNav />

      <main id="main-content">
        <header className="bg-blue-50/50 dark:bg-slate-900 py-16 px-6 text-center border-b border-gray-100 dark:border-slate-800">
          <span className="inline-block px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-4">
            {isAr ? data.badge.ar : data.badge.en}
          </span>

          <h1 className="text-3xl md:text-5xl font-black mb-4 text-gray-900 dark:text-white">
            {isAr ? data.headerTitle.ar : data.headerTitle.en}
          </h1>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {isAr ? data.headerSubtitle.ar : data.headerSubtitle.en}
          </p>
        </header>

        {dbFeatures.length > 0
          ? dbFeatures.map((item, idx) => {
              const isReverse = idx % 2 === 1;

              return (
                <section
                  key={item.id}
                  className={`border-b border-gray-100 dark:border-slate-800 ${
                    isReverse ? 'bg-gray-50/50 dark:bg-slate-950/40' : ''
                  }`}
                >
                  <div
                    className={`flex flex-col ${
                      isReverse ? 'md:flex-row-reverse' : 'md:flex-row'
                    } gap-10 items-center py-20 px-6 max-w-7xl mx-auto`}
                  >
                    <div className={item.image_url ? 'w-full md:w-1/2' : 'w-full max-w-3xl mx-auto'}>
                      <h2 className="text-2xl md:text-3xl font-bold mb-6 rtl:border-r-4 rtl:pr-4 ltr:border-l-4 ltr:pl-4 border-primary text-gray-900 dark:text-white">
                        {item.title}
                      </h2>

                      {item.description && (
                        <p className="text-base md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>

                    {item.image_url && (
                      <div className="w-full md:w-1/2 relative h-[340px] md:h-[460px] rounded-2xl overflow-hidden shadow-xl border border-gray-100 dark:border-slate-800">
                        <InteractiveImage
                          src={item.image_url}
                          alt={item.title}
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    )}
                  </div>
                </section>
              );
            })
          : data.features.map((feature, idx) => (
              <section
                key={idx}
                className={`border-b border-gray-100 dark:border-slate-800 ${
                  feature.reverse ? 'bg-gray-50/50 dark:bg-slate-950/40' : ''
                }`}
              >
                <div
                  className={`flex flex-col ${
                    feature.reverse ? 'md:flex-row-reverse' : 'md:flex-row'
                  } gap-10 items-center py-20 px-6 max-w-7xl mx-auto`}
                >
                  <div className="w-full md:w-1/2">
                    <h2 className="text-2xl md:text-3xl font-bold mb-6 rtl:border-r-4 rtl:pr-4 ltr:border-l-4 ltr:pl-4 border-primary text-gray-900 dark:text-white">
                      {isAr ? feature.title.ar : feature.title.en}
                    </h2>

                    <p className="text-base md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                      {isAr ? feature.description.ar : feature.description.en}
                    </p>

                    {/* قائمة النقاط بعلامات الصح */}
                    {feature.points && feature.points.length > 0 && (
                      <ul className="mt-6 flex flex-col gap-4">
                        {feature.points.map((point, pointIdx) => (
                          <li
                            key={pointIdx}
                            className="flex items-start gap-3 text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed"
                          >
                            <span className="mt-0.5 flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 font-bold text-sm">
                              ✓
                            </span>

                            <span>
                              {isAr ? point.ar : point.en}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {feature.images.length === 1 ? (
                    <div className="w-full md:w-1/2 relative h-[340px] md:h-[460px] rounded-2xl overflow-hidden shadow-xl border border-gray-100 dark:border-slate-800">
                      <InteractiveImage
                        src={feature.images[0].src}
                        alt={isAr ? feature.images[0].alt.ar : feature.images[0].alt.en}
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  ) : feature.images.length === 2 ? (
                    <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
                      {feature.images.map((img, imgIdx) => (
                        <div
                          key={imgIdx}
                          className={`relative h-[260px] md:h-[360px] rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-slate-800 ${
                            imgIdx % 2 === 1 ? 'mt-6 md:mt-10' : ''
                          }`}
                        >
                          <InteractiveImage
                            src={img.src}
                            alt={isAr ? img.alt.ar : img.alt.en}
                            sizes="(max-width: 768px) 50vw, 25vw"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="w-full md:w-1/2 grid grid-cols-2 gap-3.5 md:gap-4">
                      {feature.images.map((img, imgIdx) => (
                        <div
                          key={imgIdx}
                          className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800"
                        >
                          <InteractiveImage
                            src={img.src}
                            alt={isAr ? img.alt.ar : img.alt.en}
                            sizes="(max-width: 768px) 50vw, 25vw"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            ))}

        <div className="text-center py-20 bg-white dark:bg-slate-900 px-6">
          <Link
            href="/#contact"
            className="btn-primary text-lg md:text-xl px-10 py-4 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all inline-block"
          >
            {isAr ? data.ctaText.ar : data.ctaText.en}
          </Link>

          <Link
            href="/#services"
            className="block mt-6 text-primary font-bold hover:underline transition-all"
          >
            {isAr ? 'العودة لقائمة الخدمات ←' : '← Back to Services'}
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
