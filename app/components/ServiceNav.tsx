"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '../context/AppContext';
import AccessibilityMenu from './AccessibilityMenu';

export default function ServiceNav() {
  const { language, theme, toggleLanguage, toggleTheme, t, settings, whatsappUrl, mailtoUrl } = useApp();
  const isAr = language === 'ar';
  const logoSrc = settings.logo_url || '/miyar-logo.jpg';

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-white focus:font-bold focus:shadow-lg"
      >
        {t('skipToContent')}
      </a>

      <header className="sticky top-0 left-0 w-full z-50 shadow-xs transition-colors duration-200">
        {/* Top Utility Strip (Desktop) */}
        <div className="hidden md:block bg-[#0a1f44] text-blue-100 text-xs py-1.5 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold">
              <svg className="w-3.5 h-3.5 text-sky-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>
                {isAr ? 'السودان | معاً نبني مستقبلاً هندسياً أفضل' : 'Sudan | Building a Smarter Engineering Future'}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                aria-label="WhatsApp"
              >
                WhatsApp
              </a>
              <span className="text-white/30">|</span>
              <a
                href={mailtoUrl()}
                className="hover:text-white transition-colors"
                aria-label="Email"
              >
                {t('contactEmailAddress')}
              </a>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <nav className="h-[72px] flex items-center bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-gray-200/80 dark:border-slate-800">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-10 flex justify-between items-center">
            {/* Brand Logo & Name */}
            <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-85 group">
              <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 bg-white ring-2 ring-primary/20 group-hover:ring-primary shadow-sm transition-all">
                <Image
                  src={logoSrc}
                  alt={t('brandName')}
                  fill
                  sizes="40px"
                  className="object-cover"
                  priority
                />
              </div>
              <span className="text-2xl md:text-[26px] font-black text-primary tracking-tight leading-none">
                {t('brandName')}
              </span>
            </Link>

            {/* Nav Links */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              <Link href="/" className="px-3 py-1.5 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-primary hover:bg-gray-100/70 dark:hover:bg-slate-800/70 transition-all">
                {t('navHome')}
              </Link>
              <Link href="/#services" className="px-3 py-1.5 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-primary hover:bg-gray-100/70 dark:hover:bg-slate-800/70 transition-all">
                {t('navServices')}
              </Link>
              <Link href="/#tools" className="px-3 py-1.5 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-primary hover:bg-gray-100/70 dark:hover:bg-slate-800/70 transition-all">
                {t('navTools')}
              </Link>
              <Link href="/#portfolio" className="px-3 py-1.5 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-primary hover:bg-gray-100/70 dark:hover:bg-slate-800/70 transition-all">
                {t('navPortfolio')}
              </Link>
              <Link href="/#contact" className="px-3 py-1.5 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-primary hover:bg-gray-100/70 dark:hover:bg-slate-800/70 transition-all">
                {t('navContact')}
              </Link>
            </div>

            {/* Action Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-lg border border-gray-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/70 text-xs font-bold text-gray-700 dark:text-gray-200 hover:border-primary hover:text-primary transition-all cursor-pointer shadow-xs"
                aria-label={isAr ? 'Switch to English' : 'التحويل إلى العربية'}
                title={isAr ? 'Switch to English' : 'التحويل إلى العربية'}
              >
                <svg className="hidden md:block w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
                <span>{isAr ? 'English' : 'العربية'}</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="p-2 rounded-lg border border-gray-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/70 text-gray-700 dark:text-gray-200 hover:border-primary hover:text-primary transition-all cursor-pointer shadow-xs"
                aria-label={theme === 'light' ? t('switchThemeDark') : t('switchThemeLight')}
                title={theme === 'light' ? t('switchThemeDark') : t('switchThemeLight')}
              >
                {theme === 'light' ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                )}
              </button>

              <AccessibilityMenu />

              <Link
                href="/#contact"
                className="btn-primary text-xs font-bold py-2 px-3 sm:px-4 shadow-sm"
              >
                {t('navRequestService')}
              </Link>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
