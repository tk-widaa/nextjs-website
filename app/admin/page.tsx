"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import type { User } from '@supabase/supabase-js';
import {
  supabase,
  isSupabaseConfigured,
  SiteItem,
  SITE_SECTIONS,
  SiteSectionKey,
  uploadSiteImage,
  deleteSiteImage,
} from '../lib/supabase';

const DEFAULT_SEED_ITEMS: Array<{
  section: SiteSectionKey;
  title: string;
  description: string;
  image_url: string | null;
  sort_order: number;
}> = [
  {
    section: 'texts',
    title: 'hero_description',
    description:
      'مؤسسة معيار بقيادة المهندس / حمزة متخصصة في تقديم الحلول الهندسية المتكاملة في مجالات أنظمة المباني وخطوط الإنتاج، ننهض بمشاريعك بحلول مبتكرة وعملية.',
    image_url: null,
    sort_order: 1,
  },
  {
    section: 'texts',
    title: 'about_heading',
    description: 'نؤمن أن كل مشكلة هندسية لها حل ذكي',
    image_url: null,
    sort_order: 2,
  },
  {
    section: 'texts',
    title: 'about_description',
    description:
      'نحن فريق هندسي بقيادة مهندس ميكانيكي متخصص، نمتلك خبرة واسعة في أنظمة التكييف والتهوية (HVAC)، أنظمة مكافحة الحريق، الأنظمة الصحية، وأنظمة السلامة. مهمتنا هي الوصول للحل بأعلى كفاءة وأقل تكلفة.',
    image_url: null,
    sort_order: 3,
  },
  {
    section: 'services',
    title: 'تصميم أنظمة MEP',
    description: 'تصميم أنظمة التكييف والتهوية (HVAC)، مكافحة الحريق (Firefighting)، الأنظمة الصحية، والسلامة.',
    image_url: '/images/Profile/mep.jpg',
    sort_order: 1,
  },
  {
    section: 'services',
    title: 'خطوط الإنتاج',
    description: 'تصميم وتطوير خطوط الإنتاج، تحليل الأعطال وإيجاد الحلول الجبرية لتحسين كفاءة التشغيل.',
    image_url: '/images/Profile/production_lines.jpg',
    sort_order: 2,
  },
  {
    section: 'services',
    title: 'تصميم أجزاء مخصصة',
    description: 'تصميم قطع ميكانيكية حسب الطلب وتعديل تصميمات قائمة لحل مشاكل فنية.',
    image_url: '/images/Profile/custom_parts.jpg',
    sort_order: 3,
  },
  {
    section: 'services',
    title: 'الاستشارات الهندسية',
    description: 'مراجعة التصميمات بدقة، تقديم حلول فنية للمشاكل الهندسية ودعم المشاريع بالخبرات.',
    image_url: '/images/Profile/consultancy.jpg',
    sort_order: 4,
  },
  {
    section: 'services',
    title: 'الصيانة والتشغيل',
    description: 'تشخيص الأعطال المعقدة عن بعد، دعم فني مباشر فعال، ومتابعة تشغيل الأنظمة.',
    image_url: '/images/Profile/maintenance.jpg',
    sort_order: 5,
  },
  {
    section: 'services',
    title: 'تطوير و تصميم مواقع الويب',
    description:
      'نُحوّل أفكارك إلى مواقع ويب احترافية تجمع بين التصميم العصري والبرمجة المتقنة؛ لنمنح مشروعك واجهة رقمية سريعة، متجاوبة، ومصممة خصيصاً لتحقيق النمو والتميز.',
    image_url: '/images/Profile/Software.jpg',
    sort_order: 6,
  },
  {
    section: 'portfolio',
    title: 'تصميم أنظمة التكييف لمجمع تجاري',
    description: 'حساب الأحمال الحرارية التفصيلية وتوزيع مجاري الهواء لأنظمة الشيلر والباكج وفق معايير ASHRAE.',
    image_url: '/images/mep/5978737632046943510.jpg',
    sort_order: 1,
  },
  {
    section: 'portfolio',
    title: 'تطوير خط إنتاج وتعبئة أوتوماتيكي',
    description: 'إعادة تصميم منظومة النواقل ودمج الحساسات الذكية ولوحات التحكم لتقليل الأعطال بنسبة 35%.',
    image_url: '/images/production_lines/5978737632046943518.jpg',
    sort_order: 2,
  },
  {
    section: 'portfolio',
    title: 'شبكة مكافحة الحريق لمستودعات مركزية',
    description: 'تصميم شبكات الرشاشات الأوتوماتيكية ومحطة مضخات الحريق والحسابات الهيدروليكية وفق NFPA.',
    image_url: '/images/mep/5978737632046943511.jpg',
    sort_order: 3,
  },
  {
    section: 'portfolio',
    title: 'منصة رقمية وموقع متكامل للشركات',
    description: 'تصميم وبرمجة واجهة رقمية ثنائية اللغة سريعة الاستجابة ومتوافقة مع محركات البحث.',
    image_url: '/images/Profile/Software.jpg',
    sort_order: 4,
  },
];

