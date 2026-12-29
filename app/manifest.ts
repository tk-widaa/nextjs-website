import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'معيار | للحلول الهندسية والبرمجية - MIYAR',
    short_name: 'MIYAR',
    description:
      'مؤسسة معيار (MIYAR) للحلول الهندسية المتكاملة في أنظمة المباني MEP وخطوط الإنتاج وهندسة الكهرباء وتصميم وتطوير مواقع الويب.',
    start_url: '/',
    display: 'standalone',
    background_color: '#051024',
    theme_color: '#051024',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
