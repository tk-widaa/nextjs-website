"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import { sanitizeDigits } from '../lib/cmsValidation';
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

  // Dynamic CMS Data
  settings: SiteSettingsRecord;
  contacts: ContactInfoRecord[];
  services: ServiceRecord[];
  projects: ProjectRecord[];
  tools: EngineeringToolRecord[];
  refreshCmsData: () => Promise<void>;

  // Dynamic Contact Helpers (propagates instantly across the whole site)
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
  navComments: { ar: 'آراء العملاء', en: 'Testimonials' },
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

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('ar');
  const [theme, setThemeState] = useState<Theme>('light');
  const [a11y, setA11y] = useState<AccessibilitySettings>(defaultA11y);

  // CMS States initialized safely with defaults
  const [settings, setSettings] = useState<SiteSettingsRecord>(DEFAULT_SITE_SETTINGS);
  const [contentsMap, setContentsMap] = useState<Record<string, SiteContentRecord>>(defaultContentsMap);
  const [contacts, setContacts] = useState<ContactInfoRecord[]>(DEFAULT_CONTACT_INFO);
  const [services, setServices] = useState<ServiceRecord[]>(DEFAULT_SERVICES);
  const [projects, setProjects] = useState<ProjectRecord[]>(DEFAULT_PROJECTS);
  const [tools, setTools] = useState<EngineeringToolRecord[]>(DEFAULT_ENGINEERING_TOOLS);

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

  const refreshCmsData = useCallback(async () => {
    if (!supabase) return;
    try {
      const [settingsRes, contentsRes, contactsRes, servicesRes, projectsRes, toolsRes] =
        await Promise.all([
          supabase.from('site_settings').select('*').eq('id', 'main').maybeSingle(),
          supabase.from('site_contents').select('*'),
          supabase
            .from('contact_info')
            .select('*')
            .eq('is_visible', true)
            .order('sort_order', { ascending: true }),
          supabase
            .from('services')
            .select('*')
            .eq('is_visible', true)
            .order('sort_order', { ascending: true }),
          supabase
            .from('projects')
            .select('*')
            .eq('is_visible', true)
            .order('sort_order', { ascending: true }),
          supabase
            .from('engineering_tools')
            .select('*')
            .eq('is_visible', true)
            .order('sort_order', { ascending: true }),
        ]);

      if (!settingsRes.error && settingsRes.data) {
        const merged = { ...DEFAULT_SITE_SETTINGS, ...(settingsRes.data as SiteSettingsRecord) };
        setSettings(merged);
        if (!localStorage.getItem('site_lang') && (merged.default_language === 'en' || merged.default_language === 'ar')) {
          setLanguageState(merged.default_language);
          applyLanguage(merged.default_language);
        }
      }

      if (!contentsRes.error && contentsRes.data && contentsRes.data.length > 0) {
        const nextMap: Record<string, SiteContentRecord> = { ...defaultContentsMap };
        (contentsRes.data as SiteContentRecord[]).forEach((row) => {
          nextMap[row.key] = row;
        });
        setContentsMap(nextMap);
      }

      if (!contactsRes.error && contactsRes.data && contactsRes.data.length > 0) {
        setContacts(contactsRes.data as ContactInfoRecord[]);
      }

      if (!servicesRes.error && servicesRes.data && servicesRes.data.length > 0) {
        setServices(servicesRes.data as ServiceRecord[]);
      }

      if (!projectsRes.error && projectsRes.data && projectsRes.data.length > 0) {
        setProjects(
          (projectsRes.data as ProjectRecord[]).map((p) => ({
            ...p,
            tags: Array.isArray(p.tags) ? p.tags : [],
            gallery_urls: Array.isArray(p.gallery_urls) ? p.gallery_urls : [],
          }))
        );
      }

      if (!toolsRes.error && toolsRes.data && toolsRes.data.length > 0) {
        setTools(toolsRes.data as EngineeringToolRecord[]);
      }
    } catch {
      // Safe fallback to defaults if tables are not yet migrated
    }
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('site_theme') as Theme | null;
    if (savedTheme === 'dark' || savedTheme === 'light') {
      setThemeState(savedTheme);
      applyTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initialTheme = prefersDark ? 'dark' : 'light';
      setThemeState(initialTheme);
      applyTheme(initialTheme);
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

    refreshCmsData();
  }, [refreshCmsData]);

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
    setLanguageState(lang);
    localStorage.setItem('site_lang', lang);
    applyLanguage(lang);
  };

  const toggleLanguage = () => {
    const nextLang: Language = language === 'ar' ? 'en' : 'ar';
    setLanguage(nextLang);
  };

  const setTheme = (nextTheme: Theme) => {
    setThemeState(nextTheme);
    localStorage.setItem('site_theme', nextTheme);
    applyTheme(nextTheme);
  };

  const toggleTheme = () => {
    const nextTheme: Theme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
  };

  // Dynamic contact helpers driven by contact_info table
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

    const dynamicEntry = contentsMap[key];
    if (dynamicEntry) {
      const val = language === 'ar' ? dynamicEntry.value_ar : dynamicEntry.value_en;
      if (val && val.trim()) return val;
      return dynamicEntry.value_ar || dynamicEntry.value_en || key;
    }

    const staticEntry = staticUiTranslations[key];
    if (staticEntry) {
      return staticEntry[language] || staticEntry.ar || key;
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
        refreshCmsData,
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
