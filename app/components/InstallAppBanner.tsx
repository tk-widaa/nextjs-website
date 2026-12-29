"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useApp } from '../context/AppContext';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function InstallAppBanner() {
  const { language } = useApp();
  const isAr = language === 'ar';

  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('miyar_install_dismissed') === '1') {
      return;
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setVisible(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setVisible(false);
    localStorage.setItem('miyar_install_dismissed', '1');
  };

  if (!visible || !deferredPrompt) return null;

  return (
    <div
      role="region"
      aria-label={isAr ? 'تثبيت التطبيق' : 'Install App'}
      className="fixed bottom-4 start-4 end-4 md:start-6 md:end-auto md:max-w-sm z-50 bg-white dark:bg-slate-900 border border-primary/30 rounded-2xl p-4 shadow-2xl flex items-center justify-between gap-3 animate-fade-in"
    >
      <div className="flex items-center gap-3">
        <Image
          src="/icon-192.png"
          alt="miyar"
          width={40}
          height={40}
          className="w-10 h-10 rounded-xl border border-gray-200 dark:border-slate-700 shrink-0 object-cover"
        />
        <div>
          <p className="text-xs font-black text-gray-900 dark:text-white">
            {isAr ? 'تثبيت تطبيق معيار' : 'Install miyar App'}
          </p>
          <p className="text-[11px] text-gray-500 dark:text-gray-400">
            {isAr ? 'وصول سريع من شاشة جهازك' : 'Quick access from your home screen'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={handleInstall}
          className="px-3 py-1.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-colors cursor-pointer"
        >
          {isAr ? 'تثبيت' : 'Install'}
        </button>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label={isAr ? 'إغلاق' : 'Close'}
          className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
