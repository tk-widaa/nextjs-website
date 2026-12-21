import { NextResponse } from 'next/server';
import { clearSessionCookie } from '@/app/lib/adminSession';

export async function POST() {
  const res = NextResponse.json({ ok: true });
  clearSessionCookie(res);
  return res;
}
