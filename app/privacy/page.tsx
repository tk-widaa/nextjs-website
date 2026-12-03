import type { Metadata } from 'next';
import PrivacyView from '../components/PrivacyView';

export const metadata: Metadata = {
  title: 'سياسة الخصوصية | معيار - miyar',
  description:
    'تعرف على سياسة الخصوصية وحماية البيانات في موقع مؤسسة معيار للحلول الهندسية والبرمجية (miyar).',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'سياسة الخصوصية | معيار - miyar',
    description: 'سياسة الخصوصية وتفضيلات المتصفح في منصة معيار (miyar).',
    url: '/privacy',
    images: [{ url: '/og-image.jpg', width: 800, height: 800, alt: 'سياسة الخصوصية | معيار' }],
  },
};

export default function PrivacyPage() {
  return <PrivacyView />;
}
