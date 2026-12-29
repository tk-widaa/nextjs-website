"use client";

import React from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext';

export default function SiteFooter() {
  const { t, contacts } = useApp();
  const socialLinks = contacts.filter((c) => c.type === 'social' && c.is_visible && c.url);

  return (
    <footer className="py-8 bg-[#071a38] dark:bg-[#050c1b] text-blue-100/75 text-sm border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-start">
        <p>&copy; {new Date().getFullYear()} {t('footerRights')}</p>
        <div className="flex flex-wrap justify-center gap-5 text-xs text-blue-100/75">
          {socialLinks.map((soc) => (
            <a
              key={soc.id}
              href={soc.url || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              {soc.label_ar || soc.value}
            </a>
          ))}
          <Link href="/" className="hover:text-white transition-colors">{t('navHome')}</Link>
          <Link href="/#services" className="hover:text-white transition-colors">{t('navServices')}</Link>
          <Link href="/#contact" className="hover:text-white transition-colors">{t('navContact')}</Link>
          <Link href="/privacy" className="hover:text-white transition-colors">{t('navPrivacy')}</Link>
          <Link href="/terms" className="hover:text-white transition-colors">{t('navTerms')}</Link>
        </div>
      </div>
    </footer>
  );
}
