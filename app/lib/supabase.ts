import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export const SITE_IMAGES_BUCKET = 'site-images';

export interface SiteItem {
  id: string;
  section: string;
  title: string;
  description: string | null;
  image_url: string | null;
  image_path: string | null;
  sort_order: number;
  created_at: string;
}

export type SiteSectionKey =
  | 'texts'
  | 'services'
  | 'portfolio'
  | 'software_websites'
  | 'service_mep'
  | 'service_production'
  | 'service_parts'
  | 'service_consulting'
  | 'service_maintenance';

export const SITE_SECTIONS: Array<{
  key: SiteSectionKey;
  group: 'home' | 'services_pages';
  labelAr: string;
  labelEn: string;
  hintAr: string;
}> = [
  {
    key: 'texts',
    group: 'home',
    labelAr: 'النصوص والعناوين الرئيسية',
    labelEn: 'Main Texts & Headings',
    hintAr: 'تعديل نصوص الواجهة الرئيسية وقسم من نحن والتواصل.',
  },
  {
    key: 'services',
    group: 'home',
    labelAr: 'بطاقات الخدمات الرئيسية',
    labelEn: 'Main Service Cards',
    hintAr: 'البطاقات الست في الصفحة الرئيسية.',
  },
  {
    key: 'portfolio',
    group: 'home',
    labelAr: 'سجل الإنجازات',
    labelEn: 'Track Record / Portfolio',
    hintAr: 'بطاقات المشاريع المنجزة وصورها في الصفحة الرئيسية.',
  },
  {
    key: 'software_websites',
    group: 'services_pages',
    labelAr: 'تطوير مواقع الويب',
    labelEn: 'Web Design & Development',
    hintAr: 'بطاقات أنواع المواقع في صفحة /services/software.',
  },
  {
    key: 'service_mep',
    group: 'services_pages',
    labelAr: 'صفحة أنظمة MEP',
    labelEn: 'MEP Systems Page',
    hintAr: 'الأقسام والصور داخل صفحة /services/mep.',
  },
  {
    key: 'service_production',
    group: 'services_pages',
    labelAr: 'صفحة خطوط الإنتاج',
    labelEn: 'Production Lines Page',
    hintAr: 'الأقسام والصور داخل صفحة /services/production-lines.',
  },
  {
    key: 'service_parts',
    group: 'services_pages',
    labelAr: 'صفحة الأجزاء المخصصة',
    labelEn: 'Custom Parts Page',
    hintAr: 'الأقسام والصور داخل صفحة /services/custom-parts.',
  },
  {
    key: 'service_consulting',
    group: 'services_pages',
    labelAr: 'صفحة الاستشارات الهندسية',
    labelEn: 'Consulting Page',
    hintAr: 'الأقسام والصور داخل صفحة /services/consulting.',
  },
  {
    key: 'service_maintenance',
    group: 'services_pages',
    labelAr: 'صفحة الصيانة والتشغيل',
    labelEn: 'Maintenance Page',
    hintAr: 'الأقسام والصور داخل صفحة /services/online-maintenance.',
  },
];

export async function fetchSiteItemsBySection(section?: string): Promise<SiteItem[]> {
  if (!supabase) return [];
  try {
    let query = supabase
      .from('site_items')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });

    if (section) {
      query = query.eq('section', section);
    }

    const { data, error } = await query;
    if (error) {
      console.error('Supabase fetchSiteItemsBySection error:', error.message);
      return [];
    }
    return (data as SiteItem[]) || [];
  } catch (err) {
    console.error('Supabase fetchSiteItemsBySection exception:', err);
    return [];
  }
}

export async function uploadSiteImage(
  file: File,
  folder = 'general'
): Promise<{ publicUrl: string; path: string } | { error: string }> {
  if (!supabase) {
    return { error: 'Supabase is not configured.' };
  }

  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const filePath = `${folder}/${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from(SITE_IMAGES_BUCKET)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) {
    return { error: uploadError.message };
  }

  const { data } = supabase.storage.from(SITE_IMAGES_BUCKET).getPublicUrl(filePath);
  return {
    publicUrl: data.publicUrl,
    path: filePath,
  };
}

export async function deleteSiteImage(imagePath: string | null | undefined): Promise<void> {
  if (!supabase || !imagePath) return;
  try {
    await supabase.storage.from(SITE_IMAGES_BUCKET).remove([imagePath]);
  } catch (err) {
    console.error('Supabase deleteSiteImage error:', err);
  }
}

export async function logAdminActivity(
  adminEmail: string,
  action: string,
  section: string,
  summary: string
): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('activity_logs').insert([
      {
        admin_email: adminEmail,
        action,
        section,
        summary,
      },
    ]);
  } catch {
    // Non-blocking audit log
  }
}

export async function recordSiteVisit(pagePath: string): Promise<void> {
  if (!supabase || typeof window === 'undefined') return;
  try {
    let visitorId = localStorage.getItem('miyar_visitor_id');
    if (!visitorId) {
      visitorId = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem('miyar_visitor_id', visitorId);
    }

    const sessionKey = `miyar_visit_logged:${pagePath}`;
    if (sessionStorage.getItem(sessionKey) === '1') {
      return;
    }

    const { error } = await supabase.from('site_visits').insert([
      {
        page_path: pagePath,
        visitor_id: visitorId,
      },
    ]);

    if (!error) {
      sessionStorage.setItem(sessionKey, '1');
    }
  } catch {
    // Non-blocking analytics
  }
}
