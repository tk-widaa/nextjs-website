"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import {
  supabase,
  uploadSiteImage,
  deleteSiteImage,
  logAdminActivity,
  SITE_SECTIONS,
  SiteItem,
  SiteSectionKey,
} from '../../lib/supabase';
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
  CommentRecord,
  SiteVisitRecord,
  ActivityLogRecord,
} from '../../lib/cmsDefaults';
import { INACTIVITY_TIMEOUT_MS } from '../../lib/cmsValidation';
import { SERVICE_ICON_OPTIONS } from '../../components/ServiceIcon';
import { useApp } from '../../context/AppContext';
import AdminConfirmModal from './AdminConfirmModal';

type AdminTab =
  | 'dashboard'
  | 'home'
  | 'about'
  | 'services'
  | 'projects'
  | 'tools'
  | 'contacts'
  | 'comments'
  | 'footer_legal'
  | 'languages'
  | 'subpages'
  | 'settings';

const NAV_TABS: Array<{ key: AdminTab; label: string }> = [
  { key: 'dashboard', label: 'لوحة المعلومات' },
  { key: 'home', label: 'الصفحة الرئيسية' },
  { key: 'about', label: 'من نحن' },
  { key: 'services', label: 'إدارة الخدمات' },
  { key: 'projects', label: 'المشاريع والإنجازات' },
  { key: 'tools', label: 'الأدوات الهندسية' },
  { key: 'contacts', label: 'بيانات التواصل' },
  { key: 'comments', label: 'التعليقات والآراء' },
  { key: 'footer_legal', label: 'التذييل والصفحات القانونية' },
  { key: 'languages', label: 'إدارة اللغات والنصوص' },
  { key: 'subpages', label: 'صفحات الخدمات الفرعية' },
  { key: 'settings', label: 'إعدادات الموقع' },
];

interface AdminDashboardProps {
  user: { id: string; email: string; display_name?: string };
  onLogout: (expiredMsg?: string) => void;
}

