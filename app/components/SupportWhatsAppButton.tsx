"use client";

import React from 'react';
import { useApp } from '../context/AppContext';

const SUPPORT_WHATSAPP_NUMBER = '249115830208';

export default function SupportWhatsAppButton() {
  const { language } = useApp();
  const isAr = language === 'ar';
  const message = isAr
    ? 'السلام عليكم، أحتاج إلى الدعم الفني من مؤسسة معيار.'
    : 'Hello, I need technical support from miyar.';
  const href = `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={isAr ? 'الدعم الفني عبر واتساب' : 'Technical Support on WhatsApp'}
      title={isAr ? 'الدعم الفني (0115830208)' : 'Technical Support (0115830208)'}
      className="fixed bottom-6 start-5 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-900/30 transition-all duration-300 hover:scale-105 active:scale-95"
    >
      <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.043.073.043.419-.101.824z" />
        <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.66 1.436 5.176L2 22l4.982-1.397A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2c-1.637 0-3.153-.49-4.42-1.328l-.317-.209-2.964.83.844-2.888-.225-.337A8.17 8.17 0 013.8 12c0-4.521 3.679-8.2 8.2-8.2 4.521 0 8.2 3.679 8.2 8.2 0 4.521-3.679 8.2-8.2 8.2z" />
      </svg>
      <span className="text-xs font-bold hidden sm:inline">
        {isAr ? 'الدعم الفني' : 'Support'}
      </span>
    </a>
  );
}
