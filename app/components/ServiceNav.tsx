"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '../context/AppContext';
import AccessibilityMenu from './AccessibilityMenu';

export default function ServiceNav() {
  const { language, theme, toggleLanguage, toggleTheme, t, settings } = useApp();
  const isAr = language === 'ar';

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-white focus:font-bold focus:shadow-lg"
      >
        {t('skipToContent')}
      </a>

      <nav className="p-4 md:px-10 border-b border-gray-100 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 sticky top-0 z-50 shadow-xs backdrop-blur-md flex justify-between items-center transition-colors duration-200">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 text-2xl font-bold text-primary transition-opacity hover:opacity-80">
          <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 bg-white ring-1 ring-primary/20">
            <Image
              src={settings.logo_url || "/icon-192.png"}
              alt={t('brandName')}
              fill
              sizes="32px"
              className="object-cover"
              priority
            />
          </div>
          <span className="font-black">{t('brandName')}</span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex gap-6 text-sm font-semibold text-gray-700 dark:text-gray-200">
          <Link href="/" className="hover:text-primary transition-colors">{t('navHome')}</Link>
          <Link href="/#services" className="hover:text-primary transition-colors">{t('navServices')}</Link>
          <Link href="/#tools" className="hover:text-primary transition-colors">{t('navTools')}</Link>
          <Link href="/#portfolio" className="hover:text-primary transition-colors">{t('navPortfolio')}</Link>
          <Link href="/#contact" className="hover:text-primary transition-colors">{t('navContact')}</Link>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-slate-700 text-xs font-bold text-gray-700 dark:text-gray-200 hover:border-primary transition-all cursor-pointer"
            aria-label={isAr ? 'Switch to English' : 'التحويل إلى العربية'}
            title={isAr ? 'Switch to English' : 'التحويل إلى العربية'}
          >
            <span>{isAr ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="p-1.5 rounded-lg border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 hover:border-primary transition-all cursor-pointer"
            aria-label={theme === 'light' ? t('switchThemeDark') : t('switchThemeLight')}
            title={theme === 'light' ? t('switchThemeDark') : t('switchThemeLight')}
          >
            {theme === 'light' ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            )}
          </button>

          <AccessibilityMenu />

          <Link
            href="/#contact"
            className="btn-primary text-xs py-2 px-3 sm:px-4 shadow-sm"
          >
            {t('navRequestService')}
          </Link>
        </div>
      </nav>
    </>
  );
}
