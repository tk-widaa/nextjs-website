"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from './context/AppContext';
import AccessibilityMenu from './components/AccessibilityMenu';
import { ServiceIcon, ServiceBgSvg } from './components/ServiceIcon';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function Home() {
  const {
    language,
    theme,
    toggleLanguage,
    toggleTheme,
    t,
    settings,
    contacts,
    services,
    tools,
    whatsappUrl,
    mailtoUrl,
  } = useApp();
  const isAr = language === 'ar';

  // Mobile Menu State
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // PWA Install State (for Mobile Drawer)
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallHint, setShowInstallHint] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  // Scroll & UI States
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Dynamic Engineering Tools State (keyed by tool.id)
  const [toolInputs, setToolInputs] = useState<Record<string, string>>({});
  const [toolResults, setToolResults] = useState<Record<string, number | null>>({});
  const [toolErrors, setToolErrors] = useState<Record<string, boolean>>({});

  // Contact Form State
  const [clientName, setClientName] = useState('');
  const [clientService, setClientService] = useState('');
  const [clientDetails, setClientDetails] = useState('');
  const [sendMethod, setSendMethod] = useState<'whatsapp' | 'gmail'>('whatsapp');
  const [formFeedback, setFormFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  useEffect(() => {
    document.title = isAr ? settings.seo_title_ar : settings.seo_title_en;
  }, [isAr, settings.seo_title_ar, settings.seo_title_en]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (typeof window !== 'undefined' && window.matchMedia('(display-mode: standalone)').matches) {
      queueMicrotask(() => {
        if (!cancelled) setIsInstalled(true);
      });
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setIsInstalled(true);
      setShowInstallHint(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      cancelled = true;
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallApp = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
        setIsInstalled(true);
        setIsMenuOpen(false);
      }
      return;
    }
    setShowInstallHint((prev) => !prev);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 30);

      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrollPercent = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      setScrollProgress(scrollPercent);

      setShowBackToTop(scrollY > 350);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCalculateTool = (toolId: string, divisor: number, mode: string) => {
    const raw = toolInputs[toolId] ?? '';
    const num = Number(raw);
    if (!raw || Number.isNaN(num) || num <= 0 || divisor <= 0) {
      setToolErrors((prev) => ({ ...prev, [toolId]: true }));
      setToolResults((prev) => ({ ...prev, [toolId]: null }));
      return;
    }

    const result =
      mode === 'divide_ceil' ? Math.ceil(num / divisor) : Number((num / divisor).toFixed(1));
    setToolErrors((prev) => ({ ...prev, [toolId]: false }));
    setToolResults((prev) => ({ ...prev, [toolId]: result }));
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (!clientName.trim() || !clientService.trim() || !clientDetails.trim()) {
      setFormFeedback({ type: 'error', text: t('orderFormValidationError') });
      return;
    }

    setFormFeedback({ type: 'success', text: t('orderFormSuccessNotice') });

    const message = isAr
      ? `السلام عليكم، أود طلب خدمة من ${settings.brand_name_ar}:\n\n[اسم العميل]: ${clientName.trim()}\n[نوع الخدمة]: ${clientService}\n[التفاصيل]: ${clientDetails}`
      : `Hello ${settings.brand_name_en}, I would like to request a service:\n\n[Client Name]: ${clientName.trim()}\n[Service Type]: ${clientService}\n[Details]: ${clientDetails}`;

    if (sendMethod === 'whatsapp') {
      window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
    } else {
      const subject = isAr
        ? `طلب خدمة جديدة - ${clientName.trim()} | ${settings.brand_name_ar}`
        : `New Service Request - ${clientName.trim()} | ${settings.brand_name_en}`;
      window.location.href = mailtoUrl(subject, message);
    }
  };

  const visibleContacts = contacts.filter((c) => c.is_visible);
  const socialLinks = visibleContacts.filter((c) => c.type === 'social' && c.url);
  const logoSrc = settings.logo_url || '/icon-192.png';
  const heroBgSrc = settings.hero_image_url || '/paper.webp';

  return (
    <div className="w-full bg-transparent text-foreground font-sans relative selection:bg-primary/20 transition-colors duration-200">
      {/* Keyboard Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-white focus:font-bold focus:shadow-lg"
      >
        {t('skipToContent')}
      </a>

      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-primary z-60 transition-all duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Top Navigation Bar - Fixed with Dark Navy Utility Strip */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-200 ${isScrolled
            ? 'shadow-md'
            : 'shadow-xs'
          }`}
      >
        {/* Top Utility Strip (Desktop) */}
        <div className="hidden md:block bg-[#0a1f44] text-blue-100 text-xs py-1.5 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold">
              <svg className="w-3.5 h-3.5 text-sky-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        <div className="h-[72px] flex items-center bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-gray-200/80 dark:border-slate-800">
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

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              <Link href="#about" className="px-3 py-1.5 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-primary hover:bg-gray-100/70 dark:hover:bg-slate-800/70 transition-all">
                {t('navAbout')}
              </Link>
              <Link href="#services" className="px-3 py-1.5 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-primary hover:bg-gray-100/70 dark:hover:bg-slate-800/70 transition-all">
                {t('navServices')}
              </Link>
              <Link href="#tools" className="px-3 py-1.5 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-primary hover:bg-gray-100/70 dark:hover:bg-slate-800/70 transition-all">
                {t('navTools')}
              </Link>
              <Link href="#portfolio" className="px-3 py-1.5 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-primary hover:bg-gray-100/70 dark:hover:bg-slate-800/70 transition-all">
                {t('navPortfolio')}
              </Link>
              <Link href="#contact" className="px-3 py-1.5 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-primary hover:bg-gray-100/70 dark:hover:bg-slate-800/70 transition-all">
                {t('navContact')}
              </Link>
            </nav>

            {/* Desktop Controls */}
            <div className="hidden md:flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/70 text-xs font-bold text-gray-700 dark:text-gray-200 hover:border-primary hover:text-primary transition-all cursor-pointer shadow-xs"
                title={isAr ? 'Switch to English' : 'التحويل إلى العربية'}
                aria-label="Toggle language"
              >
                <svg className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
                <span>{isAr ? 'English' : 'العربية'}</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="p-2 rounded-lg border border-gray-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/70 text-gray-700 dark:text-gray-200 hover:border-primary hover:text-primary transition-all cursor-pointer shadow-xs"
                title={theme === 'light' ? t('switchThemeDark') : t('switchThemeLight')}
                aria-label="Toggle theme"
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

              <Link href="#contact" className="btn-primary text-xs font-bold py-2 px-4 shadow-sm">
                {t('navRequestService')}
              </Link>
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={toggleLanguage}
                className="px-2 py-1 rounded border border-gray-200 dark:border-slate-700 text-xs font-bold text-gray-700 dark:text-gray-200 cursor-pointer"
                aria-label="Language"
              >
                {isAr ? 'EN' : 'عربي'}
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="p-1.5 rounded border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 cursor-pointer"
                aria-label="Theme"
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

              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-primary p-2 focus:outline-none active:scale-95 transition-transform cursor-pointer"
                aria-label="Menu"
                aria-expanded={isMenuOpen}
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M4 6H20" className={`transition-all duration-300 origin-center ${isMenuOpen ? 'translate-y-[6px] rotate-45' : ''}`} />
                  <path d="M4 12H20" className={`transition-all duration-300 ${isMenuOpen ? 'opacity-0 scale-0' : 'opacity-100'}`} />
                  <path d="M4 18H20" className={`transition-all duration-300 origin-center ${isMenuOpen ? '-translate-y-[6px] -rotate-45' : ''}`} />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ease-in-out ${isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none'
          }`}
      >
        <div onClick={() => setIsMenuOpen(false)} className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

        <div
          className={`absolute top-0 start-0 h-full w-[82%] max-w-sm bg-white/98 dark:bg-slate-900/98 backdrop-blur-xl shadow-2xl pt-24 pb-6 px-5 transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'rtl:translate-x-full ltr:-translate-x-full'
            } border-e border-gray-200/80 dark:border-slate-800 flex flex-col justify-between overflow-y-auto`}
        >
          <div className="flex flex-col">
            {/* Brand Summary Card */}
            <div className="flex items-center gap-3 p-3.5 mb-5 rounded-2xl bg-blue-50/70 dark:bg-slate-800/70 border border-blue-100/80 dark:border-slate-700/70">
              <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 bg-white ring-2 ring-primary/20">
                <Image
                  src={logoSrc}
                  alt={t('brandName')}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-lg font-black text-primary leading-tight truncate">
                  {t('brandName')}
                </span>
                <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 truncate">
                  {t('brandSub')}
                </span>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col divide-y divide-gray-100 dark:divide-slate-800/90 text-base font-bold text-gray-800 dark:text-gray-100">
              {[
                { href: '#about', label: t('navAbout') },
                { href: '#services', label: t('navServices') },
                { href: '#tools', label: t('navTools') },
                { href: '#portfolio', label: t('navPortfolio') },
                { href: '#contact', label: t('navContact') },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-3.5 rounded-xl hover:bg-blue-50/70 dark:hover:bg-slate-800/70 hover:text-primary transition-colors group"
                >
                  <span>{item.label}</span>
                  <svg
                    className="w-4 h-4 text-gray-400 group-hover:text-primary rtl:rotate-180 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </nav>

            <Link
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="btn-primary mt-6 w-full text-center justify-center py-3.5 text-sm font-bold shadow-lg shadow-primary/25"
            >
              {t('navRequestService')}
            </Link>

            {!isInstalled && (
              <div className="mt-3">
                <button
                  type="button"
                  onClick={handleInstallApp}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-primary/25 bg-blue-50/70 dark:bg-slate-800/80 text-primary dark:text-sky-300 text-sm font-bold hover:bg-primary hover:text-white transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span>{isAr ? 'تثبيت التطبيق' : 'Install App'}</span>
                </button>
                {showInstallHint && (
                  <p className="mt-2 px-3 py-2 rounded-lg bg-gray-50 dark:bg-slate-800/60 border border-gray-200/70 dark:border-slate-700 text-[11px] leading-relaxed text-gray-600 dark:text-gray-300 text-center">
                    {isAr
                      ? 'لتثبيت التطبيق: اضغط على قائمة المتصفح (أو زر المشاركة في iPhone) ثم اختر «إضافة إلى الشاشة الرئيسية».'
                      : 'To install: open your browser menu (or Share in Safari) and select "Add to Home Screen".'}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Drawer Footer Links */}
          <div className="pt-5 mt-6 border-t border-gray-100 dark:border-slate-800 flex items-center justify-center gap-4 text-xs font-semibold text-gray-500 dark:text-gray-400">
            <Link href="/privacy" onClick={() => setIsMenuOpen(false)} className="hover:text-primary transition-colors">
              {t('navPrivacy')}
            </Link>
            <span className="text-gray-300 dark:text-slate-700">|</span>
            <Link href="/terms" onClick={() => setIsMenuOpen(false)} className="hover:text-primary transition-colors">
              {t('navTerms')}
            </Link>
          </div>
        </div>
      </div>

      <main id="main-content" className="pt-[72px] md:pt-[104px]">
        {/* Hero Section - Full screen on mobile and desktop with Stats Ribbon */}
        <section className="relative overflow-hidden border-b border-gray-200/60 dark:border-slate-800 bg-[#071a38] flex flex-col min-h-[calc(100svh-72px)] md:min-h-[calc(100vh-104px)]">
          {/* Full Background Image */}
          <div className="relative flex-grow flex items-center px-5 sm:px-6 md:px-10 py-8 md:py-10">
            <div className="absolute inset-0 z-0 overflow-hidden">
              {/* Mobile Hero Background: Day image in Light Mode */}
              <Image
                src="/hero-mobile-day.jpg"
                alt={t('brandName')}
                fill
                className="object-cover object-top block dark:hidden md:hidden"
                sizes="100vw"
                priority
              />
              {/* Mobile Hero Background: Night image in Dark Mode */}
              <Image
                src="/hero-mobile-night.jpg"
                alt={t('brandName')}
                fill
                className="object-cover object-top hidden dark:block md:hidden"
                sizes="100vw"
                priority
              />
              {/* Desktop Hero Background */}
              <Image
                src={heroBgSrc}
                alt={t('brandName')}
                fill
                className="hidden md:block object-cover object-center"
                sizes="100vw"
                priority
              />
              {/* Directional Deep-Navy Gradient for crisp text contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#071a38]/95 via-[#071a38]/70 to-[#071a38]/30 md:bg-gradient-to-l md:rtl:from-[#071a38]/95 md:rtl:via-[#0a2554]/78 md:rtl:to-transparent md:ltr:bg-gradient-to-r md:ltr:from-[#071a38]/95 md:ltr:via-[#0a2554]/78 md:ltr:to-transparent pointer-events-none" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10 w-full">
              <div className="fade-in-up max-w-2xl md:-mt-4 text-center sm:text-start">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md text-sky-200 border border-white/20 text-xs font-bold mb-4 shadow-sm">
                  {t('brandName')} — {t('brandSub')}
                </span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-black text-white leading-[1.2] mb-4">
                  {t('heroTitleStart')}{' '}
                  <span className="block text-sky-400 mt-1">{t('heroTitleHighlight')}</span>
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-blue-50/90 mb-7 leading-relaxed max-w-xl mx-auto sm:mx-0">
                  {t('heroDescription')}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-3.5 max-w-xs mx-auto sm:max-w-none sm:mx-0">
                  <Link
                    href="#services"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 md:py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm md:text-base shadow-lg shadow-blue-900/50 transition-all"
                  >
                    {t('heroCtaSecondary')}
                  </Link>
                  <Link
                    href="#about"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 md:py-3 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 text-white font-bold text-sm md:text-base border border-white/35 transition-all"
                  >
                    {t('navAbout')}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Ribbon (Adapts cleanly between Light and Dark Mode) */}
          <div id="portfolio" className="relative z-20 bg-white/90 dark:bg-[#081d42]/95 backdrop-blur-md border-t border-slate-200/80 dark:border-white/15 transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-3.5 md:py-5 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 md:divide-x md:rtl:divide-x-reverse md:divide-slate-200/90 dark:md:divide-white/15">
              {[
                { val: t('portfolioStat1Value'), label: t('portfolioStat1Label') },
                { val: t('portfolioStat2Value'), label: t('portfolioStat2Label') },
                { val: '+7', label: isAr ? 'سنوات من الخبرة' : 'Years of Experience' },
                { val: t('portfolioStat4Value'), label: t('portfolioStat4Label') },
              ].map((stat, idx) => (
                <div key={idx} className="text-center px-2">
                  <div className="text-xl sm:text-2xl md:text-3xl font-black text-[#071a38] dark:text-white mb-0.5">{stat.val}</div>
                  <div className="text-[11px] md:text-xs font-semibold text-slate-600 dark:text-blue-200/90">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 md:py-24 px-5 sm:px-6 md:px-10 max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-primary/10 dark:bg-primary/20 text-primary text-xs font-bold mb-4 tracking-wide">
            {t('aboutTag')}
          </span>
          <h3 className="text-3xl md:text-4xl font-black mb-6 text-slate-900 dark:text-white tracking-tight leading-tight">
            {t('aboutHeading')}
          </h3>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-8">
            {t('aboutDescription')}
          </p>
        </section>

        {/* Dynamic Services Section */}
        <section id="services" className="py-16 md:py-24 bg-slate-50/40 dark:bg-slate-950/45 border-y border-slate-200/70 dark:border-slate-800/80 px-5 sm:px-6 md:px-10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14 md:mb-16">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-primary/10 dark:bg-primary/20 text-primary text-xs font-bold mb-4 tracking-wide">
                {t('servicesTag')}
              </span>
              <h3 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                {t('servicesHeading')}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {services.map((srv) => (
                <Link
                  key={srv.id}
                  href={srv.href || '/#contact'}
                  className="relative overflow-hidden bg-gradient-to-br from-white via-white to-blue-50/60 dark:from-slate-900 dark:via-slate-900 dark:to-blue-950/30 p-7 md:p-8 rounded-2xl card-hover shadow-soft border border-slate-200/85 dark:border-slate-800 flex flex-col group block"
                >
                  <div className="absolute -bottom-8 -end-8 w-44 h-44 bg-blue-500/10 dark:bg-blue-400/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all pointer-events-none" />
                  <div className="absolute -bottom-5 -end-5 w-40 h-40 text-primary/10 dark:text-primary/15 group-hover:text-primary/25 group-hover:scale-110 transition-all duration-500 pointer-events-none select-none">
                    <ServiceBgSvg iconKey={srv.icon_key} />
                  </div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/70 text-primary rounded-xl border border-blue-100/80 dark:border-blue-900/50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform overflow-hidden shadow-xs">
                      <ServiceIcon iconKey={srv.icon_key} />
                    </div>
                    <div className="border-primary rtl:border-r-4 rtl:pr-3.5 ltr:border-l-4 ltr:pl-3.5 mb-5">
                      <h4 className="text-xl font-bold mb-2 text-slate-900 dark:text-white leading-snug">
                        {isAr ? srv.title_ar : srv.title_en || srv.title_ar}
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                        {isAr ? srv.description_ar : srv.description_en || srv.description_ar}
                      </p>
                    </div>
                    <div className="mt-auto pt-3 flex rtl:justify-end ltr:justify-start">
                      <span className="text-xs font-bold text-primary bg-primary/10 dark:bg-primary/20 px-3.5 py-1.5 rounded-full group-hover:bg-primary group-hover:text-white transition-all">
                        {t('clickToBrowse')}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Dynamic Engineering Tools Section */}
        <section id="tools" className="py-16 md:py-24 px-5 sm:px-6 md:px-10 max-w-7xl mx-auto">
          <div className="text-center mb-14 md:mb-16">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-primary/10 dark:bg-primary/20 text-primary text-xs font-bold mb-4 tracking-wide">
              {t('toolsTag')}
            </span>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              {t('toolsHeading')}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mt-3.5 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              {t('toolsSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {tools.map((tool) => {
              const title = isAr ? tool.title_ar : tool.title_en || tool.title_ar;
              const desc = isAr ? tool.description_ar : tool.description_en || tool.description_ar;
              const inputLabel = isAr ? tool.input_label_ar : tool.input_label_en || tool.input_label_ar;
              const placeholder = isAr ? tool.placeholder_ar : tool.placeholder_en || tool.placeholder_ar;
              const btnLabel = isAr ? tool.button_label_ar : tool.button_label_en || tool.button_label_ar;
              const resLabel = isAr ? tool.result_label_ar : tool.result_label_en || tool.result_label_ar;
              const unitLabel = isAr ? tool.unit_label_ar : tool.unit_label_en || tool.unit_label_ar;
              const currentResult = toolResults[tool.id];
              const hasError = toolErrors[tool.id];

              return (
                <div
                  key={tool.id}
                  className="bg-white/95 dark:bg-slate-900/95 border border-slate-200/85 dark:border-slate-800 rounded-2xl p-7 md:p-8 shadow-soft"
                >
                  <h4 className="text-xl md:text-2xl font-bold mb-2 text-slate-900 dark:text-white tracking-tight">
                    {title}
                  </h4>
                  <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                    {desc}
                  </p>

                  {tool.formula_mode === 'custom_link' && tool.custom_url ? (
                    <a
                      href={tool.custom_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full justify-center"
                    >
                      {btnLabel || (isAr ? 'افتح الأداة' : 'Open Tool')}
                    </a>
                  ) : (
                    <div className="flex flex-col gap-4">
                      <div>
                        <label
                          htmlFor={`tool-input-${tool.id}`}
                          className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          {inputLabel}
                        </label>
                        <input
                          id={`tool-input-${tool.id}`}
                          type="number"
                          min="1"
                          step="0.1"
                          value={toolInputs[tool.id] ?? ''}
                          onChange={(e) => {
                            setToolInputs((prev) => ({ ...prev, [tool.id]: e.target.value }));
                            if (hasError) setToolErrors((prev) => ({ ...prev, [tool.id]: false }));
                          }}
                          placeholder={placeholder}
                          className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary focus:outline-none bg-slate-50/70 dark:bg-slate-800/80 text-slate-900 dark:text-white placeholder:text-slate-400"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCalculateTool(tool.id, Number(tool.formula_divisor), tool.formula_mode)
                        }
                        className="btn-primary w-full mt-2 cursor-pointer"
                      >
                        {btnLabel}
                      </button>

                      {hasError && (
                        <p role="alert" className="text-xs font-bold text-red-600 dark:text-red-400">
                          {t('calcInvalidInput')}
                        </p>
                      )}

                      {currentResult !== undefined && currentResult !== null && (
                        <div className="mt-5 p-5 bg-blue-50/70 dark:bg-blue-950/40 text-primary rounded-xl border border-primary/20 text-center animate-fade-in">
                          <p className="text-sm mb-2 text-slate-700 dark:text-slate-300">{resLabel}</p>
                          <div className="text-3xl font-black">
                            {currentResult}
                            <span className="text-base mx-2 font-bold">{unitLabel}</span>
                          </div>
                          <p className="text-xs mt-3 text-slate-500 dark:text-slate-400">
                            {t('calcNote')}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Dynamic Contact Section */}
        <section id="contact" className="py-18 md:py-24 bg-[#071a38] dark:bg-[#050c1b] text-white px-5 sm:px-6 md:px-10 border-t border-white/10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
            <div>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-sky-300 text-xs font-bold tracking-wide mb-4">
                {t('contactTag')}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-5 tracking-tight leading-tight">
                {t('contactHeading')}
              </h2>
              <p className="text-blue-100/85 text-base md:text-lg mb-8 leading-relaxed max-w-xl">
                {t('contactDesc')}
              </p>

              <div className="flex flex-col gap-4">
                {visibleContacts
                  .filter((c) => c.type !== 'social')
                  .map((contact) => {
                    const label = isAr ? contact.label_ar : contact.label_en || contact.label_ar;
                    if (contact.type === 'whatsapp') {
                      return (
                        <a
                          key={contact.id}
                          href={whatsappUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-lg md:text-xl font-bold flex items-center gap-3 text-emerald-400 hover:text-emerald-300 transition-colors"
                        >
                          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0">
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.043.073.043.419-.101.824z" />
                            </svg>
                          </div>
                          <span>{label} ({contact.value})</span>
                        </a>
                      );
                    }
                    if (contact.type === 'email') {
                      return (
                        <a
                          key={contact.id}
                          href={`mailto:${contact.value}`}
                          className="text-lg md:text-xl font-bold flex items-center gap-3 text-gray-200 hover:text-blue-400 transition-colors"
                        >
                          <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <span>{contact.value}</span>
                        </a>
                      );
                    }
                    return (
                      <div key={contact.id} className="text-sm md:text-base flex items-center gap-3 text-gray-300">
                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 text-blue-300 text-xs font-bold">
                          {label.slice(0, 2)}
                        </div>
                        <div>
                          <span className="text-xs text-gray-400 block">{label}</span>
                          {contact.url ? (
                            <a href={contact.url} target="_blank" rel="noopener noreferrer" className="font-bold hover:text-white">
                              {contact.value}
                            </a>
                          ) : (
                            <span className="font-bold">{contact.value}</span>
                          )}
                        </div>
                      </div>
                    );
                  })}

                {socialLinks.length > 0 && (
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {socialLinks.map((soc) => (
                      <a
                        key={soc.id}
                        href={soc.url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-primary text-xs font-bold text-white transition-colors"
                      >
                        {isAr ? soc.label_ar : soc.label_en || soc.label_ar}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white/8 dark:bg-white/5 p-7 md:p-8 rounded-2xl backdrop-blur-md border border-white/15 shadow-2xl">
              <h3 className="text-xl md:text-2xl font-bold mb-6 text-white tracking-tight">{t('orderFormTitle')}</h3>
              <form onSubmit={handleSubmitOrder} noValidate className="flex flex-col gap-4 text-gray-800">
                <input
                  type="text"
                  aria-label={t('clientNamePlaceholder')}
                  placeholder={t('clientNamePlaceholder')}
                  value={clientName}
                  onChange={(e) => {
                    setClientName(e.target.value);
                    if (formFeedback) setFormFeedback(null);
                  }}
                  className="w-full bg-white dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-300 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                />

                <select
                  aria-label={t('selectServicePlaceholder')}
                  value={clientService}
                  onChange={(e) => {
                    setClientService(e.target.value);
                    if (formFeedback) setFormFeedback(null);
                  }}
                  className="w-full bg-white dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-300 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">{t('selectServicePlaceholder')}</option>
                  {services.map((srv) => (
                    <option key={srv.id} value={srv.title_ar}>
                      {isAr ? srv.title_ar : srv.title_en || srv.title_ar}
                    </option>
                  ))}
                </select>

                <textarea
                  aria-label={t('orderDetailsPlaceholder')}
                  placeholder={t('orderDetailsPlaceholder')}
                  rows={4}
                  value={clientDetails}
                  onChange={(e) => {
                    setClientDetails(e.target.value);
                    if (formFeedback) setFormFeedback(null);
                  }}
                  className="w-full bg-white dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-300 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                />

                <div className="flex flex-col gap-2 mt-2 bg-white/5 p-3.5 rounded-xl border border-white/10 text-white">
                  <span className="text-xs font-semibold text-gray-300">{t('sendMethodLabel')}</span>
                  <div className="flex gap-6">
                    <label className="flex items-center gap-2 cursor-pointer text-sm">
                      <input
                        type="radio"
                        name="sendMethod"
                        value="whatsapp"
                        checked={sendMethod === 'whatsapp'}
                        onChange={() => setSendMethod('whatsapp')}
                        className="accent-primary"
                      />
                      {t('methodWhatsapp')}
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-sm">
                      <input
                        type="radio"
                        name="sendMethod"
                        value="gmail"
                        checked={sendMethod === 'gmail'}
                        onChange={() => setSendMethod('gmail')}
                        className="accent-primary"
                      />
                      {t('methodGmail')}
                    </label>
                  </div>
                </div>

                {formFeedback && (
                  <p
                    role="alert"
                    className={`text-xs font-bold px-3.5 py-2.5 rounded-lg border ${formFeedback.type === 'error'
                        ? 'bg-red-500/15 border-red-400/40 text-red-200'
                        : 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                      }`}
                  >
                    {formFeedback.text}
                  </p>
                )}

                <button type="submit" className="btn-primary mt-2 cursor-pointer justify-center py-3.5 text-base">
                  {t('submitOrderButton')}
                </button>

                <p className="text-[11px] text-gray-400 text-center mt-1">
                  {t('formLegalPrefix')}{' '}
                  <Link href="/terms" className="text-blue-400 hover:underline">
                    {t('navTerms')}
                  </Link>{' '}
                  &amp;{' '}
                  <Link href="/privacy" className="text-blue-400 hover:underline">
                    {t('navPrivacy')}
                  </Link>
                </p>
              </form>
            </div>
          </div>

          <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs md:text-sm text-gray-400">
            <span>&copy; {new Date().getFullYear()} {t('footerRights')}</span>
            <div className="flex flex-wrap justify-center items-center gap-5">
              <Link href="#about" className="hover:text-white transition-colors">{t('navAbout')}</Link>
              <Link href="#services" className="hover:text-white transition-colors">{t('navServices')}</Link>
              <Link href="#contact" className="hover:text-white transition-colors">{t('navContact')}</Link>
              <a
                href={`https://wa.me/249115830208?text=${encodeURIComponent(
                  isAr
                    ? 'السلام عليكم، أحتاج إلى مساعدة من الدعم الفني لمؤسسة معيار.'
                    : 'Hello, I need assistance from Miyar Technical Support.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
              >
                <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 012.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" />
                </svg>
                <span>{isAr ? 'الدعم الفني' : 'Technical Support'}</span>
              </a>
              <Link href="/privacy" className="hover:text-white transition-colors">{t('navPrivacy')}</Link>
              <Link href="/terms" className="hover:text-white transition-colors">{t('navTerms')}</Link>
            </div>
          </div>
        </section>

        {/* Back to Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          className={`fixed bottom-6 end-6 z-40 w-11 h-11 rounded-full bg-primary text-white shadow-lg shadow-primary/30 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer ${showBackToTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-8 pointer-events-none'
            }`}
          aria-label={t('backToTop')}
          title={t('backToTop')}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 15l7-7 7 7" />
          </svg>
        </button>
      </main>
    </div>
  );
}
