import React from 'react';

export function ServiceIcon({ iconKey }: { iconKey: string }) {
  switch (iconKey) {
    case 'mep':
      return (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      );
    case 'production':
      return (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    case 'parts':
      return (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      );
    case 'consulting':
      return (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case 'maintenance':
      return (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case 'electrical':
      return (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
        </svg>
      );
    case 'software':
    default:
      return (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      );
  }
}

export function ServiceBgSvg({ iconKey }: { iconKey: string }) {
  switch (iconKey) {
    case 'mep':
      return (
        <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" className="w-full h-full">
          <circle cx="120" cy="120" r="100" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="120" cy="120" r="75" strokeWidth="1.5" />
          <circle cx="120" cy="120" r="50" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="120" cy="120" r="25" strokeWidth="2" />
          <path d="M 20 120 L 120 120 L 120 20" strokeWidth="2" strokeLinecap="round" />
          <path d="M 40 100 L 100 100 L 100 40" strokeWidth="1.5" strokeDasharray="6 3" />
        </svg>
      );
    case 'production':
      return (
        <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" className="w-full h-full">
          <circle cx="110" cy="110" r="38" strokeWidth="2" />
          <circle cx="110" cy="110" r="16" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M110 60V72M110 148V160M60 110H72M148 110H160" strokeWidth="3" strokeLinecap="round" />
          <rect x="20" y="130" width="90" height="12" rx="6" strokeWidth="1.5" />
        </svg>
      );
    case 'parts':
      return (
        <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" className="w-full h-full">
          <polygon points="80,25 135,55 135,115 80,145 25,115 25,55" strokeWidth="2" />
          <line x1="80" y1="25" x2="80" y2="85" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="25" y1="55" x2="80" y2="85" strokeWidth="1.5" />
          <line x1="135" y1="55" x2="80" y2="85" strokeWidth="1.5" />
        </svg>
      );
    case 'consulting':
      return (
        <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" className="w-full h-full">
          <circle cx="100" cy="100" r="52" strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx="100" cy="100" r="30" strokeWidth="2" />
          <line x1="100" y1="30" x2="100" y2="170" strokeWidth="1" />
          <line x1="30" y1="100" x2="170" y2="100" strokeWidth="1" />
        </svg>
      );
    case 'maintenance':
      return (
        <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" className="w-full h-full">
          <polyline points="10,105 45,105 62,65 82,130 100,85 118,105 155,105" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="110" cy="60" r="24" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>
      );
    case 'electrical':
      return (
        <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" className="w-full h-full">
          <path d="M92 18L42 90h38l-12 52 50-72H80l12-52z" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="95" cy="95" r="50" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>
      );
    case 'software':
    default:
      return (
        <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" className="w-full h-full">
          <g transform="translate(90, 95)">
            <path d="M -15 -18 L -35 0 L -15 18" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 8 -24 L -8 24" strokeWidth="2" strokeLinecap="round" />
            <path d="M 15 -18 L 35 0 L 15 18" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <rect x="50" y="45" width="95" height="70" rx="8" strokeWidth="1.5" strokeDasharray="4 2" />
          <line x1="50" y1="62" x2="145" y2="62" strokeWidth="1.5" />
        </svg>
      );
  }
}

export const SERVICE_ICON_OPTIONS = [
  { key: 'mep', label: 'مباني / MEP' },
  { key: 'production', label: 'ترس / خطوط إنتاج' },
  { key: 'parts', label: 'مكعب / أجزاء مخصصة' },
  { key: 'consulting', label: 'استشارات / جودة' },
  { key: 'maintenance', label: 'صيانة / تشغيل' },
  { key: 'electrical', label: 'كهرباء / طاقة' },
  { key: 'software', label: 'برمجة / مواقع ويب' },
];
