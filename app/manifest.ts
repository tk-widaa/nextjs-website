import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'معيار | للحلول الهندسية والبرمجية - miyar',
    short_name: 'miyar',
    description:
      'مؤسسة معيار (miyar) للحلول الهندسية المتكاملة في أنظمة المباني MEP وخطوط الإنتاج وتصميم وتطوير مواقع الويب.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#1d4ed8',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
