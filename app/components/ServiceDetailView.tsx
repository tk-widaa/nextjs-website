"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import ServiceNav from './ServiceNav';
import SiteFooter from './SiteFooter';
import InteractiveImage from './InteractiveImage';
import { useApp } from '../context/AppContext';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface ServiceFeature {
  title: BilingualText;
  description: BilingualText;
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
}: {
  data: ServicePageData;
  sectionKey?: string;
}) {
  const { language } = useApp();
  const isAr = language === 'ar';

  useEffect(() => {
    document.title = isAr ? data.docTitle.ar : data.docTitle.en;
  }, [isAr, data.docTitle.ar, data.docTitle.en]);

  return (
    <div className="w-full bg-background text-foreground font-sans min-h-screen flex flex-col transition-colors duration-200">
      <ServiceNav />

      <main id="main-content" className="flex-grow">
        <header className="relative bg-[#071a38] text-white py-16 md:py-20 px-5 sm:px-6 md:px-10 text-center border-b border-white/10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a2554]/60 via-transparent to-[#071a38]/80 pointer-events-none" />
          <div className="relative z-10 max-w-4xl mx-auto">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sky-200 text-xs font-bold mb-5 shadow-sm">
              {isAr ? data.badge.ar : data.badge.en}
            </span>
            <h1 className="text-3xl md:text-5xl font-black mb-5 text-white tracking-tight leading-tight">
              {isAr ? data.headerTitle.ar : data.headerTitle.en}
            </h1>
            <p className="text-base md:text-xl text-blue-100/85 max-w-2xl mx-auto leading-relaxed">
              {isAr ? data.headerSubtitle.ar : data.headerSubtitle.en}
            </p>
          </div>
        </header>

        {data.features.map((feature, idx) => (
          <section
            key={idx}
            className={`border-b border-slate-200/70 dark:border-slate-800/80 ${feature.reverse
                ? 'bg-slate-50/75 dark:bg-slate-950/65 backdrop-blur-[2px]'
                : 'bg-white/60 dark:bg-slate-900/45 backdrop-blur-[2px]'
              }`}
          >
            <div
              className={`flex flex-col ${feature.reverse ? 'md:flex-row-reverse' : 'md:flex-row'
                } gap-10 md:gap-12 items-center py-16 md:py-20 px-5 sm:px-6 md:px-10 max-w-7xl mx-auto`}
            >
              <div className={feature.images.length > 0 ? 'w-full md:w-1/2' : 'w-full max-w-3xl mx-auto'}>
                <h2 className="text-2xl md:text-3xl font-black mb-5 rtl:border-r-4 rtl:pr-4 ltr:border-l-4 ltr:pl-4 border-primary text-slate-900 dark:text-white tracking-tight leading-snug">
                  {isAr ? feature.title.ar : feature.title.en}
                </h2>
                <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-8">
                  {isAr ? feature.description.ar : feature.description.en}
                </p>
                {feature.points && feature.points.length > 0 && (
                  <ul className="mt-6 space-y-3">
                    {feature.points.map((point, pointIdx) => (
                      <li
                        key={pointIdx}
                        className="flex items-start gap-2.5 text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed"
                      >
                        <svg
                          className="w-5 h-5 text-primary shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2.5"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span>{isAr ? point.ar : point.en}</span>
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
                      className={`relative h-[260px] md:h-[360px] rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-slate-800 ${imgIdx % 2 === 1 ? 'mt-6 md:mt-10' : ''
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
              ) : feature.images.length > 2 ? (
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
              ) : null}
            </div>
          </section>
        ))}

        <div className="text-center py-18 md:py-20 bg-white/85 dark:bg-slate-900/80 backdrop-blur-[2px] border-t border-slate-200/70 dark:border-slate-800 px-6">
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
