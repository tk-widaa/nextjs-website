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
  | 'services'
  | 'portfolio'
  | 'software_websites'
  | 'texts';

export const SITE_SECTIONS: Array<{
  key: SiteSectionKey;
  labelAr: string;
  labelEn: string;
  hintAr: string;
}> = [
  {
    key: 'services',
    labelAr: 'بطاقات الخدمات الرئيسية',
    labelEn: 'Main Service Cards',
    hintAr: 'البطاقات الست في الصفحة الرئيسية (MEP، خطوط الإنتاج، أجزاء مخصصة، استشارات، صيانة، تطوير الويب).',
  },
  {
    key: 'portfolio',
    labelAr: 'بطاقات سجل الإنجازات',
    labelEn: 'Track Record / Portfolio Cards',
    hintAr: 'بطاقات المشاريع المنجزة في الصفحة الرئيسية مع صورها.',
  },
  {
    key: 'software_websites',
    labelAr: 'أنواع المواقع (تطوير الويب)',
    labelEn: 'Website Types (Software Page)',
    hintAr: 'البطاقات المعروضة في صفحة تطوير وتصميم مواقع الويب.',
  },
  {
    key: 'texts',
    labelAr: 'النصوص والعناوين العامة',
    labelEn: 'Site Texts & Headings',
    hintAr: 'نصوص وعناوين مخصصة (استخدم العنوان كمفتاح مثل hero_title أو about_heading أو نصاً عاماً).',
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
