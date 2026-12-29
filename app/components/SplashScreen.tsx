"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useApp } from '../context/AppContext';

export default function SplashScreen() {
  const { language } = useApp();
  const isAr = language === 'ar';

  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const isStandalone =
      typeof window !== 'undefined' &&
      (window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as Navigator & { standalone?: boolean }).standalone === true);

    const alreadySeen = !isStandalone && sessionStorage.getItem('miyar_splash_seen') === '1';

    if (alreadySeen) {
      queueMicrotask(() => setVisible(false));
      return;
    }

    if (!isStandalone) {
      sessionStorage.setItem('miyar_splash_seen', '1');
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const exitDelay = prefersReduced ? 350 : 1450;
    const unmountDelay = prefersReduced ? 500 : 2000;

    const exitTimer = window.setTimeout(() => {
      setLeaving(true);
    }, exitDelay);

    const unmountTimer = window.setTimeout(() => {
      setVisible(false);
    }, unmountDelay);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#051024] overflow-hidden select-none transition-all duration-500 ease-out ${
        leaving ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Subtle Blueprint Grid Overlay */}
      <div className="splash-grid absolute inset-0 pointer-events-none" />

      {/* Center Radial Glow */}
      <div className="splash-aura absolute w-[340px] h-[340px] rounded-full bg-blue-600/20 blur-[90px] pointer-events-none" />

      {/* Animated Emblem & Rotating Blueprint Rings */}
      <div className="relative flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72">
        {/* Outer Precision Dashed Ring */}
        <svg
          viewBox="0 0 280 280"
          className="splash-ring-slow absolute inset-0 w-full h-full text-sky-400/25 pointer-events-none"
          fill="none"
        >
          <circle cx="140" cy="140" r="132" stroke="currentColor" strokeWidth="1" strokeDasharray="6 8" />
          <line x1="140" y1="0" x2="140" y2="16" stroke="currentColor" strokeWidth="1.5" />
          <line x1="140" y1="264" x2="140" y2="280" stroke="currentColor" strokeWidth="1.5" />
          <line x1="0" y1="140" x2="16" y2="140" stroke="currentColor" strokeWidth="1.5" />
          <line x1="264" y1="140" x2="280" y2="140" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        {/* Inner Counter-Rotating Arc Ring */}
        <svg
          viewBox="0 0 240 240"
          className="splash-ring-reverse absolute w-[86%] h-[86%] text-blue-400/40 pointer-events-none"
          fill="none"
        >
          <circle cx="120" cy="120" r="110" stroke="currentColor" strokeWidth="1.2" strokeDasharray="75 180 40 160" strokeLinecap="round" />
        </svg>

        {/* MIYAR Emblem (Feathered seamlessly into the dark-navy canvas) */}
        <div
          className="splash-logo-pop relative w-44 h-44 sm:w-48 sm:h-48 overflow-hidden rounded-full"
          style={{
            WebkitMaskImage: 'radial-gradient(circle, black 54%, transparent 94%)',
            maskImage: 'radial-gradient(circle, black 54%, transparent 94%)',
          }}
        >
          <Image
            src="/icon-512.png"
            alt="MIYAR"
            fill
            sizes="192px"
            priority
            className="object-cover scale-[1.08]"
          />
        </div>
      </div>

      {/* Tagline & Progress Line */}
      <div className="splash-text-up relative z-10 flex flex-col items-center mt-2 px-6 text-center">
        <p className="text-xs sm:text-sm font-semibold tracking-wider text-blue-200/80">
          {isAr ? 'للحلول الهندسية والبرمجية المتكاملة' : 'Engineering & Software Solutions'}
        </p>

        <div className="mt-5 w-44 h-[2px] rounded-full bg-white/10 overflow-hidden">
          <div className="splash-progress h-full bg-gradient-to-r from-blue-500 via-sky-300 to-blue-500 rounded-full" />
        </div>
      </div>
    </div>
  );
}
