import type { Metadata } from 'next';
import NotFoundView from './components/NotFoundView';

export const metadata: Metadata = {
  title: '404 | الصفحة غير موجودة - معيار miyar',
  description: 'الصفحة المطلوبة غير موجودة في موقع مؤسسة معيار للحلول الهندسية والبرمجية.',
};

export default function NotFound() {
  return <NotFoundView />;
}
