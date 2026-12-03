"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useApp } from '../context/AppContext';

interface InteractiveImageProps {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  containerClassName?: string;
  downloadFileName?: string;
  priority?: boolean;
}

export default function InteractiveImage({
  src,
  alt,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className = 'object-cover group-hover:scale-105 transition-transform duration-500',
  containerClassName = 'relative w-full h-full',
  downloadFileName,
  priority = false,
}: InteractiveImageProps) {
  const { t } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const resolvedFileName = downloadFileName || src.split('/').pop() || 'miyar-image';

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const response = await fetch(src);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = resolvedFileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(blobUrl);
    } catch {
      window.open(src, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <>
      <div className={`${containerClassName} group`}>
        <Image
          src={src}
          alt={alt}
          fill
          loading={priority ? 'eager' : 'lazy'}
          priority={priority}
          sizes={sizes}
          className={className}
        />

        {/* Clickable full-card preview trigger */}
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`${t('imgOpenPreview')}: ${alt}`}
          className="absolute inset-0 z-10 w-full h-full cursor-zoom-in bg-transparent focus-visible:outline-primary"
        />

        {/* Subtle on-hover / focus-within controls for Open & Download */}
        <div className="absolute bottom-3 start-3 z-20 flex items-center gap-2 opacity-90 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity duration-200">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={t('imgOpenPreview')}
            title={t('imgOpenPreview')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-primary text-white text-xs font-bold backdrop-blur-sm shadow-md transition-colors cursor-pointer"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            aria-label={t('imgDownload')}
            title={t('imgDownload')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-emerald-600 text-white text-xs font-bold backdrop-blur-sm shadow-md transition-colors cursor-pointer"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-8 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-slate-700 flex flex-col"
          >
            {/* Modal Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-950">
              <p className="text-sm font-bold text-gray-800 dark:text-gray-100 truncate max-w-md">
                {alt}
              </p>
              <div className="flex items-center gap-2">
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-gray-700 dark:text-gray-200 hover:border-primary hover:text-primary transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  <span>{t('imgOpenTab')}</span>
                </a>

                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
                  </svg>
                  <span>{t('imgDownload')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label={t('imgClose')}
                  className="p-1.5 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:text-red-500 transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Full-Resolution Image Container */}
            <div className="relative w-full h-[65vh] md:h-[75vh] bg-slate-100 dark:bg-slate-950">
              <Image
                src={src}
                alt={alt}
                fill
                sizes="100vw"
                quality={95}
                className="object-contain p-2 md:p-4"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
