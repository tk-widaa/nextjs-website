import type { MetadataRoute } from 'next';
import { SITE_URL } from './lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/services/mep', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/production-lines', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/custom-parts', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/consulting', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/online-maintenance', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/electrical', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/software', changeFrequency: 'weekly', priority: 0.95 },
    { path: '/privacy', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.4 },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
