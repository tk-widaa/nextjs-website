import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  verifySessionToken,
  attachSessionCookie,
  clearSessionCookie,
} from '@/app/lib/adminSession';

export async function POST(req: NextRequest) {
  const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const result = verifySessionToken(token);

  if (!result.valid) {
    const res = NextResponse.json(
      {
        valid: false,
        expired: result.expired,
        error: result.expired
          ? 'انتهت الجلسة بسبب عدم النشاط لمدة 15 دقيقة.'
          : 'الجلسة غير صالحة.',
      },
      { status: 401 }
    );
    clearSessionCookie(res);
    return res;
  }

  const now = Date.now();
  const res = NextResponse.json({
    valid: true,
    lastActivity: now,
    email: result.payload.email,
  });

  attachSessionCookie(res, {
    ...result.payload,
    lastActivity: now,
  });

  return res;
}
