"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  DEFAULT_SITE_SETTINGS,
  DEFAULT_SITE_CONTENTS,
  DEFAULT_CONTACT_INFO,
  DEFAULT_SERVICES,
  DEFAULT_PROJECTS,
  DEFAULT_ENGINEERING_TOOLS,
  SiteSettingsRecord,
  SiteContentRecord,
  ContactInfoRecord,
  ServiceRecord,
  ProjectRecord,
  EngineeringToolRecord,
} from '../lib/cmsDefaults';

export type Language = 'ar' | 'en';
export type Theme = 'light' | 'dark';

interface AccessibilitySettings {
  highContrast: boolean;
  largeText: boolean;
  reducedMotion: boolean;
}

interface AppContextType {
  language: Language;
  theme: Theme;
  a11y: AccessibilitySettings;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  toggleHighContrast: () => void;
  toggleLargeText: () => void;
  toggleReducedMotion: () => void;
  resetAccessibility: () => void;
  t: (key: string) => string;

  settings: SiteSettingsRecord;
  contacts: ContactInfoRecord[];
  services: ServiceRecord[];
  projects: ProjectRecord[];
  tools: EngineeringToolRecord[];

  whatsappNumber: string;
  whatsappUrl: (message?: string) => string;
  emailAddress: string;
  mailtoUrl: (subject?: string, body?: string) => string;
  workingHours: string;
}

const staticUiTranslations: Record<string, Record<Language, string>> = {
  // Navigation
  navAbout: { ar: 'من نحن', en: 'About Us' },
  navServices: { ar: 'خدماتنا', en: 'Services' },
  navTools: { ar: 'أدوات هندسية', en: 'Engineering Tools' },
  navPortfolio: { ar: 'سجل الإنجازات', en: 'Track Record' },
  navContact: { ar: 'تواصل معنا', en: 'Contact' },
  navRequestService: { ar: 'اطلب خدمة', en: 'Request Service' },
  navHome: { ar: 'الرئيسية', en: 'Home' },
  navPrivacy: { ar: 'سياسة الخصوصية', en: 'Privacy Policy' },
  navTerms: { ar: 'شروط الاستخدام', en: 'Terms of Use' },

  // Theme & Language & Accessibility
  switchThemeLight: { ar: 'الوضع الفاتح', en: 'Light Mode' },
  switchThemeDark: { ar: 'الوضع الداكن', en: 'Dark Mode' },
  languageLabel: { ar: 'English', en: 'العربية' },
  skipToContent: { ar: 'تخطي إلى المحتوى الرئيسي', en: 'Skip to main content' },
  a11yButtonLabel: { ar: 'إمكانية الوصول', en: 'Accessibility' },
  a11yMenuTitle: { ar: 'إعدادات تسهيل الوصول', en: 'Accessibility Options' },
  a11yHighContrast: { ar: 'تباين ألوان عالٍ', en: 'High Contrast Mode' },
  a11yLargeText: { ar: 'تكبير حجم النصوص', en: 'Larger Text Size' },
  a11yReducedMotion: { ar: 'تقليل الحركة وإبراز لوحة المفاتيح', en: 'Reduce Motion & Focus Ring' },
  a11yKeyboardTip: {
    ar: 'استخدم Tab للتنقل بين العناصر و Esc لإغلاق النوافذ.',
    en: 'Use Tab to navigate and Esc to close menus.',
  },
  a11yReset: { ar: 'إعادة ضبط الافتراضي', en: 'Reset Defaults' },

  // Calculators general
  calcNote: { ar: 'هذه نتيجة مبدئية وتحتاج إلى مراجعة هندسية.', en: 'This is a preliminary estimate requiring engineering validation.' },
  calcInvalidInput: { ar: 'يرجى إدخال مساحة صحيحة أكبر من صفر.', en: 'Please enter a valid area greater than 0.' },

  // Portfolio Filters
  portfolioFilterAll: { ar: 'جميع المشاريع', en: 'All Projects' },
  portfolioFilterMep: { ar: 'أنظمة المباني MEP', en: 'MEP & Fire' },
  portfolioFilterIndustrial: { ar: 'خطوط الإنتاج', en: 'Industrial Lines' },
  portfolioFilterSoftware: { ar: 'تطوير الويب', en: 'Web Systems' },
  portfolioRequestSimilar: { ar: 'اطلب مشروعاً مشابهاً', en: 'Request Similar Project' },

  // Image Viewer
  imgOpenPreview: { ar: 'عرض الصورة بالحجم الكامل', en: 'Open full-size image' },
  imgDownload: { ar: 'تحميل الصورة', en: 'Download Image' },
  imgClose: { ar: 'إغلاق المعاينة', en: 'Close Preview' },
  imgOpenTab: { ar: 'فتح في تبويب جديد', en: 'Open in new tab' },

  // Form
  clientNamePlaceholder: { ar: 'اسم العميل...', en: 'Client Name...' },
  selectServicePlaceholder: { ar: 'نوع الخدمة...', en: 'Service Type...' },
  orderDetailsPlaceholder: { ar: 'تفاصيل الطلب...', en: 'Order details and project requirements...' },
  sendMethodLabel: { ar: 'اختر طريقة إرسال الطلب:', en: 'Choose submission channel:' },
  methodWhatsapp: { ar: 'واتساب', en: 'WhatsApp' },
  methodGmail: { ar: 'البريد الإلكتروني (Gmail)', en: 'Email (Gmail)' },
  orderFormValidationError: {
    ar: 'يرجى إدخال الاسم، واختيار نوع الخدمة، وكتابة نبذة مختصرة عن الطلب.',
    en: 'Please enter your name, select a service type, and enter brief order details.',
  },
  orderFormSuccessNotice: {
    ar: 'جاري تحويلك لإرسال الطلب...',
    en: 'Redirecting you to send your request...',
  },
  formLegalPrefix: { ar: 'بإرسال الطلب فإنك توافق على', en: 'By submitting, you agree to our' },
  backToTop: { ar: 'العودة للأعلى', en: 'Back to top' },
};

