"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export default function AccessibilityMenu() {
  const { a11y, toggleHighContrast, toggleLargeText, toggleReducedMotion, resetAccessibility, t } = useApp();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const hasActiveA11y = a11y.highContrast || a11y.largeText || a11y.reducedMotion;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={t('a11yButtonLabel')}
        title={t('a11yButtonLabel')}
        className={`relative p-1.5 sm:p-2 rounded-lg border transition-all cursor-pointer shadow-xs ${
          hasActiveA11y || open
            ? 'border-primary bg-primary/10 text-primary'
            : 'border-gray-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/70 text-gray-700 dark:text-gray-200 hover:border-primary dark:hover:border-primary hover:text-primary'
        }`}
      >
        {/* Universal Accessibility SVG Icon */}
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="5" r="2" strokeWidth="2" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 9h14M12 9v6m0 0l-3 6m3-6l3 6" />
        </svg>
        {hasActiveA11y && (
          <span className="absolute -top-1 -end-1 w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-white dark:ring-slate-900" />
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={t('a11yMenuTitle')}
          className="absolute end-0 mt-2 w-72 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 shadow-2xl p-4 z-50 text-start animate-fade-in"
        >
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100 dark:border-slate-800">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">{t('a11yMenuTitle')}</h3>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t('imgClose')}
              className="p-1 rounded-md text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              role="switch"
              aria-checked={a11y.highContrast}
              onClick={toggleHighContrast}
              className={`flex items-center justify-between w-full px-3 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                a11y.highContrast
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 hover:border-primary/60'
              }`}
            >
              <span>{t('a11yHighContrast')}</span>
              <span
                className={`w-8 h-4.5 rounded-full transition-colors flex items-center px-0.5 ${
                  a11y.highContrast ? 'bg-primary justify-end' : 'bg-gray-300 dark:bg-slate-600 justify-start'
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full bg-white shadow-xs" />
              </span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={a11y.largeText}
              onClick={toggleLargeText}
              className={`flex items-center justify-between w-full px-3 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                a11y.largeText
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 hover:border-primary/60'
              }`}
            >
              <span>{t('a11yLargeText')}</span>
              <span
                className={`w-8 h-4.5 rounded-full transition-colors flex items-center px-0.5 ${
                  a11y.largeText ? 'bg-primary justify-end' : 'bg-gray-300 dark:bg-slate-600 justify-start'
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full bg-white shadow-xs" />
              </span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={a11y.reducedMotion}
              onClick={toggleReducedMotion}
              className={`flex items-center justify-between w-full px-3 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                a11y.reducedMotion
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 hover:border-primary/60'
              }`}
            >
              <span>{t('a11yReducedMotion')}</span>
              <span
                className={`w-8 h-4.5 rounded-full transition-colors flex items-center px-0.5 ${
                  a11y.reducedMotion ? 'bg-primary justify-end' : 'bg-gray-300 dark:bg-slate-600 justify-start'
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full bg-white shadow-xs" />
              </span>
            </button>
          </div>

          <p className="mt-3 pt-3 border-t border-gray-100 dark:border-slate-800 text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed">
            {t('a11yKeyboardTip')}
          </p>

          {hasActiveA11y && (
            <button
              type="button"
              onClick={resetAccessibility}
              className="mt-2.5 w-full py-2 rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-xs font-bold text-gray-700 dark:text-gray-200 transition-colors cursor-pointer"
            >
              {t('a11yReset')}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
