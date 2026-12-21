import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  verifySessionToken,
  clearSessionCookie,
} from '@/app/lib/adminSession';
import { INACTIVITY_TIMEOUT_MS } from '@/app/lib/cmsValidation';

export async function GET(req: NextRequest) {
  const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const result = verifySessionToken(token);

  if (!result.valid) {
    const res = NextResponse.json(
      {
        authenticated: false,
        expired: result.expired,
        error: result.expired
          ? 'انتهت الجلسة بسبب عدم النشاط لمدة 15 دقيقة.'
          : undefined,
      },
      { status: 401 }
    );
    clearSessionCookie(res);
    return res;
  }

  const remainingMs = Math.max(0, INACTIVITY_TIMEOUT_MS - (Date.now() - result.payload.lastActivity));
  return NextResponse.json({
    authenticated: true,
    email: result.payload.email,
    userId: result.payload.userId,
    lastActivity: result.payload.lastActivity,
    remainingMs,
  });
}
