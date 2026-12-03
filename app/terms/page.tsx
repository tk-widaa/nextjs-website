import type { Metadata } from 'next';
import TermsView from '../components/TermsView';

export const metadata: Metadata = {
  title: 'شروط الاستخدام | معيار - miyar',
  description:
    'شروط الاستخدام والضوابط الفنية لاستخدام الموقع والأدوات الهندسية في مؤسسة معيار (miyar).',
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'شروط الاستخدام | معيار - miyar',
    description: 'شروط الاستخدام والضوابط الفنية في منصة معيار (miyar).',
    url: '/terms',
    images: [{ url: '/og-image.jpg', width: 800, height: 800, alt: 'شروط الاستخدام | معيار' }],
  },
};

export default function TermsPage() {
  return <TermsView />;
}
