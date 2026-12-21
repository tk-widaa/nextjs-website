"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { recordSiteVisit } from '../lib/supabase';

export default function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return;
    recordSiteVisit(pathname);
  }, [pathname]);

  return null;
}
