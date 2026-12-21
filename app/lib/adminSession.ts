import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { INACTIVITY_TIMEOUT_MS } from './cmsValidation';

export const ADMIN_SESSION_COOKIE = 'miyar_admin_session';

export interface AdminSessionPayload {
  userId: string;
  email: string;
  lastActivity: number;
}

function getSigningSecret(): string {
  // Server-side only secret; falls back to an HMAC key derived from server env values
  // so it never exposes any private service role key to client bundles.
  return (
    process.env.ADMIN_SESSION_SECRET ||
    crypto
      .createHash('sha256')
      .update(`miyar-cms:${process.env.NEXT_PUBLIC_SUPABASE_URL || 'local'}:v1`)
      .digest('hex')
  );
}

function signPayload(data: string): string {
  return crypto
    .createHmac('sha256', getSigningSecret())
    .update(data)
    .digest('base64url');
}

export function createSessionToken(payload: AdminSessionPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = signPayload(encoded);
  return `${encoded}.${signature}`;
}

export function verifySessionToken(
  token: string | undefined
): { valid: true; payload: AdminSessionPayload } | { valid: false; expired: boolean } {
  if (!token || !token.includes('.')) {
    return { valid: false, expired: false };
  }

  const [encoded, signature] = token.split('.');
  if (!encoded || !signature) {
    return { valid: false, expired: false };
  }

  const expected = signPayload(encoded);
  const sigBuf = Buffer.from(signature, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return { valid: false, expired: false };
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as AdminSessionPayload;
    if (!parsed.userId || !parsed.email || typeof parsed.lastActivity !== 'number') {
      return { valid: false, expired: false };
    }

    const elapsed = Date.now() - parsed.lastActivity;
    if (elapsed > INACTIVITY_TIMEOUT_MS) {
      return { valid: false, expired: true };
    }

    return { valid: true, payload: parsed };
  } catch {
    return { valid: false, expired: false };
  }
}

export function attachSessionCookie(res: NextResponse, payload: AdminSessionPayload): void {
  const token = createSessionToken(payload);
  res.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24, // actual expiration is strictly enforced via lastActivity (15 min)
  });
}

export function clearSessionCookie(res: NextResponse): void {
  res.cookies.set(ADMIN_SESSION_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
}