export default function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const { refreshCmsData } = useApp();

  const [tab, setTab] = useState<AdminTab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [migrating, setMigrating] = useState(false);
  const [schemaNotice, setSchemaNotice] = useState<string | null>(null);

  // Admin Greeting Name
  const [adminName, setAdminName] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [needsName, setNeedsName] = useState(false);

  // 15-minute Inactivity Timer (does NOT reset on mousemove alone)
  const lastActivityRef = useRef<number>(Date.now());
  const lastHeartbeatRef = useRef<number>(Date.now());
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    Math.floor(INACTIVITY_TIMEOUT_MS / 1000)
  );

  // Confirm delete modal
  const [confirmState, setConfirmState] = useState<{
    open: boolean;
    title: string;
    message: string;
    onConfirm: () => Promise<void>;
  } | null>(null);

  // CMS Data States
  const [settings, setSettings] = useState<SiteSettingsRecord>(DEFAULT_SITE_SETTINGS);
  const [contents, setContents] = useState<SiteContentRecord[]>(DEFAULT_SITE_CONTENTS);
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [tools, setTools] = useState<EngineeringToolRecord[]>([]);
  const [contacts, setContacts] = useState<ContactInfoRecord[]>([]);
  const [comments, setComments] = useState<CommentRecord[]>([]);
  const [visits, setVisits] = useState<SiteVisitRecord[]>([]);
  const [logs, setLogs] = useState<ActivityLogRecord[]>([]);
  const [siteItems, setSiteItems] = useState<SiteItem[]>([]);

  // Searches & Filters
  const [serviceSearch, setServiceSearch] = useState('');
  const [projectSearch, setProjectSearch] = useState('');
  const [contentSearch, setContentSearch] = useState('');
  const [commentFilter, setCommentFilter] = useState<'all' | 'pending' | 'approved'>('all');
  const [subpageFilter, setSubpageFilter] = useState<'all' | SiteSectionKey>('all');

  // Form states: Service
  const [srvEditId, setSrvEditId] = useState<string | null>(null);
  const [srvTitleAr, setSrvTitleAr] = useState('');
  const [srvTitleEn, setSrvTitleEn] = useState('');
  const [srvDescAr, setSrvDescAr] = useState('');
  const [srvDescEn, setSrvDescEn] = useState('');
  const [srvSlug, setSrvSlug] = useState('');
  const [srvHref, setSrvHref] = useState('/#contact');
  const [srvIcon, setSrvIcon] = useState('mep');
  const [srvOrder, setSrvOrder] = useState(0);
  const [srvVisible, setSrvVisible] = useState(true);
  const [srvFile, setSrvFile] = useState<File | null>(null);
  const [srvPreview, setSrvPreview] = useState<string>('');
  const [srvImgPath, setSrvImgPath] = useState<string | null>(null);

  // Form states: Project
  const [prjEditId, setPrjEditId] = useState<string | null>(null);
  const [prjTitleAr, setPrjTitleAr] = useState('');
  const [prjTitleEn, setPrjTitleEn] = useState('');
  const [prjDescAr, setPrjDescAr] = useState('');
  const [prjDescEn, setPrjDescEn] = useState('');
  const [prjCatKey, setPrjCatKey] = useState('mep');
  const [prjCatAr, setPrjCatAr] = useState('');
  const [prjCatEn, setPrjCatEn] = useState('');
  const [prjMetricAr, setPrjMetricAr] = useState('');
  const [prjMetricEn, setPrjMetricEn] = useState('');
  const [prjTags, setPrjTags] = useState('');
  const [prjServiceVal, setPrjServiceVal] = useState('استشارة هندسية');
  const [prjOrder, setPrjOrder] = useState(0);
  const [prjVisible, setPrjVisible] = useState(true);
  const [prjFile, setPrjFile] = useState<File | null>(null);
  const [prjGalleryFiles, setPrjGalleryFiles] = useState<File[]>([]);
  const [prjPreview, setPrjPreview] = useState('');
  const [prjImgPath, setPrjImgPath] = useState<string | null>(null);
  const [prjGalleryUrls, setPrjGalleryUrls] = useState<string[]>([]);

  // Form states: Tool
  const [toolEditId, setToolEditId] = useState<string | null>(null);
  const [toolTitleAr, setToolTitleAr] = useState('');
  const [toolTitleEn, setToolTitleEn] = useState('');
  const [toolDescAr, setToolDescAr] = useState('');
  const [toolDescEn, setToolDescEn] = useState('');
  const [toolInputAr, setToolInputAr] = useState('');
  const [toolInputEn, setToolInputEn] = useState('');
  const [toolBtnAr, setToolBtnAr] = useState('احسب');
  const [toolBtnEn, setToolBtnEn] = useState('Calculate');
  const [toolResAr, setToolResAr] = useState('النتيجة التقديرية');
  const [toolResEn, setToolResEn] = useState('Estimated Result');
  const [toolUnitAr, setToolUnitAr] = useState('');
  const [toolUnitEn, setToolUnitEn] = useState('');
  const [toolDivisor, setToolDivisor] = useState(12);
  const [toolMode, setToolMode] = useState<'divide_round' | 'divide_ceil' | 'custom_link'>('divide_round');
  const [toolCustomUrl, setToolCustomUrl] = useState('');
  const [toolOrder, setToolOrder] = useState(0);
  const [toolVisible, setToolVisible] = useState(true);

  // Form states: Contact Info
  const [cntEditId, setCntEditId] = useState<string | null>(null);
  const [cntType, setCntType] = useState<ContactInfoRecord['type']>('whatsapp');
  const [cntLabelAr, setCntLabelAr] = useState('');
  const [cntLabelEn, setCntLabelEn] = useState('');
  const [cntValue, setCntValue] = useState('');
  const [cntUrl, setCntUrl] = useState('');
  const [cntOrder, setCntOrder] = useState(0);
  const [cntVisible, setCntVisible] = useState(true);

  // Form states: Subpage site_items
  const [siEditId, setSiEditId] = useState<string | null>(null);
  const [siSection, setSiSection] = useState<SiteSectionKey>('software_websites');
  const [siTitle, setSiTitle] = useState('');
  const [siDesc, setSiDesc] = useState('');
  const [siOrder, setSiOrder] = useState(0);
  const [siFile, setSiFile] = useState<File | null>(null);
  const [siPreview, setSiPreview] = useState('');
  const [siImgPath, setSiImgPath] = useState<string | null>(null);

  // Settings image upload previews
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [heroFile, setHeroFile] = useState<File | null>(null);
  const [ogFile, setOgFile] = useState<File | null>(null);

  const showToast = useCallback((type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 5000);
  }, []);

  // Resolve Admin Name
  useEffect(() => {
    const saved =
      user.display_name?.trim() ||
      (typeof window !== 'undefined' ? localStorage.getItem('miyar_admin_name')?.trim() : '') ||
      '';
    if (saved) {
      setAdminName(saved);
      setNeedsName(false);
    } else {
      setNeedsName(true);
    }
  }, [user.display_name]);

  // 15-minute Inactivity Tracking + Server Heartbeat (excludes mousemove!)
  useEffect(() => {
    const registerActivity = () => {
      const now = Date.now();
      lastActivityRef.current = now;
      setRemainingSeconds(Math.floor(INACTIVITY_TIMEOUT_MS / 1000));

      // Throttle server heartbeat to once every 60 seconds
      if (now - lastHeartbeatRef.current >= 60_000) {
        lastHeartbeatRef.current = now;
        fetch('/api/admin/auth/heartbeat', { method: 'POST' })
          .then(async (res) => {
            if (res.status === 401) {
              const data = (await res.json().catch(() => ({}))) as { error?: string };
              onLogout(data.error || 'انتهت الجلسة بسبب عدم النشاط لمدة 15 دقيقة.');
            }
          })
          .catch(() => {});
      }
    };

    const events = ['click', 'keydown', 'input', 'change', 'submit', 'touchstart', 'scroll'];
    events.forEach((evt) => window.addEventListener(evt, registerActivity, { passive: true }));

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - lastActivityRef.current;
      const rem = Math.max(0, Math.floor((INACTIVITY_TIMEOUT_MS - elapsed) / 1000));
      setRemainingSeconds(rem);
      if (elapsed >= INACTIVITY_TIMEOUT_MS) {
        onLogout('انتهت الجلسة بسبب عدم النشاط لمدة 15 دقيقة.');
      }
    }, 1000);

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, registerActivity));
      window.clearInterval(interval);
    };
  }, [onLogout]);

  // Fetch all CMS tables
  const loadAll = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    setSchemaNotice(null);

    const [
      settingsRes,
      contentsRes,
      servicesRes,
      projectsRes,
      toolsRes,
      contactsRes,
      commentsRes,
      visitsRes,
      logsRes,
      itemsRes,
    ] = await Promise.all([
      supabase.from('site_settings').select('*').eq('id', 'main').maybeSingle(),
      supabase.from('site_contents').select('*').order('page_group').order('key'),
      supabase.from('services').select('*').order('sort_order'),
      supabase.from('projects').select('*').order('sort_order'),
      supabase.from('engineering_tools').select('*').order('sort_order'),
      supabase.from('contact_info').select('*').order('sort_order'),
      supabase.from('comments').select('*').order('created_at', { ascending: false }),
      supabase.from('site_visits').select('*').order('visited_at', { ascending: false }).limit(500),
      supabase.from('activity_logs').select('*').order('created_at', { ascending: false }).limit(20),
      supabase.from('site_items').select('*').order('section').order('sort_order'),
    ]);

    const missingTables: string[] = [];
    if (settingsRes.error) missingTables.push('site_settings');
    if (contentsRes.error) missingTables.push('site_contents');
    if (servicesRes.error) missingTables.push('services');
    if (projectsRes.error) missingTables.push('projects');
    if (toolsRes.error) missingTables.push('engineering_tools');
    if (contactsRes.error) missingTables.push('contact_info');
    if (commentsRes.error) missingTables.push('comments');
    if (visitsRes.error) missingTables.push('site_visits');
    if (logsRes.error) missingTables.push('activity_logs');

    if (missingTables.length > 0) {
      setSchemaNotice(
        `بعض جداول النظام غير منشأة بعد في Supabase (${missingTables.join(', ')}). يرجى تشغيل ملف supabase/full_cms_schema.sql داخل SQL Editor في Supabase ثم تحديث الصفحة.`
      );
    }

    if (settingsRes.data) {
      setSettings({ ...DEFAULT_SITE_SETTINGS, ...(settingsRes.data as SiteSettingsRecord) });
    }
    if (contentsRes.data && contentsRes.data.length > 0) {
      // Merge DB rows with any default keys not yet seeded
      const map = new Map<string, SiteContentRecord>();
      DEFAULT_SITE_CONTENTS.forEach((c) => map.set(c.key, c));
      (contentsRes.data as SiteContentRecord[]).forEach((c) => map.set(c.key, c));
      setContents(Array.from(map.values()));
    }
    if (servicesRes.data) setServices(servicesRes.data as ServiceRecord[]);
    if (projectsRes.data) {
      setProjects(
        (projectsRes.data as ProjectRecord[]).map((p) => ({
          ...p,
          tags: Array.isArray(p.tags) ? p.tags : [],
          gallery_urls: Array.isArray(p.gallery_urls) ? p.gallery_urls : [],
        }))
      );
    }
    if (toolsRes.data) setTools(toolsRes.data as EngineeringToolRecord[]);
    if (contactsRes.data) setContacts(contactsRes.data as ContactInfoRecord[]);
    if (commentsRes.data) setComments(commentsRes.data as CommentRecord[]);
    if (visitsRes.data) setVisits(visitsRes.data as SiteVisitRecord[]);
    if (logsRes.data) setLogs(logsRes.data as ActivityLogRecord[]);
    if (itemsRes.data) setSiteItems(itemsRes.data as SiteItem[]);

    setLoading(false);
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const saveAdminName = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = nameInput.trim();
    if (!clean) return;
    localStorage.setItem('miyar_admin_name', clean);
    if (supabase) {
      await supabase.auth.updateUser({ data: { display_name: clean } });
    }
    setAdminName(clean);
    setNeedsName(false);
    setNameInput('');
    showToast('success', 'تم حفظ الاسم بنجاح.');
  };

  // Safe One-Click Migration (only inserts into empty tables!)
  const handleMigrateDefaults = async () => {
    if (!supabase) return;
    setMigrating(true);
    try {
      const migrated: string[] = [];

      const { data: exSettings } = await supabase.from('site_settings').select('id').eq('id', 'main').maybeSingle();
      if (!exSettings) {
        const { error } = await supabase.from('site_settings').insert([DEFAULT_SITE_SETTINGS]);
        if (!error) migrated.push('site_settings');
      }

      const { count: cCount } = await supabase.from('site_contents').select('*', { count: 'exact', head: true });
      if (!cCount) {
        const { error } = await supabase.from('site_contents').insert(DEFAULT_SITE_CONTENTS);
        if (!error) migrated.push('site_contents');
      }

      const { count: cntCount } = await supabase.from('contact_info').select('*', { count: 'exact', head: true });
      if (!cntCount) {
        const { error } = await supabase.from('contact_info').insert(
          DEFAULT_CONTACT_INFO.map(({ id: _unused, ...rest }) => {
            void _unused;
            return rest;
          })
        );
        if (!error) migrated.push('contact_info');
      }

      const { count: sCount } = await supabase.from('services').select('*', { count: 'exact', head: true });
      if (!sCount) {
        const { error } = await supabase.from('services').insert(
          DEFAULT_SERVICES.map(({ id: _unused, ...rest }) => {
            void _unused;
            return rest;
          })
        );
        if (!error) migrated.push('services');
      }

      const { count: pCount } = await supabase.from('projects').select('*', { count: 'exact', head: true });
      if (!pCount) {
        const { error } = await supabase.from('projects').insert(
          DEFAULT_PROJECTS.map(({ id: _unused, ...rest }) => {
            void _unused;
            return rest;
          })
        );
        if (!error) migrated.push('projects');
      }

      const { count: tCount } = await supabase.from('engineering_tools').select('*', { count: 'exact', head: true });
      if (!tCount) {
        const { error } = await supabase.from('engineering_tools').insert(
          DEFAULT_ENGINEERING_TOOLS.map(({ id: _unused, ...rest }) => {
            void _unused;
            return rest;
          })
        );
        if (!error) migrated.push('engineering_tools');
      }

      await logAdminActivity(
        user.email,
        'MIGRATE',
        'settings',
        migrated.length > 0 ? `ترحيل البيانات: ${migrated.join(', ')}` : 'البيانات مرحلة مسبقاً'
      );
      await loadAll();
      await refreshCmsData();
      showToast(
        'success',
        migrated.length > 0
          ? `تم ترحيل الجداول بنجاح: ${migrated.join('، ')}`
          : 'جميع الجداول تحتوي بالفعل على بيانات ولم يتم استبدال شيء.'
      );
    } catch {
      showToast('error', 'تعذر ترحيل البيانات. تأكد من تنفيذ ملف full_cms_schema.sql أولاً.');
    } finally {
      setMigrating(false);
    }
  };

  // --- Save Content Key Helper ---
  const saveContentRow = async (row: SiteContentRecord) => {
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase.from('site_contents').upsert({
      key: row.key,
      page_group: row.page_group,
      label_ar: row.label_ar,
      value_ar: row.value_ar,
      value_en: row.value_en,
      updated_at: new Date().toISOString(),
    });
    if (error) {
      showToast('error', `فشل حفظ النص: ${error.message}`);
    } else {
      await logAdminActivity(user.email, 'UPDATE', row.page_group, `تعديل النص: ${row.label_ar || row.key}`);
      await refreshCmsData();
      showToast('success', `تم حفظ "${row.label_ar || row.key}" بنجاح.`);
    }
    setBusy(false);
  };

  // --- Save Site Settings ---
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);

    try {
      const next = { ...settings };

      if (logoFile) {
        const up = await uploadSiteImage(logoFile, 'branding');
        if ('error' in up) throw new Error(up.error);
        if (next.logo_path) await deleteSiteImage(next.logo_path);
        next.logo_url = up.publicUrl;
        next.logo_path = up.path;
      }

      if (heroFile) {
        const up = await uploadSiteImage(heroFile, 'hero');
        if ('error' in up) throw new Error(up.error);
        if (next.hero_image_path) await deleteSiteImage(next.hero_image_path);
        next.hero_image_url = up.publicUrl;
        next.hero_image_path = up.path;
      }

      if (ogFile) {
        const up = await uploadSiteImage(ogFile, 'seo');
        if ('error' in up) throw new Error(up.error);
        if (next.og_image_path) await deleteSiteImage(next.og_image_path);
        next.og_image_url = up.publicUrl;
        next.og_image_path = up.path;
      }

      const { error } = await supabase.from('site_settings').upsert({
        ...next,
        id: 'main',
        updated_at: new Date().toISOString(),
      });

      if (error) throw new Error(error.message);

      setSettings(next);
      setLogoFile(null);
      setHeroFile(null);
      setOgFile(null);
      await logAdminActivity(user.email, 'UPDATE', 'settings', 'تحديث إعدادات الموقع والشعار وSEO');
      await loadAll();
      await refreshCmsData();
      showToast('success', 'تم حفظ إعدادات الموقع بنجاح.');
    } catch (err) {
      showToast('error', `فشل حفظ الإعدادات: ${err instanceof Error ? err.message : 'خطأ غير معروف'}`);
    } finally {
      setBusy(false);
    }
  };

  // --- Services CRUD ---
  const resetServiceForm = () => {
    setSrvEditId(null);
    setSrvTitleAr('');
    setSrvTitleEn('');
    setSrvDescAr('');
    setSrvDescEn('');
    setSrvSlug('');
    setSrvHref('/#contact');
    setSrvIcon('mep');
    setSrvOrder(services.length + 1);
    setSrvVisible(true);
    setSrvFile(null);
    setSrvPreview('');
    setSrvImgPath(null);
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !srvTitleAr.trim()) {
      showToast('error', 'يرجى إدخال عنوان الخدمة بالعربية.');
      return;
    }
    setBusy(true);
    try {
      let image_url: string | null = srvPreview || null;
      let image_path: string | null = srvImgPath;
      if (srvFile) {
        const up = await uploadSiteImage(srvFile, 'services');
        if ('error' in up) throw new Error(up.error);
        if (image_path) await deleteSiteImage(image_path);
        image_url = up.publicUrl;
        image_path = up.path;
      }

      const payload = {
        slug: srvSlug.trim() || `service-${Date.now()}`,
        title_ar: srvTitleAr.trim(),
        title_en: srvTitleEn.trim() || srvTitleAr.trim(),
        description_ar: srvDescAr.trim(),
        description_en: srvDescEn.trim(),
        icon_key: srvIcon,
        href: srvHref.trim() || '/#contact',
        image_url,
        image_path,
        sort_order: Number(srvOrder) || 0,
        is_visible: srvVisible,
        updated_at: new Date().toISOString(),
      };

      if (srvEditId) {
        const { error } = await supabase.from('services').update(payload).eq('id', srvEditId);
        if (error) throw new Error(error.message);
        await logAdminActivity(user.email, 'UPDATE', 'services', `تعديل خدمة: ${payload.title_ar}`);
        showToast('success', 'تم تحديث الخدمة بنجاح.');
      } else {
        const { error } = await supabase.from('services').insert([payload]);
        if (error) throw new Error(error.message);
        await logAdminActivity(user.email, 'CREATE', 'services', `إضافة خدمة: ${payload.title_ar}`);
        showToast('success', 'تمت إضافة الخدمة بنجاح.');
      }

      resetServiceForm();
      await loadAll();
      await refreshCmsData();
    } catch (err) {
      showToast('error', `فشل حفظ الخدمة: ${err instanceof Error ? err.message : 'خطأ'}`);
    } finally {
      setBusy(false);
    }
  };

  // --- Projects CRUD ---
  const resetProjectForm = () => {
    setPrjEditId(null);
    setPrjTitleAr('');
    setPrjTitleEn('');
    setPrjDescAr('');
    setPrjDescEn('');
    setPrjCatKey('mep');
    setPrjCatAr('');
    setPrjCatEn('');
    setPrjMetricAr('');
    setPrjMetricEn('');
    setPrjTags('');
    setPrjServiceVal('استشارة هندسية');
    setPrjOrder(projects.length + 1);
    setPrjVisible(true);
    setPrjFile(null);
    setPrjGalleryFiles([]);
    setPrjPreview('');
    setPrjImgPath(null);
    setPrjGalleryUrls([]);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !prjTitleAr.trim()) {
      showToast('error', 'يرجى إدخال اسم المشروع بالعربية.');
      return;
    }
    setBusy(true);
    try {
      let image_url: string | null = prjPreview || null;
      let image_path: string | null = prjImgPath;
      if (prjFile) {
        const up = await uploadSiteImage(prjFile, 'projects');
        if ('error' in up) throw new Error(up.error);
        if (image_path) await deleteSiteImage(image_path);
        image_url = up.publicUrl;
        image_path = up.path;
      }

      const gallery_urls = [...prjGalleryUrls];
      for (const f of prjGalleryFiles) {
        const up = await uploadSiteImage(f, 'projects');
        if (!('error' in up)) {
          gallery_urls.push(up.publicUrl);
        }
      }

      const payload = {
        category_key: prjCatKey,
        category_label_ar: prjCatAr.trim(),
        category_label_en: prjCatEn.trim(),
        metric_badge_ar: prjMetricAr.trim(),
        metric_badge_en: prjMetricEn.trim(),
        title_ar: prjTitleAr.trim(),
        title_en: prjTitleEn.trim() || prjTitleAr.trim(),
        description_ar: prjDescAr.trim(),
        description_en: prjDescEn.trim(),
        tags: prjTags
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        service_value: prjServiceVal.trim() || 'استشارة هندسية',
        image_url,
        image_path,
        gallery_urls,
        sort_order: Number(prjOrder) || 0,
        is_visible: prjVisible,
        updated_at: new Date().toISOString(),
      };

      if (prjEditId) {
        const { error } = await supabase.from('projects').update(payload).eq('id', prjEditId);
        if (error) throw new Error(error.message);
        await logAdminActivity(user.email, 'UPDATE', 'projects', `تعديل مشروع: ${payload.title_ar}`);
        showToast('success', 'تم تحديث المشروع بنجاح.');
      } else {
        const { error } = await supabase.from('projects').insert([payload]);
        if (error) throw new Error(error.message);
        await logAdminActivity(user.email, 'CREATE', 'projects', `إضافة مشروع: ${payload.title_ar}`);
        showToast('success', 'تمت إضافة المشروع بنجاح.');
      }

      resetProjectForm();
      await loadAll();
      await refreshCmsData();
    } catch (err) {
      showToast('error', `فشل حفظ المشروع: ${err instanceof Error ? err.message : 'خطأ'}`);
    } finally {
      setBusy(false);
    }
  };

  // --- Tools CRUD ---
  const resetToolForm = () => {
    setToolEditId(null);
    setToolTitleAr('');
    setToolTitleEn('');
    setToolDescAr('');
    setToolDescEn('');
    setToolInputAr('');
    setToolInputEn('');
    setToolBtnAr('احسب');
    setToolBtnEn('Calculate');
    setToolResAr('النتيجة التقديرية');
    setToolResEn('Estimated Result');
    setToolUnitAr('');
    setToolUnitEn('');
    setToolDivisor(12);
    setToolMode('divide_round');
    setToolCustomUrl('');
    setToolOrder(tools.length + 1);
    setToolVisible(true);
  };

  const handleSaveTool = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !toolTitleAr.trim()) {
      showToast('error', 'يرجى إدخال عنوان الأداة الهندسية.');
      return;
    }
    setBusy(true);
    try {
      const payload = {
        tool_key: `tool_${Date.now()}`,
        title_ar: toolTitleAr.trim(),
        title_en: toolTitleEn.trim() || toolTitleAr.trim(),
        description_ar: toolDescAr.trim(),
        description_en: toolDescEn.trim(),
        input_label_ar: toolInputAr.trim(),
        input_label_en: toolInputEn.trim(),
        placeholder_ar: 'مثال: 100',
        placeholder_en: 'Example: 100',
        button_label_ar: toolBtnAr.trim() || 'احسب',
        button_label_en: toolBtnEn.trim() || 'Calculate',
        result_label_ar: toolResAr.trim() || 'النتيجة التقديرية',
        result_label_en: toolResEn.trim() || 'Estimated Result',
        unit_label_ar: toolUnitAr.trim(),
        unit_label_en: toolUnitEn.trim(),
        formula_divisor: Number(toolDivisor) || 12,
        formula_mode: toolMode,
        custom_url: toolCustomUrl.trim() || null,
        is_visible: toolVisible,
        sort_order: Number(toolOrder) || 0,
        updated_at: new Date().toISOString(),
      };

      if (toolEditId) {
        const { tool_key: _tk, ...upd } = payload;
        void _tk;
        const { error } = await supabase.from('engineering_tools').update(upd).eq('id', toolEditId);
        if (error) throw new Error(error.message);
        await logAdminActivity(user.email, 'UPDATE', 'tools', `تعديل أداة: ${payload.title_ar}`);
        showToast('success', 'تم تحديث الأداة الهندسية بنجاح.');
      } else {
        const { error } = await supabase.from('engineering_tools').insert([payload]);
        if (error) throw new Error(error.message);
        await logAdminActivity(user.email, 'CREATE', 'tools', `إضافة أداة: ${payload.title_ar}`);
        showToast('success', 'تمت إضافة الأداة الهندسية بنجاح.');
      }
      resetToolForm();
      await loadAll();
      await refreshCmsData();
    } catch (err) {
      showToast('error', `فشل حفظ الأداة: ${err instanceof Error ? err.message : 'خطأ'}`);
    } finally {
      setBusy(false);
    }
  };

  // --- Contacts CRUD ---
  const resetContactForm = () => {
    setCntEditId(null);
    setCntType('whatsapp');
    setCntLabelAr('');
    setCntLabelEn('');
    setCntValue('');
    setCntUrl('');
    setCntOrder(contacts.length + 1);
    setCntVisible(true);
  };

  const handleSaveContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !cntLabelAr.trim() || !cntValue.trim()) {
      showToast('error', 'يرجى إدخال اسم وسيلة التواصل وقيمتها.');
      return;
    }
    setBusy(true);
    try {
      const payload = {
        type: cntType,
        label_ar: cntLabelAr.trim(),
        label_en: cntLabelEn.trim() || cntLabelAr.trim(),
        value: cntValue.trim(),
        url: cntUrl.trim() || null,
        sort_order: Number(cntOrder) || 0,
        is_visible: cntVisible,
        updated_at: new Date().toISOString(),
      };

      if (cntEditId) {
        const { error } = await supabase.from('contact_info').update(payload).eq('id', cntEditId);
        if (error) throw new Error(error.message);
        await logAdminActivity(user.email, 'UPDATE', 'contacts', `تعديل تواصل: ${payload.label_ar}`);
        showToast('success', 'تم تحديث بيانات التواصل وتطبيقها على كل الموقع.');
      } else {
        const { error } = await supabase.from('contact_info').insert([payload]);
        if (error) throw new Error(error.message);
        await logAdminActivity(user.email, 'CREATE', 'contacts', `إضافة تواصل: ${payload.label_ar}`);
        showToast('success', 'تمت إضافة وسيلة التواصل بنجاح.');
      }
      resetContactForm();
      await loadAll();
      await refreshCmsData();
    } catch (err) {
      showToast('error', `فشل الحفظ: ${err instanceof Error ? err.message : 'خطأ'}`);
    } finally {
      setBusy(false);
    }
  };

  // --- Subpages site_items CRUD ---
  const resetSubpageForm = () => {
    setSiEditId(null);
    setSiSection('software_websites');
    setSiTitle('');
    setSiDesc('');
    setSiOrder(0);
    setSiFile(null);
    setSiPreview('');
    setSiImgPath(null);
  };

  const handleSaveSubpageItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !siTitle.trim()) {
      showToast('error', 'يرجى إدخال العنوان.');
      return;
    }
    setBusy(true);
    try {
      let image_url: string | null = siPreview || null;
      let image_path: string | null = siImgPath;
      if (siFile) {
        const up = await uploadSiteImage(siFile, siSection);
        if ('error' in up) throw new Error(up.error);
        if (image_path) await deleteSiteImage(image_path);
        image_url = up.publicUrl;
        image_path = up.path;
      }

      const payload = {
        section: siSection,
        title: siTitle.trim(),
        description: siDesc.trim() || null,
        image_url,
        image_path,
        sort_order: Number(siOrder) || 0,
      };

      if (siEditId) {
        const { error } = await supabase.from('site_items').update(payload).eq('id', siEditId);
        if (error) throw new Error(error.message);
        await logAdminActivity(user.email, 'UPDATE', siSection, `تعديل عنصر فرعي: ${payload.title}`);
        showToast('success', 'تم تحديث العنصر.');
      } else {
        const { error } = await supabase.from('site_items').insert([payload]);
        if (error) throw new Error(error.message);
        await logAdminActivity(user.email, 'CREATE', siSection, `إضافة عنصر فرعي: ${payload.title}`);
        showToast('success', 'تمت إضافة العنصر.');
      }
      resetSubpageForm();
      await loadAll();
    } catch (err) {
      showToast('error', `فشل الحفظ: ${err instanceof Error ? err.message : 'خطأ'}`);
    } finally {
      setBusy(false);
    }
  };

  // --- Visitor Analytics Computations ---
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfWeek = startOfToday - 6 * 24 * 60 * 60 * 1000;
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();

  const todayVisits = visits.filter((v) => new Date(v.visited_at).getTime() >= startOfToday).length;
  const weekVisits = visits.filter((v) => new Date(v.visited_at).getTime() >= startOfWeek).length;
  const monthVisits = visits.filter((v) => new Date(v.visited_at).getTime() >= startOfMonth).length;
  const uniqueVisitors = new Set(visits.map((v) => v.visitor_id)).size;

  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(startOfToday - (6 - i) * 24 * 60 * 60 * 1000);
    const nextD = d.getTime() + 24 * 60 * 60 * 1000;
    const count = visits.filter((v) => {
      const t = new Date(v.visited_at).getTime();
      return t >= d.getTime() && t < nextD;
    }).length;
    return {
      label: d.toLocaleDateString('ar-SA', { weekday: 'short' }),
      count,
    };
  });
  const maxDayCount = Math.max(1, ...last7Days.map((d) => d.count));

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const renderContentEditorList = (groupFilter: string) => {
    const list = contents.filter((c) => c.page_group === groupFilter);
    return (
      <div className="space-y-4">
        {list.map((row) => (
          <div
            key={row.key}
            className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  {row.label_ar || row.key}
                </h3>
                <span className="text-[11px] font-mono text-gray-400">{row.key}</span>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={() => saveContentRow(row)}
                className="btn-primary px-4 py-1.5 text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                حفظ
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-gray-500 mb-1">العربية (AR)</label>
                <textarea
                  rows={row.value_ar.length > 90 ? 4 : 2}
                  value={row.value_ar}
                  onChange={(e) => {
                    const val = e.target.value;
                    setContents((prev) =>
                      prev.map((item) => (item.key === row.key ? { ...item, value_ar: val } : item))
                    );
                  }}
                  className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-500 mb-1">English (EN)</label>
                <textarea
                  dir="ltr"
                  rows={row.value_en.length > 90 ? 4 : 2}
                  value={row.value_en}
                  onChange={(e) => {
                    const val = e.target.value;
                    setContents((prev) =>
                      prev.map((item) => (item.key === row.key ? { ...item, value_en: val } : item))
                    );
                  }}
                  className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-foreground flex flex-col" dir="rtl">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 px-4 md:px-6 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((p) => !p)}
              className="lg:hidden p-2 rounded-lg border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 cursor-pointer"
              aria-label="القائمة"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div>
              <h1 className="text-base md:text-lg font-black text-primary">لوحة إدارة معيار - miyar CMS</h1>
              <p className="text-xs font-bold text-gray-700 dark:text-gray-200">
                {adminName ? `مرحباً باشمهندس : ${adminName}` : user.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              title="الوقت المتبقي قبل تسجيل الخروج التلقائي بسبب عدم النشاط"
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border ${
                remainingSeconds < 120
                  ? 'bg-red-50 dark:bg-red-950/40 border-red-300 text-red-600'
                  : 'bg-slate-100 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-300'
              }`}
            >
              الجلسة: {formatTimer(remainingSeconds)}
            </span>
            <Link
              href="/"
              className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-slate-700 text-xs font-bold text-gray-700 dark:text-gray-200 hover:border-primary"
            >
              عرض الموقع
            </Link>
            <button
              type="button"
              onClick={() => onLogout()}
              className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer"
            >
              تسجيل الخروج
            </button>
          </div>
        </div>
      </header>

      {/* First-login Display Name Banner */}
      {needsName && (
        <div className="bg-blue-50 dark:bg-blue-950/40 border-b border-blue-200 dark:border-blue-900 px-4 md:px-6 py-3">
          <form onSubmit={saveAdminName} className="flex flex-wrap items-center justify-between gap-3">
            <label htmlFor="admin-name-setup" className="text-xs md:text-sm font-bold text-gray-800 dark:text-gray-100">
              مرحباً بك! أدخل اسمك ليتم حفظه والترحيب بك عند كل دخول:
            </label>
            <div className="flex items-center gap-2">
              <input
                id="admin-name-setup"
                type="text"
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="مثال: حمزة"
                className="rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-sm"
              />
              <button type="submit" className="btn-primary px-4 py-1.5 text-xs font-bold cursor-pointer">
                حفظ الاسم
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SQL Schema Notice */}
      {schemaNotice && (
        <div className="bg-amber-50 dark:bg-amber-950/40 border-b border-amber-300 dark:border-amber-800 px-4 md:px-6 py-3 text-xs font-bold text-amber-900 dark:text-amber-200">
          {schemaNotice}
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="alert"
          className={`fixed bottom-5 start-5 z-[110] px-4 py-3 rounded-xl shadow-xl border text-xs font-bold ${
            toast.type === 'error'
              ? 'bg-red-600 text-white border-red-700'
              : 'bg-emerald-600 text-white border-emerald-700'
          }`}
        >
          {toast.text}
        </div>
      )}

      <div className="flex flex-grow relative">
        {/* Sidebar Navigation */}
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
          } fixed lg:static top-0 bottom-0 start-0 z-30 w-64 bg-white dark:bg-slate-900 border-e border-gray-200 dark:border-slate-800 p-4 pt-20 lg:pt-4 transition-transform duration-300 overflow-y-auto shrink-0`}
        >
          <nav className="flex flex-col gap-1">
            {NAV_TABS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setTab(item.key);
                  setSidebarOpen(false);
                }}
                className={`text-start px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  tab === item.key
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-grow p-4 md:p-8 max-w-6xl mx-auto w-full">
          {loading ? (
            <div className="py-20 text-center text-sm font-bold text-gray-500">
              جاري تحميل بيانات لوحة التحكم...
            </div>
          ) : (
            <>
              {/* 1. DASHBOARD */}
              {tab === 'dashboard' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-xl md:text-2xl font-black text-gray-900 dark:text-white">
                      لوحة المعلومات الرئيسية
                    </h2>
                    <button
                      type="button"
                      disabled={migrating}
                      onClick={handleMigrateDefaults}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer disabled:opacity-60"
                    >
                      {migrating ? 'جاري الترحيل...' : 'ترحيل بيانات الموقع الحالية إلى Supabase'}
                    </button>
                  </div>

                  {/* KPI Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: 'إجمالي الزوار الفريدين', val: uniqueVisitors },
                      { label: 'الزيارات اليوم', val: todayVisits },
                      { label: 'الزيارات هذا الأسبوع', val: weekVisits },
                      { label: 'الزيارات هذا الشهر', val: monthVisits },
                      { label: 'عدد الخدمات', val: services.length },
                      { label: 'عدد المشاريع', val: projects.length },
                      { label: 'إجمالي التعليقات', val: comments.length },
                      {
                        label: 'تعليقات بانتظار الموافقة',
                        val: comments.filter((c) => !c.is_approved).length,
                      },
                    ].map((kpi, idx) => (
                      <div
                        key={idx}
                        className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs"
                      >
                        <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">
                          {kpi.label}
                        </p>
                        <p className="text-2xl md:text-3xl font-black text-primary">{kpi.val}</p>
                      </div>
                    ))}
                  </div>

                  {/* 7-Day Visitors Bar Chart */}
                  <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-5">
                      إحصائيات الزوار (آخر 7 أيام)
                    </h3>
                    <div className="grid grid-cols-7 gap-3 items-end h-44 pt-4">
                      {last7Days.map((day, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end">
                          <span className="text-[11px] font-bold text-primary">{day.count}</span>
                          <div
                            className="w-full max-w-[44px] rounded-t-lg bg-primary/85 transition-all"
                            style={{
                              height: `${Math.max(8, Math.round((day.count / maxDayCount) * 120))}px`,
                            }}
                          />
                          <span className="text-[10px] font-bold text-gray-500">{day.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Activity Logs */}
                  <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">
                      آخر التعديلات والنشاطات الإدارية
                    </h3>
                    {logs.length === 0 ? (
                      <p className="text-xs text-gray-500">لا توجد نشاطات مسجلة بعد.</p>
                    ) : (
                      <div className="divide-y divide-gray-100 dark:divide-slate-800">
                        {logs.map((log) => (
                          <div key={log.id} className="py-2.5 flex flex-wrap justify-between gap-2 text-xs">
                            <div>
                              <span className="font-bold text-primary me-2">[{log.action}]</span>
                              <span className="text-gray-800 dark:text-gray-200">{log.summary}</span>
                            </div>
                            <span className="text-gray-400">
                              {new Date(log.created_at).toLocaleString('ar-SA')}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 2. HOME */}
              {tab === 'home' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-black text-gray-900 dark:text-white">
                    إدارة الصفحة الرئيسية
                  </h2>

                  <form
                    onSubmit={handleSaveSettings}
                    className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4"
                  >
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                      صورة الواجهة الرئيسية (Hero Background)
                    </h3>
                    <div className="flex flex-wrap items-center gap-4">
                      {(heroFile ? URL.createObjectURL(heroFile) : settings.hero_image_url) && (
                        <img
                          src={heroFile ? URL.createObjectURL(heroFile) : settings.hero_image_url || ''}
                          alt="Hero Preview"
                          className="w-40 h-28 object-cover rounded-xl border border-gray-200 dark:border-slate-700"
                        />
                      )}
                      <div className="flex flex-col gap-2">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setHeroFile(e.target.files?.[0] || null)}
                          className="text-xs file:me-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-primary/10 file:text-primary file:font-bold cursor-pointer"
                        />
                        <button
                          type="submit"
                          disabled={busy}
                          className="btn-primary px-4 py-2 text-xs font-bold w-fit cursor-pointer"
                        >
                          حفظ الصورة الرئيسية
                        </button>
                      </div>
                    </div>
                  </form>

                  {renderContentEditorList('home')}
                </div>
              )}

              {/* 3. ABOUT */}
              {tab === 'about' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-black text-gray-900 dark:text-white">إدارة قسم من نحن</h2>
                  {renderContentEditorList('about')}
                </div>
              )}

              {/* 4. SERVICES */}
              {tab === 'services' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-black text-gray-900 dark:text-white">إدارة الخدمات</h2>

                  <form
                    onSubmit={handleSaveService}
                    className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4"
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="text-sm font-bold">{srvEditId ? 'تعديل الخدمة' : 'إضافة خدمة جديدة'}</h3>
                      {srvEditId && (
                        <button type="button" onClick={resetServiceForm} className="text-xs text-primary font-bold cursor-pointer">
                          إلغاء التعديل
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input value={srvTitleAr} onChange={(e) => setSrvTitleAr(e.target.value)} placeholder="عنوان الخدمة (عربي)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" required />
                      <input dir="ltr" value={srvTitleEn} onChange={(e) => setSrvTitleEn(e.target.value)} placeholder="Service Title (EN)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <textarea rows={2} value={srvDescAr} onChange={(e) => setSrvDescAr(e.target.value)} placeholder="الوصف (عربي)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <textarea dir="ltr" rows={2} value={srvDescEn} onChange={(e) => setSrvDescEn(e.target.value)} placeholder="Description (EN)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <input dir="ltr" value={srvHref} onChange={(e) => setSrvHref(e.target.value)} placeholder="/services/mep" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <select value={srvIcon} onChange={(e) => setSrvIcon(e.target.value)} className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm">
                        {SERVICE_ICON_OPTIONS.map((ic) => (
                          <option key={ic.key} value={ic.key}>{ic.label}</option>
                        ))}
                      </select>
                      <input type="number" value={srvOrder} onChange={(e) => setSrvOrder(Number(e.target.value))} placeholder="ترتيب العرض" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <label className="flex items-center gap-2 text-xs font-bold px-2">
                        <input type="checkbox" checked={srvVisible} onChange={(e) => setSrvVisible(e.target.checked)} />
                        ظاهرة للزوار (إلغاء التحديد لإخفاء الخدمة دون حذفها)
                      </label>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <input type="file" accept="image/*" onChange={(e) => setSrvFile(e.target.files?.[0] || null)} className="text-xs" />
                      {(srvFile || srvPreview) && (
                        <img
                          src={srvFile ? URL.createObjectURL(srvFile) : srvPreview}
                          alt="preview"
                          className="w-16 h-16 rounded-lg object-cover border"
                        />
                      )}
                    </div>
                    <button type="submit" disabled={busy} className="btn-primary px-6 py-2.5 text-xs font-bold cursor-pointer">
                      {srvEditId ? 'حفظ التعديلات' : 'إضافة الخدمة'}
                    </button>
                  </form>

                  <input
                    value={serviceSearch}
                    onChange={(e) => setServiceSearch(e.target.value)}
                    placeholder="ابحث في الخدمات..."
                    className="w-full max-w-sm rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {services
                      .filter((s) => `${s.title_ar} ${s.title_en}`.toLowerCase().includes(serviceSearch.toLowerCase()))
                      .map((s) => (
                        <div key={s.id} className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col gap-3">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h4 className="font-bold text-sm">{s.title_ar}</h4>
                              <p className="text-xs text-gray-500">{s.title_en}</p>
                            </div>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${s.is_visible ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-200 text-gray-600'}`}>
                              {s.is_visible ? 'ظاهرة' : 'مخفية'}
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">{s.description_ar}</p>
                          <div className="flex flex-wrap gap-2 mt-auto">
                            <button
                              type="button"
                              onClick={() => {
                                setSrvEditId(s.id);
                                setSrvTitleAr(s.title_ar);
                                setSrvTitleEn(s.title_en);
                                setSrvDescAr(s.description_ar);
                                setSrvDescEn(s.description_en);
                                setSrvSlug(s.slug);
                                setSrvHref(s.href);
                                setSrvIcon(s.icon_key);
                                setSrvOrder(s.sort_order);
                                setSrvVisible(s.is_visible);
                                setSrvPreview(s.image_url || '');
                                setSrvImgPath(s.image_path);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              className="px-3 py-1.5 rounded-lg border border-primary/30 text-primary text-xs font-bold cursor-pointer"
                            >
                              تعديل
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                if (!supabase) return;
                                await supabase.from('services').update({ is_visible: !s.is_visible }).eq('id', s.id);
                                await loadAll();
                                await refreshCmsData();
                              }}
                              className="px-3 py-1.5 rounded-lg border border-gray-300 text-xs font-bold cursor-pointer"
                            >
                              {s.is_visible ? 'إخفاء' : 'إظهار'}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setConfirmState({
                                  open: true,
                                  title: 'حذف الخدمة',
                                  message: `هل أنت متأكد من حذف "${s.title_ar}" نهائياً؟`,
                                  onConfirm: async () => {
                                    if (!supabase) return;
                                    if (s.image_path) await deleteSiteImage(s.image_path);
                                    await supabase.from('services').delete().eq('id', s.id);
                                    await logAdminActivity(user.email, 'DELETE', 'services', `حذف خدمة: ${s.title_ar}`);
                                    setConfirmState(null);
                                    await loadAll();
                                    await refreshCmsData();
                                    showToast('success', 'تم حذف الخدمة.');
                                  },
                                })
                              }
                              className="px-3 py-1.5 rounded-lg border border-red-300 text-red-600 text-xs font-bold cursor-pointer"
                            >
                              حذف
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>

                  {renderContentEditorList('services')}
                </div>
              )}

              {/* 5. PROJECTS */}
              {tab === 'projects' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-black text-gray-900 dark:text-white">
                    إدارة المشاريع وسجل الإنجازات
                  </h2>

                  <form
                    onSubmit={handleSaveProject}
                    className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4"
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="text-sm font-bold">{prjEditId ? 'تعديل المشروع' : 'إضافة مشروع جديد'}</h3>
                      {prjEditId && (
                        <button type="button" onClick={resetProjectForm} className="text-xs text-primary font-bold cursor-pointer">
                          إلغاء التعديل
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input value={prjTitleAr} onChange={(e) => setPrjTitleAr(e.target.value)} placeholder="اسم المشروع (عربي)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" required />
                      <input dir="ltr" value={prjTitleEn} onChange={(e) => setPrjTitleEn(e.target.value)} placeholder="Project Title (EN)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <textarea rows={2} value={prjDescAr} onChange={(e) => setPrjDescAr(e.target.value)} placeholder="الوصف (عربي)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <textarea dir="ltr" rows={2} value={prjDescEn} onChange={(e) => setPrjDescEn(e.target.value)} placeholder="Description (EN)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <select value={prjCatKey} onChange={(e) => setPrjCatKey(e.target.value)} className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm">
                        <option value="mep">MEP / أنظمة المباني</option>
                        <option value="industrial">خطوط الإنتاج</option>
                        <option value="software">تطوير الويب</option>
                      </select>
                      <input value={prjTags} onChange={(e) => setPrjTags(e.target.value)} placeholder="الوسوم مفصولة بفاصلة: ASHRAE, HVAC, BIM" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <input value={prjCatAr} onChange={(e) => setPrjCatAr(e.target.value)} placeholder="تصنيف المشروع (عربي)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <input dir="ltr" value={prjCatEn} onChange={(e) => setPrjCatEn(e.target.value)} placeholder="Category Label (EN)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <input value={prjMetricAr} onChange={(e) => setPrjMetricAr(e.target.value)} placeholder="النتيجة / النسبة (عربي) مثل: وفر طاقة 28%" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <input dir="ltr" value={prjMetricEn} onChange={(e) => setPrjMetricEn(e.target.value)} placeholder="Metric Badge (EN) e.g. 28% Saved" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <input type="number" value={prjOrder} onChange={(e) => setPrjOrder(Number(e.target.value))} placeholder="ترتيب العرض" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <label className="flex items-center gap-2 text-xs font-bold px-2">
                        <input type="checkbox" checked={prjVisible} onChange={(e) => setPrjVisible(e.target.checked)} />
                        ظاهر للزوار
                      </label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold mb-1">صورة الغلاف الرئيسية</label>
                        <input type="file" accept="image/*" onChange={(e) => setPrjFile(e.target.files?.[0] || null)} className="text-xs" />
                        {(prjFile || prjPreview) && (
                          <img src={prjFile ? URL.createObjectURL(prjFile) : prjPreview} alt="cover" className="mt-2 w-24 h-20 object-cover rounded-lg border" />
                        )}
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">صور إضافية للمعرض (متعددة)</label>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => setPrjGalleryFiles(Array.from(e.target.files || []))}
                          className="text-xs"
                        />
                        {prjGalleryUrls.length > 0 && (
                          <p className="text-[11px] text-gray-500 mt-1">صور محفوظة: {prjGalleryUrls.length}</p>
                        )}
                      </div>
                    </div>
                    <button type="submit" disabled={busy} className="btn-primary px-6 py-2.5 text-xs font-bold cursor-pointer">
                      {prjEditId ? 'حفظ التعديلات' : 'إضافة المشروع'}
                    </button>
                  </form>

                  <input
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                    placeholder="ابحث في المشاريع..."
                    className="w-full max-w-sm rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projects
                      .filter((p) => `${p.title_ar} ${p.title_en}`.toLowerCase().includes(projectSearch.toLowerCase()))
                      .map((p) => (
                        <div key={p.id} className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col gap-3">
                          {p.image_url && <img src={p.image_url} alt={p.title_ar} className="w-full h-36 object-cover rounded-xl" />}
                          <div className="flex justify-between gap-2">
                            <h4 className="font-bold text-sm">{p.title_ar}</h4>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold h-fit ${p.is_visible ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-200 text-gray-600'}`}>
                              {p.is_visible ? 'ظاهر' : 'مخفي'}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2 mt-auto">
                            <button
                              type="button"
                              onClick={() => {
                                setPrjEditId(p.id);
                                setPrjTitleAr(p.title_ar);
                                setPrjTitleEn(p.title_en);
                                setPrjDescAr(p.description_ar);
                                setPrjDescEn(p.description_en);
                                setPrjCatKey(p.category_key);
                                setPrjCatAr(p.category_label_ar);
                                setPrjCatEn(p.category_label_en);
                                setPrjMetricAr(p.metric_badge_ar);
                                setPrjMetricEn(p.metric_badge_en);
                                setPrjTags(p.tags.join(', '));
                                setPrjServiceVal(p.service_value);
                                setPrjOrder(p.sort_order);
                                setPrjVisible(p.is_visible);
                                setPrjPreview(p.image_url || '');
                                setPrjImgPath(p.image_path);
                                setPrjGalleryUrls(p.gallery_urls || []);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              className="px-3 py-1.5 rounded-lg border border-primary/30 text-primary text-xs font-bold cursor-pointer"
                            >
                              تعديل
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                if (!supabase) return;
                                await supabase.from('projects').update({ is_visible: !p.is_visible }).eq('id', p.id);
                                await loadAll();
                                await refreshCmsData();
                              }}
                              className="px-3 py-1.5 rounded-lg border border-gray-300 text-xs font-bold cursor-pointer"
                            >
                              {p.is_visible ? 'إخفاء' : 'إظهار'}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setConfirmState({
                                  open: true,
                                  title: 'حذف المشروع',
                                  message: `هل أنت متأكد من حذف "${p.title_ar}" نهائياً؟`,
                                  onConfirm: async () => {
                                    if (!supabase) return;
                                    if (p.image_path) await deleteSiteImage(p.image_path);
                                    await supabase.from('projects').delete().eq('id', p.id);
                                    await logAdminActivity(user.email, 'DELETE', 'projects', `حذف مشروع: ${p.title_ar}`);
                                    setConfirmState(null);
                                    await loadAll();
                                    await refreshCmsData();
                                    showToast('success', 'تم حذف المشروع.');
                                  },
                                })
                              }
                              className="px-3 py-1.5 rounded-lg border border-red-300 text-red-600 text-xs font-bold cursor-pointer"
                            >
                              حذف
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>

                  {renderContentEditorList('portfolio')}
                </div>
              )}

              {/* 6. TOOLS */}
              {tab === 'tools' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-black text-gray-900 dark:text-white">إدارة الأدوات الهندسية</h2>

                  <form onSubmit={handleSaveTool} className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
                    <div className="flex justify-between">
                      <h3 className="text-sm font-bold">{toolEditId ? 'تعديل الأداة' : 'إضافة أداة هندسية جديدة'}</h3>
                      {toolEditId && <button type="button" onClick={resetToolForm} className="text-xs text-primary font-bold cursor-pointer">إلغاء</button>}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input value={toolTitleAr} onChange={(e) => setToolTitleAr(e.target.value)} placeholder="عنوان الأداة (عربي)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" required />
                      <input dir="ltr" value={toolTitleEn} onChange={(e) => setToolTitleEn(e.target.value)} placeholder="Tool Title (EN)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <textarea rows={2} value={toolDescAr} onChange={(e) => setToolDescAr(e.target.value)} placeholder="وصف الأداة (عربي)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <textarea dir="ltr" rows={2} value={toolDescEn} onChange={(e) => setToolDescEn(e.target.value)} placeholder="Tool Description (EN)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <input value={toolInputAr} onChange={(e) => setToolInputAr(e.target.value)} placeholder="تسمية المدخل (عربي) مثل: المساحة (متر مربع)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <input value={toolUnitAr} onChange={(e) => setToolUnitAr(e.target.value)} placeholder="وحدة النتيجة (عربي) مثل: طن تبريد" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <input type="number" step="0.1" value={toolDivisor} onChange={(e) => setToolDivisor(Number(e.target.value))} placeholder="معامل القسمة (مثل 12 أو 200)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <select value={toolMode} onChange={(e) => setToolMode(e.target.value as 'divide_round' | 'divide_ceil' | 'custom_link')} className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm">
                        <option value="divide_round">قسمة مع تقريب عشري</option>
                        <option value="divide_ceil">قسمة مع تقريب للأعلى (عدد صحيح)</option>
                        <option value="custom_link">رابط خارجي لأداة</option>
                      </select>
                      {toolMode === 'custom_link' && (
                        <input dir="ltr" value={toolCustomUrl} onChange={(e) => setToolCustomUrl(e.target.value)} placeholder="https://..." className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      )}
                      <label className="flex items-center gap-2 text-xs font-bold px-2">
                        <input type="checkbox" checked={toolVisible} onChange={(e) => setToolVisible(e.target.checked)} />
                        ظاهرة للزوار
                      </label>
                    </div>
                    <button type="submit" disabled={busy} className="btn-primary px-6 py-2.5 text-xs font-bold cursor-pointer">
                      {toolEditId ? 'حفظ التعديلات' : 'إضافة الأداة'}
                    </button>
                  </form>

                  <div className="space-y-3">
                    {tools.map((tl) => (
                      <div key={tl.id} className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap justify-between items-center gap-3">
                        <div>
                          <h4 className="font-bold text-sm">{tl.title_ar}</h4>
                          <p className="text-xs text-gray-500">المعامل: {tl.formula_divisor} | {tl.is_visible ? 'ظاهرة' : 'مخفية'}</p>
                        </div>
                        <div className="flex gap-2">
                          <button type="button" onClick={() => {
                            setToolEditId(tl.id);
                            setToolTitleAr(tl.title_ar);
                            setToolTitleEn(tl.title_en);
                            setToolDescAr(tl.description_ar);
                            setToolDescEn(tl.description_en);
                            setToolInputAr(tl.input_label_ar);
                            setToolInputEn(tl.input_label_en);
                            setToolBtnAr(tl.button_label_ar);
                            setToolBtnEn(tl.button_label_en);
                            setToolResAr(tl.result_label_ar);
                            setToolResEn(tl.result_label_en);
                            setToolUnitAr(tl.unit_label_ar);
                            setToolUnitEn(tl.unit_label_en);
                            setToolDivisor(Number(tl.formula_divisor));
                            setToolMode(tl.formula_mode);
                            setToolCustomUrl(tl.custom_url || '');
                            setToolOrder(tl.sort_order);
                            setToolVisible(tl.is_visible);
                          }} className="px-3 py-1.5 rounded-lg border border-primary/30 text-primary text-xs font-bold cursor-pointer">تعديل</button>
                          <button type="button" onClick={() =>
                            setConfirmState({
                              open: true,
                              title: 'حذف الأداة',
                              message: `حذف "${tl.title_ar}" نهائياً؟`,
                              onConfirm: async () => {
                                if (!supabase) return;
                                await supabase.from('engineering_tools').delete().eq('id', tl.id);
                                setConfirmState(null);
                                await loadAll();
                                await refreshCmsData();
                                showToast('success', 'تم حذف الأداة.');
                              },
                            })
                          } className="px-3 py-1.5 rounded-lg border border-red-300 text-red-600 text-xs font-bold cursor-pointer">حذف</button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {renderContentEditorList('tools')}
                </div>
              )}

              {/* 7. CONTACTS */}
              {tab === 'contacts' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-black text-gray-900 dark:text-white">
                    إدارة بيانات التواصل (تُحدّث تلقائياً في كامل الموقع)
                  </h2>

                  <form onSubmit={handleSaveContact} className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
                    <div className="flex justify-between">
                      <h3 className="text-sm font-bold">{cntEditId ? 'تعديل وسيلة تواصل' : 'إضافة وسيلة تواصل جديدة'}</h3>
                      {cntEditId && <button type="button" onClick={resetContactForm} className="text-xs text-primary font-bold cursor-pointer">إلغاء</button>}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <select value={cntType} onChange={(e) => setCntType(e.target.value as ContactInfoRecord['type'])} className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm">
                        <option value="whatsapp">واتساب (whatsapp)</option>
                        <option value="email">بريد إلكتروني (email)</option>
                        <option value="phone">هاتف إضافي (phone)</option>
                        <option value="address">العنوان / الموقع الجغرافي (address)</option>
                        <option value="hours">ساعات العمل (hours)</option>
                        <option value="social">حساب تواصل اجتماعي (social)</option>
                        <option value="other">أخرى</option>
                      </select>
                      <input value={cntValue} onChange={(e) => setCntValue(e.target.value)} placeholder="القيمة (رقم، بريد، عنوان...)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" required />
                      <input value={cntLabelAr} onChange={(e) => setCntLabelAr(e.target.value)} placeholder="الاسم (عربي) مثل: واتساب" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" required />
                      <input dir="ltr" value={cntLabelEn} onChange={(e) => setCntLabelEn(e.target.value)} placeholder="Label (EN) e.g. WhatsApp" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <input dir="ltr" value={cntUrl} onChange={(e) => setCntUrl(e.target.value)} placeholder="الرابط (اختياري لحسابات التواصل)" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <label className="flex items-center gap-2 text-xs font-bold px-2">
                        <input type="checkbox" checked={cntVisible} onChange={(e) => setCntVisible(e.target.checked)} />
                        ظاهرة للزوار
                      </label>
                    </div>
                    <button type="submit" disabled={busy} className="btn-primary px-6 py-2.5 text-xs font-bold cursor-pointer">
                      {cntEditId ? 'حفظ التعديلات' : 'إضافة'}
                    </button>
                  </form>

                  <div className="space-y-3">
                    {contacts.map((c) => (
                      <div key={c.id} className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap justify-between items-center gap-3">
                        <div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-primary/10 text-primary me-2">{c.type}</span>
                          <span className="font-bold text-sm">{c.label_ar}</span>
                          <p className="text-xs text-gray-600 dark:text-gray-300 mt-1" dir="ltr">{c.value}</p>
                        </div>
                        <div className="flex gap-2">
                          <button type="button" onClick={() => {
                            setCntEditId(c.id);
                            setCntType(c.type);
                            setCntLabelAr(c.label_ar);
                            setCntLabelEn(c.label_en);
                            setCntValue(c.value);
                            setCntUrl(c.url || '');
                            setCntOrder(c.sort_order);
                            setCntVisible(c.is_visible);
                          }} className="px-3 py-1.5 rounded-lg border border-primary/30 text-primary text-xs font-bold cursor-pointer">تعديل</button>
                          <button type="button" onClick={() =>
                            setConfirmState({
                              open: true,
                              title: 'حذف وسيلة التواصل',
                              message: `هل تريد حذف "${c.label_ar}"؟`,
                              onConfirm: async () => {
                                if (!supabase) return;
                                await supabase.from('contact_info').delete().eq('id', c.id);
                                await logAdminActivity(user.email, 'DELETE', 'contacts', `حذف تواصل: ${c.label_ar}`);
                                setConfirmState(null);
                                await loadAll();
                                await refreshCmsData();
                                showToast('success', 'تم الحذف.');
                              },
                            })
                          } className="px-3 py-1.5 rounded-lg border border-red-300 text-red-600 text-xs font-bold cursor-pointer">حذف</button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {renderContentEditorList('contact')}
                </div>
              )}

              {/* 8. COMMENTS MODERATION */}
              {tab === 'comments' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <h2 className="text-xl font-black text-gray-900 dark:text-white">
                      إدارة التعليقات والآراء (الموافقة قبل النشر)
                    </h2>
                    <div className="flex gap-2">
                      {(['all', 'pending', 'approved'] as const).map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setCommentFilter(f)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                            commentFilter === f ? 'bg-primary text-white' : 'bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700'
                          }`}
                        >
                          {f === 'all' ? 'الكل' : f === 'pending' ? 'بانتظار الموافقة' : 'معتمدة'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {comments.filter((c) =>
                    commentFilter === 'all' ? true : commentFilter === 'approved' ? c.is_approved : !c.is_approved
                  ).length === 0 ? (
                    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-8 text-center text-sm text-gray-500">
                      لا توجد تعليقات مطابقة.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {comments
                        .filter((c) =>
                          commentFilter === 'all' ? true : commentFilter === 'approved' ? c.is_approved : !c.is_approved
                        )
                        .map((c) => (
                          <div key={c.id} className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col gap-3">
                            <div className="flex flex-wrap justify-between items-center gap-2">
                              <div>
                                <span className="font-bold text-sm">{c.author_name}</span>
                                {c.author_role && <span className="text-xs text-gray-500 ms-2">({c.author_role})</span>}
                              </div>
                              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${c.is_approved ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>
                                {c.is_approved ? 'منشور' : 'قيد المراجعة'}
                              </span>
                            </div>
                            <p className="text-sm text-gray-700 dark:text-gray-300">{c.content}</p>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={async () => {
                                  if (!supabase) return;
                                  await supabase.from('comments').update({ is_approved: !c.is_approved }).eq('id', c.id);
                                  await logAdminActivity(user.email, c.is_approved ? 'HIDE' : 'APPROVE', 'comments', `${c.is_approved ? 'إخفاء' : 'اعتماد'} تعليق: ${c.author_name}`);
                                  await loadAll();
                                  showToast('success', c.is_approved ? 'تم إخفاء التعليق.' : 'تمت الموافقة على التعليق ونشره.');
                                }}
                                className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                              >
                                {c.is_approved ? 'إلغاء النشر' : 'موافقة ونشر'}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmState({
                                    open: true,
                                    title: 'حذف التعليق',
                                    message: `حذف تعليق "${c.author_name}"؟`,
                                    onConfirm: async () => {
                                      if (!supabase) return;
                                      await supabase.from('comments').delete().eq('id', c.id);
                                      setConfirmState(null);
                                      await loadAll();
                                      showToast('success', 'تم حذف التعليق.');
                                    },
                                  })
                                }
                                className="px-3.5 py-1.5 rounded-lg border border-red-300 text-red-600 text-xs font-bold cursor-pointer"
                              >
                                حذف
                              </button>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              )}

              {/* 9. FOOTER & LEGAL */}
              {tab === 'footer_legal' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-black text-gray-900 dark:text-white">
                    التذييل والصفحات القانونية (الخصوصية والشروط)
                  </h2>
                  <form onSubmit={handleSaveSettings} className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
                    <h3 className="text-sm font-bold">حقوق النشر في التذييل (Footer)</h3>
                    <input value={settings.footer_copyright_ar} onChange={(e) => setSettings({ ...settings, footer_copyright_ar: e.target.value })} placeholder="حقوق النشر (عربي)" className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                    <input dir="ltr" value={settings.footer_copyright_en} onChange={(e) => setSettings({ ...settings, footer_copyright_en: e.target.value })} placeholder="Footer Copyright (EN)" className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                    <button type="submit" disabled={busy} className="btn-primary px-5 py-2 text-xs font-bold cursor-pointer">حفظ حقوق التذييل</button>
                  </form>
                  {renderContentEditorList('legal')}
                </div>
              )}

              {/* 10. LANGUAGES & TEXTS */}
              {tab === 'languages' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-black text-gray-900 dark:text-white">
                    إدارة اللغات والنصوص (العربية والإنجليزية بشكل مستقل)
                  </h2>
                  <input
                    value={contentSearch}
                    onChange={(e) => setContentSearch(e.target.value)}
                    placeholder="ابحث عن نص أو مفتاح..."
                    className="w-full max-w-md rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm"
                  />
                  <div className="space-y-4">
                    {contents
                      .filter((c) => `${c.key} ${c.label_ar} ${c.value_ar} ${c.value_en}`.toLowerCase().includes(contentSearch.toLowerCase()))
                      .map((row) => (
                        <div key={row.key} className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
                          <div className="flex justify-between items-center">
                            <div>
                              <h4 className="font-bold text-sm">{row.label_ar || row.key}</h4>
                              <span className="text-[11px] font-mono text-gray-400">{row.page_group} / {row.key}</span>
                            </div>
                            <button type="button" disabled={busy} onClick={() => saveContentRow(row)} className="btn-primary px-4 py-1.5 text-xs font-bold cursor-pointer">
                              حفظ
                            </button>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <textarea rows={2} value={row.value_ar} onChange={(e) => setContents((prev) => prev.map((it) => (it.key === row.key ? { ...it, value_ar: e.target.value } : it)))} className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm" />
                            <textarea dir="ltr" rows={2} value={row.value_en} onChange={(e) => setContents((prev) => prev.map((it) => (it.key === row.key ? { ...it, value_en: e.target.value } : it)))} className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm" />
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* 11. SUBPAGES (site_items) */}
              {tab === 'subpages' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-black text-gray-900 dark:text-white">
                    إدارة صفحات الخدمات الفرعية (site_items)
                  </h2>

                  <form onSubmit={handleSaveSubpageItem} className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                    <div className="flex justify-between">
                      <h3 className="text-sm font-bold">{siEditId ? 'تعديل العنصر' : 'إضافة عنصر فرعي'}</h3>
                      {siEditId && <button type="button" onClick={resetSubpageForm} className="text-xs text-primary font-bold cursor-pointer">إلغاء</button>}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <select value={siSection} onChange={(e) => setSiSection(e.target.value as SiteSectionKey)} className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm">
                        {SITE_SECTIONS.map((sec) => (
                          <option key={sec.key} value={sec.key}>{sec.labelAr}</option>
                        ))}
                      </select>
                      <input type="number" value={siOrder} onChange={(e) => setSiOrder(Number(e.target.value))} placeholder="ترتيب العرض" className="rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <input value={siTitle} onChange={(e) => setSiTitle(e.target.value)} placeholder="العنوان" className="md:col-span-2 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" required />
                      <textarea rows={3} value={siDesc} onChange={(e) => setSiDesc(e.target.value)} placeholder="الوصف" className="md:col-span-2 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                    </div>
                    <div className="flex items-center gap-4">
                      <input type="file" accept="image/*" onChange={(e) => setSiFile(e.target.files?.[0] || null)} className="text-xs" />
                      {(siFile || siPreview) && <img src={siFile ? URL.createObjectURL(siFile) : siPreview} alt="preview" className="w-16 h-16 object-cover rounded-lg border" />}
                    </div>
                    <button type="submit" disabled={busy} className="btn-primary px-6 py-2.5 text-xs font-bold cursor-pointer">
                      {siEditId ? 'حفظ التعديلات' : 'إضافة العنصر'}
                    </button>
                  </form>

                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => setSubpageFilter('all')} className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${subpageFilter === 'all' ? 'bg-primary text-white' : 'bg-white dark:bg-slate-900 border'}`}>الكل</button>
                    {SITE_SECTIONS.map((s) => (
                      <button key={s.key} type="button" onClick={() => setSubpageFilter(s.key)} className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${subpageFilter === s.key ? 'bg-primary text-white' : 'bg-white dark:bg-slate-900 border'}`}>{s.labelAr}</button>
                    ))}
                  </div>

                  <div className="space-y-3">
                    {siteItems
                      .filter((i) => subpageFilter === 'all' || i.section === subpageFilter)
                      .map((item) => (
                        <div key={item.id} className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            {item.image_url && <img src={item.image_url} alt={item.title} className="w-14 h-14 object-cover rounded-lg border" />}
                            <div>
                              <span className="text-[10px] font-bold text-primary">{item.section}</span>
                              <h4 className="font-bold text-sm">{item.title}</h4>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button type="button" onClick={() => {
                              setSiEditId(item.id);
                              setSiSection(item.section as SiteSectionKey);
                              setSiTitle(item.title);
                              setSiDesc(item.description || '');
                              setSiOrder(item.sort_order);
                              setSiPreview(item.image_url || '');
                              setSiImgPath(item.image_path);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }} className="px-3 py-1.5 rounded-lg border border-primary/30 text-primary text-xs font-bold cursor-pointer">تعديل</button>
                            <button type="button" onClick={() =>
                              setConfirmState({
                                open: true,
                                title: 'حذف العنصر',
                                message: `هل تريد حذف "${item.title}"؟`,
                                onConfirm: async () => {
                                  if (!supabase) return;
                                  if (item.image_path) await deleteSiteImage(item.image_path);
                                  await supabase.from('site_items').delete().eq('id', item.id);
                                  setConfirmState(null);
                                  await loadAll();
                                  showToast('success', 'تم الحذف.');
                                },
                              })
                            } className="px-3 py-1.5 rounded-lg border border-red-300 text-red-600 text-xs font-bold cursor-pointer">حذف</button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* 12. SETTINGS & SEO */}
              {tab === 'settings' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-black text-gray-900 dark:text-white">
                    إعدادات الموقع و SEO والشعار
                  </h2>
                  <form onSubmit={handleSaveSettings} className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold mb-1">اسم المؤسسة (عربي)</label>
                        <input value={settings.brand_name_ar} onChange={(e) => setSettings({ ...settings, brand_name_ar: e.target.value })} className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">اسم المؤسسة (EN)</label>
                        <input dir="ltr" value={settings.brand_name_en} onChange={(e) => setSettings({ ...settings, brand_name_en: e.target.value })} className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">الوصف المختصر (عربي)</label>
                        <input value={settings.brand_sub_ar} onChange={(e) => setSettings({ ...settings, brand_sub_ar: e.target.value })} className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">Tagline (EN)</label>
                        <input dir="ltr" value={settings.brand_sub_en} onChange={(e) => setSettings({ ...settings, brand_sub_en: e.target.value })} className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">عنوان الموقع SEO (عربي)</label>
                        <input value={settings.seo_title_ar} onChange={(e) => setSettings({ ...settings, seo_title_ar: e.target.value })} className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">SEO Title (EN)</label>
                        <input dir="ltr" value={settings.seo_title_en} onChange={(e) => setSettings({ ...settings, seo_title_en: e.target.value })} className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      </div>
                      <textarea rows={3} value={settings.seo_description_ar} onChange={(e) => setSettings({ ...settings, seo_description_ar: e.target.value })} placeholder="وصف SEO (عربي)" className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <textarea dir="ltr" rows={3} value={settings.seo_description_en} onChange={(e) => setSettings({ ...settings, seo_description_en: e.target.value })} placeholder="SEO Description (EN)" className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <input value={settings.seo_keywords} onChange={(e) => setSettings({ ...settings, seo_keywords: e.target.value })} placeholder="الكلمات المفتاحية مفصولة بفاصلة" className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm" />
                      <select value={settings.default_language} onChange={(e) => setSettings({ ...settings, default_language: e.target.value as 'ar' | 'en' })} className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm">
                        <option value="ar">اللغة الافتراضية: العربية</option>
                        <option value="en">Default Language: English</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="block text-xs font-bold mb-1">الشعار (Logo)</label>
                        <input type="file" accept="image/*" onChange={(e) => setLogoFile(e.target.files?.[0] || null)} className="text-xs" />
                        {(logoFile || settings.logo_url) && (
                          <img src={logoFile ? URL.createObjectURL(logoFile) : settings.logo_url || ''} alt="logo" className="mt-2 w-16 h-16 object-cover rounded-xl border bg-white" />
                        )}
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">صورة المشاركة الاجتماعية (Open Graph)</label>
                        <input type="file" accept="image/*" onChange={(e) => setOgFile(e.target.files?.[0] || null)} className="text-xs" />
                        {(ogFile || settings.og_image_url) && (
                          <img src={ogFile ? URL.createObjectURL(ogFile) : settings.og_image_url || ''} alt="og" className="mt-2 w-24 h-24 object-cover rounded-xl border bg-white" />
                        )}
                      </div>
                    </div>

                    <button type="submit" disabled={busy} className="btn-primary px-6 py-2.5 text-xs font-bold cursor-pointer">
                      {busy ? 'جاري الحفظ...' : 'حفظ جميع الإعدادات'}
                    </button>
                  </form>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      <AdminConfirmModal
        open={Boolean(confirmState?.open)}
        title={confirmState?.title || 'تأكيد الحذف'}
        message={confirmState?.message || ''}
        busy={busy}
        onCancel={() => setConfirmState(null)}
        onConfirm={async () => {
          if (!confirmState) return;
          setBusy(true);
          try {
            await confirmState.onConfirm();
          } finally {
            setBusy(false);
          }
        }}
      />
    </div>
  );
}