export default function AdminDashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  // Items state
  const [items, setItems] = useState<SiteItem[]>([]);
  const [itemsLoading, setItemsLoading] = useState(false);
  const [activeSection, setActiveSection] = useState<'all' | SiteSectionKey>('all');
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Create / Edit form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formSection, setFormSection] = useState<SiteSectionKey>('services');
  const [formTitle, setFormTitle] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formSortOrder, setFormSortOrder] = useState<number>(0);
  const [formImageUrl, setFormImageUrl] = useState<string>('');
  const [formImagePath, setFormImagePath] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [removeCurrentImage, setRemoveCurrentImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);

  // Admin Display Name (saved in Supabase user_metadata + localStorage)
  const [adminName, setAdminName] = useState<string>('');
  const [nameInput, setNameInput] = useState<string>('');
  const [needsNameSetup, setNeedsNameSetup] = useState<boolean>(false);
  const [savingName, setSavingName] = useState<boolean>(false);

  const loadItems = useCallback(async () => {
    if (!supabase) return;
    setItemsLoading(true);
    const { data, error } = await supabase
      .from('site_items')
      .select('*')
      .order('section', { ascending: true })
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });

    if (error) {
      setStatusMessage({ type: 'error', text: `تعذر جلب البيانات: ${error.message}` });
    } else {
      setItems((data as SiteItem[]) || []);
    }
    setItemsLoading(false);
  }, []);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    const resolveAdminName = (sessionUser: User | null) => {
      if (!sessionUser) {
        setAdminName('');
        setNeedsNameSetup(false);
        return;
      }
      const metaName = (sessionUser.user_metadata?.display_name as string | undefined)?.trim();
      const localName = typeof window !== 'undefined'
        ? (localStorage.getItem('miyar_admin_name') || '').trim()
        : '';
      const resolved = metaName || localName;
      if (resolved) {
        setAdminName(resolved);
        setNeedsNameSetup(false);
      } else {
        setNeedsNameSetup(true);
      }
    };

    supabase.auth.getSession().then(({ data }) => {
      const sessionUser = data.session?.user ?? null;
      setUser(sessionUser);
      resolveAdminName(sessionUser);
      setAuthLoading(false);
      if (sessionUser) {
        loadItems();
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const sessionUser = session?.user ?? null;
      setUser(sessionUser);
      resolveAdminName(sessionUser);
      if (sessionUser) {
        loadItems();
      } else {
        setItems([]);
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [loadItems]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError(null);
    setSigningIn(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setAuthError('بيانات الدخول غير صحيحة أو تعذر الاتصال بالخادم.');
    }
    setSigningIn(false);
  };

  const handleSaveAdminName = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = nameInput.trim();
    if (!clean) return;
    setSavingName(true);
    localStorage.setItem('miyar_admin_name', clean);
    if (supabase) {
      await supabase.auth.updateUser({ data: { display_name: clean } });
    }
    setAdminName(clean);
    setNeedsNameSetup(false);
    setNameInput('');
    setSavingName(false);
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    resetForm();
  };

  const resetForm = () => {
    setEditingId(null);
    setFormSection(activeSection === 'all' ? 'services' : activeSection);
    setFormTitle('');
    setFormDescription('');
    setFormSortOrder(0);
    setFormImageUrl('');
    setFormImagePath('');
    setSelectedFile(null);
    setRemoveCurrentImage(false);
  };

  const startEdit = (item: SiteItem) => {
    setEditingId(item.id);
    setFormSection((item.section as SiteSectionKey) || 'services');
    setFormTitle(item.title);
    setFormDescription(item.description || '');
    setFormSortOrder(item.sort_order ?? 0);
    setFormImageUrl(item.image_url || '');
    setFormImagePath(item.image_path || '');
    setSelectedFile(null);
    setRemoveCurrentImage(false);
    setStatusMessage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;

    if (!formTitle.trim()) {
      setStatusMessage({ type: 'error', text: 'يرجى إدخال العنوان.' });
      return;
    }

    setSaving(true);
    setStatusMessage(null);

    try {
      let nextImageUrl: string | null = formImageUrl || null;
      let nextImagePath: string | null = formImagePath || null;

      if (removeCurrentImage && formImagePath) {
        await deleteSiteImage(formImagePath);
        nextImageUrl = null;
        nextImagePath = null;
      }

      if (selectedFile) {
        const uploaded = await uploadSiteImage(selectedFile, formSection);
        if ('error' in uploaded) {
          setStatusMessage({ type: 'error', text: `فشل رفع الصورة: ${uploaded.error}` });
          setSaving(false);
          return;
        }
        if (formImagePath && formImagePath !== uploaded.path) {
          await deleteSiteImage(formImagePath);
        }
        nextImageUrl = uploaded.publicUrl;
        nextImagePath = uploaded.path;
      }

      const payload = {
        section: formSection,
        title: formTitle.trim(),
        description: formDescription.trim() || null,
        image_url: nextImageUrl,
        image_path: nextImagePath,
        sort_order: Number.isFinite(formSortOrder) ? formSortOrder : 0,
      };

      if (editingId) {
        const { error } = await supabase
          .from('site_items')
          .update(payload)
          .eq('id', editingId);

        if (error) {
          setStatusMessage({ type: 'error', text: `فشل التحديث: ${error.message}` });
        } else {
          setStatusMessage({ type: 'success', text: 'تم تحديث العنصر بنجاح.' });
          resetForm();
          await loadItems();
        }
      } else {
        const { error } = await supabase.from('site_items').insert([payload]);

        if (error) {
          setStatusMessage({ type: 'error', text: `فشلت الإضافة: ${error.message}` });
        } else {
          setStatusMessage({ type: 'success', text: 'تمت إضافة العنصر بنجاح.' });
          resetForm();
          await loadItems();
        }
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteItem = async (item: SiteItem) => {
    if (!supabase) return;
    const confirmed = window.confirm(`هل أنت متأكد من حذف "${item.title}"؟`);
    if (!confirmed) return;

    setStatusMessage(null);
    if (item.image_path) {
      await deleteSiteImage(item.image_path);
    }

    const { error } = await supabase.from('site_items').delete().eq('id', item.id);
    if (error) {
      setStatusMessage({ type: 'error', text: `فشل الحذف: ${error.message}` });
    } else {
      if (editingId === item.id) {
        resetForm();
      }
      setStatusMessage({ type: 'success', text: 'تم حذف العنصر والصورة المرتبطة به.' });
      await loadItems();
    }
  };

  const handleSeedDefaultContent = async () => {
    if (!supabase) return;
    setSeeding(true);
    setStatusMessage(null);
    const { error } = await supabase.from('site_items').insert(
      DEFAULT_SEED_ITEMS.map((item) => ({
        ...item,
        image_path: null,
      }))
    );
    if (error) {
      setStatusMessage({ type: 'error', text: `فشل الاستيراد: ${error.message}` });
    } else {
      setStatusMessage({
        type: 'success',
        text: 'تم استيراد بطاقات وصور ونصوص الموقع الحالية إلى لوحة التحكم بنجاح.',
      });
      await loadItems();
    }
    setSeeding(false);
  };

  const filteredItems =
    activeSection === 'all' ? items : items.filter((item) => item.section === activeSection);

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/50 rounded-2xl p-8 text-center shadow-lg">
          <h1 className="text-xl font-bold text-red-600 mb-3">إعدادات Supabase غير مكتملة</h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
            يرجى التأكد من وجود NEXT_PUBLIC_SUPABASE_URL و NEXT_PUBLIC_SUPABASE_ANON_KEY في متغيرات البيئة.
          </p>
          <Link href="/" className="btn-primary inline-block px-6 py-2.5 text-sm">
            العودة للموقع
          </Link>
        </div>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
        <p className="text-sm font-bold text-gray-600 dark:text-gray-300">جاري التحقق من الجلسة...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6" dir="rtl">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-8 shadow-xl">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-black text-primary mb-2">لوحة إدارة معيار - miyar</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              سجّل الدخول بحساب المدير لإدارة البطاقات والنصوص والصور
            </p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                البريد الإلكتروني
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                كلمة المرور
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {authError && (
              <p role="alert" className="text-xs font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 p-3 rounded-lg border border-red-200 dark:border-red-900">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="btn-primary w-full py-3 text-sm font-bold justify-center cursor-pointer disabled:opacity-60"
            >
              {signingIn ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link href="/" className="text-xs font-bold text-primary hover:underline">
              العودة إلى الصفحة الرئيسية
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-foreground" dir="rtl">
      {/* Admin Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-black text-primary">لوحة إدارة محتوى الموقع</h1>
            <p className="text-sm font-bold text-gray-800 dark:text-gray-100 mt-0.5">
              {adminName ? `مرحباً باشمهندس : ${adminName}` : `المسجل: ${user.email}`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {items.length === 0 && (
              <button
                type="button"
                onClick={handleSeedDefaultContent}
                disabled={seeding}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
              >
                {seeding ? 'جاري الاستيراد...' : 'استيراد محتوى وصور الموقع الحالي'}
              </button>
            )}
            <Link
              href="/"
              className="px-4 py-2 rounded-xl border border-gray-300 dark:border-slate-700 text-xs font-bold text-gray-700 dark:text-gray-200 hover:border-primary transition-colors"
            >
              عرض الموقع العام
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              تسجيل الخروج
            </button>
          </div>
        </div>
      </header>

      {needsNameSetup && (
        <div className="bg-blue-50 dark:bg-blue-950/40 border-b border-blue-200 dark:border-blue-900 px-6 py-4">
          <form
            onSubmit={handleSaveAdminName}
            className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3"
          >
            <label htmlFor="admin-display-name" className="text-sm font-bold text-gray-800 dark:text-gray-100">
              مرحباً بك في أول دخول! أدخل اسمك ليتم حفظه والترحيب بك عند كل دخول:
            </label>
            <div className="flex items-center gap-2 flex-grow sm:flex-grow-0">
              <input
                id="admin-display-name"
                type="text"
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="مثال: حمزة"
                className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                disabled={savingName}
                className="btn-primary px-4 py-2 text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                {savingName ? 'جاري الحفظ...' : 'حفظ الاسم'}
              </button>
            </div>
          </form>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Column */}
        <section className="lg:col-span-5">
          <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm sticky top-24">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-gray-100 dark:border-slate-800">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                {editingId ? 'تعديل العنصر' : 'إضافة بطاقة أو نص جديد'}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs font-bold text-gray-500 hover:text-primary cursor-pointer"
                >
                  إلغاء التعديل
                </button>
              )}
            </div>

            <form onSubmit={handleSaveItem} className="flex flex-col gap-4">
              <div>
                <label htmlFor="item-section" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  القسم (section)
                </label>
                <select
                  id="item-section"
                  value={formSection}
                  onChange={(e) => setFormSection(e.target.value as SiteSectionKey)}
                  className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {SITE_SECTIONS.map((sec) => (
                    <option key={sec.key} value={sec.key}>
                      {sec.labelAr} ({sec.key})
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
                  {SITE_SECTIONS.find((s) => s.key === formSection)?.hintAr}
                </p>
              </div>

              <div>
                <label htmlFor="item-title" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  {formSection === 'texts' ? 'مفتاح النص أو العنوان (title)' : 'العنوان (title)'}
                </label>
                {formSection === 'texts' && (
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {[
                      { key: 'hero_description', label: 'وصف الواجهة الرئيسية' },
                      { key: 'about_heading', label: 'عنوان من نحن' },
                      { key: 'about_description', label: 'نص من نحن' },
                      { key: 'portfolio_stat1_value', label: 'عدد المشاريع المنجزة' },
                      { key: 'portfolio_stat1_label', label: 'وصف المشاريع المنجزة' },
                      { key: 'portfolio_stat2_value', label: 'نسبة الالتزام بالكود' },
                      { key: 'portfolio_stat3_value', label: 'نسبة تحسين الكفاءة' },
                      { key: 'portfolio_stat4_value', label: 'رقم الدعم الفني' },
                    ].map((preset) => (
                      <button
                        key={preset.key}
                        type="button"
                        onClick={() => setFormTitle(preset.key)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                          formTitle === preset.key
                            ? 'bg-primary text-white border-primary'
                            : 'bg-slate-50 dark:bg-slate-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-slate-700 hover:border-primary'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                )}
                <input
                  id="item-title"
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder={formSection === 'texts' ? 'اختر من الأزرار أعلاه أو اكتب عنواناً...' : 'أدخل عنوان البطاقة أو القسم...'}
                  className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="item-desc" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  الوصف أو النص (description)
                </label>
                <textarea
                  id="item-desc"
                  rows={4}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="أدخل الوصف المختصر أو المحتوى النصي..."
                  className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="item-order" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  ترتيب العرض (sort_order)
                </label>
                <input
                  id="item-order"
                  type="number"
                  value={formSortOrder}
                  onChange={(e) => setFormSortOrder(Number(e.target.value))}
                  className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="item-image" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  الصورة (تُرفع إلى site-images)
                </label>
                <input
                  id="item-image"
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setSelectedFile(file);
                    if (file) setRemoveCurrentImage(false);
                  }}
                  className="w-full text-xs text-gray-600 dark:text-gray-300 file:me-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-primary/10 file:text-primary file:font-bold hover:file:bg-primary/20 cursor-pointer"
                />

                {formImageUrl && !removeCurrentImage && !selectedFile && (
                  <div className="mt-3 p-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex items-center justify-between gap-3">
                    <img
                      src={formImageUrl}
                      alt={formTitle || 'preview'}
                      className="w-16 h-16 object-cover rounded-lg border border-gray-200 dark:border-slate-700"
                    />
                    <button
                      type="button"
                      onClick={() => setRemoveCurrentImage(true)}
                      className="px-3 py-1.5 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold hover:bg-red-500/20 cursor-pointer"
                    >
                      حذف الصورة
                    </button>
                  </div>
                )}

                {selectedFile && (
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-2">
                    تم اختيار صورة جديدة: {selectedFile.name}
                  </p>
                )}
              </div>

              {statusMessage && (
                <p
                  role="alert"
                  className={`text-xs font-bold p-3 rounded-xl border ${
                    statusMessage.type === 'error'
                      ? 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900 text-red-600 dark:text-red-300'
                      : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  {statusMessage.text}
                </p>
              )}

              <button
                type="submit"
                disabled={saving}
                className="btn-primary w-full py-3 text-sm font-bold justify-center cursor-pointer disabled:opacity-60"
              >
                {saving ? 'جاري الحفظ...' : editingId ? 'حفظ التعديلات' : 'إضافة العنصر'}
              </button>
            </form>
          </div>
        </section>

        {/* Items List Column */}
        <section className="lg:col-span-7">
          <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-4 mb-6 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveSection('all')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeSection === 'all'
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                الكل ({items.length})
              </button>
            </div>

            <div>
              <p className="text-[11px] font-bold text-gray-400 mb-1.5">الصفحة الرئيسية</p>
              <div className="flex flex-wrap gap-2">
                {SITE_SECTIONS.filter((s) => s.group === 'home').map((sec) => {
                  const count = items.filter((i) => i.section === sec.key).length;
                  return (
                    <button
                      type="button"
                      key={sec.key}
                      onClick={() => {
                        setActiveSection(sec.key);
                        if (!editingId) setFormSection(sec.key);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeSection === sec.key
                          ? 'bg-primary text-white shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {sec.labelAr} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold text-gray-400 mb-1.5">صفحات الخدمات الفرعية</p>
              <div className="flex flex-wrap gap-2">
                {SITE_SECTIONS.filter((s) => s.group === 'services_pages').map((sec) => {
                  const count = items.filter((i) => i.section === sec.key).length;
                  return (
                    <button
                      type="button"
                      key={sec.key}
                      onClick={() => {
                        setActiveSection(sec.key);
                        if (!editingId) setFormSection(sec.key);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeSection === sec.key
                          ? 'bg-primary text-white shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {sec.labelAr} ({count})
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {itemsLoading ? (
            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-10 text-center text-sm text-gray-500">
              جاري تحميل العناصر...
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-10 text-center">
              <p className="text-sm font-bold text-gray-600 dark:text-gray-300 mb-1">
                لا توجد عناصر مضافة في هذا القسم بعد
              </p>
              <p className="text-xs text-gray-400">
                يمكنك إضافة بطاقات أو نصوص جديدة من النموذج المجاور، وسيعرض الموقع العام البيانات الافتراضية تلقائياً حتى تتم الإضافة.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs flex flex-col sm:flex-row items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-4 flex-grow">
                    {item.image_url && (
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="w-20 h-20 object-cover rounded-xl border border-gray-200 dark:border-slate-700 shrink-0"
                      />
                    )}
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="px-2.5 py-0.5 rounded-md bg-primary/10 text-primary text-[11px] font-bold">
                          {item.section}
                        </span>
                        <span className="text-[11px] text-gray-400">
                          ترتيب: {item.sort_order}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="px-3.5 py-2 rounded-xl border border-primary/30 text-primary text-xs font-bold hover:bg-primary hover:text-white transition-colors cursor-pointer"
                    >
                      تعديل
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteItem(item)}
                      className="px-3.5 py-2 rounded-xl border border-red-300 dark:border-red-900 text-red-600 dark:text-red-400 text-xs font-bold hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