const defaultA11y: AccessibilitySettings = {
  highContrast: false,
  largeText: false,
  reducedMotion: false,
};

const defaultContentsMap: Record<string, SiteContentRecord> = {};
DEFAULT_SITE_CONTENTS.forEach((item) => {
  defaultContentsMap[item.key] = item;
});

function sanitizeDigits(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('ar');
  const [theme, setThemeState] = useState<Theme>('light');
  const [a11y, setA11y] = useState<AccessibilitySettings>(defaultA11y);

  const settings = DEFAULT_SITE_SETTINGS;
  const contacts = DEFAULT_CONTACT_INFO;
  const services = DEFAULT_SERVICES;
  const projects = DEFAULT_PROJECTS;
  const tools = DEFAULT_ENGINEERING_TOOLS;

  const applyTheme = (t: Theme) => {
    const root = document.documentElement;
    if (t === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  };

  const applyLanguage = (lang: Language) => {
    const root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  };

  const applyAccessibility = (s: AccessibilitySettings) => {
    const root = document.documentElement;
    root.classList.toggle('high-contrast', s.highContrast);
    root.classList.toggle('large-text', s.largeText);
    root.classList.toggle('reduced-motion', s.reducedMotion);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('site_theme') as Theme | null;
    if (savedTheme === 'dark' || savedTheme === 'light') {
      setThemeState(savedTheme);
      applyTheme(savedTheme);
    } else {
      setThemeState('light');
      applyTheme('light');
    }

    const savedLang = localStorage.getItem('site_lang') as Language | null;
    if (savedLang === 'en' || savedLang === 'ar') {
      setLanguageState(savedLang);
      applyLanguage(savedLang);
    } else {
      applyLanguage('ar');
    }

    const savedA11yRaw = localStorage.getItem('site_a11y');
    if (savedA11yRaw) {
      try {
        const parsed = JSON.parse(savedA11yRaw) as Partial<AccessibilitySettings>;
        const merged: AccessibilitySettings = {
          highContrast: Boolean(parsed.highContrast),
          largeText: Boolean(parsed.largeText),
          reducedMotion: Boolean(parsed.reducedMotion),
        };
        setA11y(merged);
        applyAccessibility(merged);
      } catch {
        applyAccessibility(defaultA11y);
      }
    }
  }, []);

  const updateA11y = (next: AccessibilitySettings) => {
    setA11y(next);
    localStorage.setItem('site_a11y', JSON.stringify(next));
    applyAccessibility(next);
  };

  const toggleHighContrast = () => updateA11y({ ...a11y, highContrast: !a11y.highContrast });
  const toggleLargeText = () => updateA11y({ ...a11y, largeText: !a11y.largeText });
  const toggleReducedMotion = () => updateA11y({ ...a11y, reducedMotion: !a11y.reducedMotion });
  const resetAccessibility = () => updateA11y(defaultA11y);

  const setLanguage = (lang: Language) => {
    const root = document.documentElement;
    root.classList.remove('lang-switching');
    void root.offsetWidth;
    root.classList.add('lang-switching');
    setLanguageState(lang);
    localStorage.setItem('site_lang', lang);
    applyLanguage(lang);
    window.setTimeout(() => {
      root.classList.remove('lang-switching');
    }, 520);
  };

  const toggleLanguage = () => {
    const nextLang: Language = language === 'ar' ? 'en' : 'ar';
    setLanguage(nextLang);
  };

  const setTheme = (nextTheme: Theme) => {
    const root = document.documentElement;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (typeof doc.startViewTransition === 'function') {
      const btn = document.querySelector('[aria-label="Toggle theme"], [aria-label="Theme"]') as HTMLElement | null;
      if (btn) {
        const rect = btn.getBoundingClientRect();
        root.style.setProperty('--theme-x', `${Math.round(rect.left + rect.width / 2)}px`);
        root.style.setProperty('--theme-y', `${Math.round(rect.top + rect.height / 2)}px`);
      } else {
        root.style.setProperty('--theme-x', '50%');
        root.style.setProperty('--theme-y', '0%');
      }
      root.classList.add('theme-ripple');
      const transition = doc.startViewTransition(() => {
        setThemeState(nextTheme);
        localStorage.setItem('site_theme', nextTheme);
        applyTheme(nextTheme);
      });
      transition.finished.finally(() => {
        root.classList.remove('theme-ripple');
      });
      return;
    }

    root.classList.add('theme-switching');
    setThemeState(nextTheme);
    localStorage.setItem('site_theme', nextTheme);
    applyTheme(nextTheme);
    window.setTimeout(() => {
      root.classList.remove('theme-switching');
    }, 480);
  };

  const toggleTheme = () => {
    const nextTheme: Theme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
  };

  const whatsappItem = contacts.find((c) => c.type === 'whatsapp' && c.is_visible);
  const emailItem = contacts.find((c) => c.type === 'email' && c.is_visible);
  const hoursItem = contacts.find((c) => c.type === 'hours' && c.is_visible);

  const whatsappNumber = whatsappItem?.value || '+249 11 661 3320';
  const whatsappDigits = sanitizeDigits(whatsappNumber) || '249116613320';
  const emailAddress = emailItem?.value || 'hamzaelzain.eng@gmail.com';
  const workingHours = hoursItem?.value || 'السبت - الخميس: 8:00 صباحاً - 6:00 مساءً';

  const whatsappUrl = (message?: string) => {
    const base = `https://wa.me/${whatsappDigits}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
  };

  const mailtoUrl = (subject?: string, body?: string) => {
    const params: string[] = [];
    if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
    if (body) params.push(`body=${encodeURIComponent(body)}`);
    return params.length > 0 ? `mailto:${emailAddress}?${params.join('&')}` : `mailto:${emailAddress}`;
  };

  const t = (key: string): string => {
    if (key === 'brandName') {
      return language === 'ar' ? settings.brand_name_ar : settings.brand_name_en;
    }
    if (key === 'brandSub') {
      return language === 'ar' ? settings.brand_sub_ar : settings.brand_sub_en;
    }
    if (key === 'footerRights') {
      return language === 'ar' ? settings.footer_copyright_ar : settings.footer_copyright_en;
    }
    if (key === 'contactWhatsappNumber') {
      return language === 'ar' ? `واتساب (${whatsappNumber})` : `WhatsApp (${whatsappNumber})`;
    }
    if (key === 'contactEmailAddress') {
      return emailAddress;
    }
    if (key === 'contactHoursValue') {
      return workingHours;
    }

    const staticEntry = defaultContentsMap[key];
    if (staticEntry) {
      const val = language === 'ar' ? staticEntry.value_ar : staticEntry.value_en;
      if (val && val.trim()) return val;
      return staticEntry.value_ar || staticEntry.value_en || key;
    }

    const uiEntry = staticUiTranslations[key];
    if (uiEntry) {
      return uiEntry[language] || uiEntry.ar || key;
    }

    return key;
  };

  return (
    <AppContext.Provider
      value={{
        language,
        theme,
        a11y,
        toggleLanguage,
        setLanguage,
        toggleTheme,
        setTheme,
        toggleHighContrast,
        toggleLargeText,
        toggleReducedMotion,
        resetAccessibility,
        t,
        settings,
        contacts,
        services,
        projects,
        tools,
        whatsappNumber,
        whatsappUrl,
        emailAddress,
        mailtoUrl,
        workingHours,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
