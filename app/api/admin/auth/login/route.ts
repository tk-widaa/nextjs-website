import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { validateAdminIdentifier } from '@/app/lib/cmsValidation';
import { attachSessionCookie } from '@/app/lib/adminSession';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { identifier?: string; password?: string };
    const identifier = (body.identifier || '').trim();
    const password = body.password || '';

    // Server-side validation of username/email against forbidden characters and length limits
    const check = validateAdminIdentifier(identifier);
    if (!check.valid) {
      return NextResponse.json({ error: check.error }, { status: 400 });
    }

    if (!password || password.length < 4) {
      return NextResponse.json({ error: 'يرجى إدخال كلمة المرور.' }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ error: 'إعدادات Supabase غير مكتملة على الخادم.' }, { status: 500 });
    }

    // If user typed an allowed username without @, reject cleanly or map via optional ADMIN_EMAIL
    let email = identifier;
    if (!identifier.includes('@')) {
      const mappedEmail = process.env.ADMIN_DEFAULT_EMAIL;
      const mappedUser = process.env.ADMIN_USERNAME;
      if (mappedEmail && mappedUser && identifier.toLowerCase() === mappedUser.toLowerCase()) {
        email = mappedEmail;
      } else {
        return NextResponse.json(
          { error: 'يرجى إدخال البريد الإلكتروني الخاص بالمدير أو التأكد من صحة اسم المستخدم.' },
          { status: 400 }
        );
      }
    }

    const client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data, error } = await client.auth.signInWithPassword({ email, password });

    if (error || !data.session || !data.user) {
      return NextResponse.json(
        { error: 'بيانات الدخول غير صحيحة. تأكد من البريد الإلكتروني وكلمة المرور.' },
        { status: 401 }
      );
    }

    const res = NextResponse.json({
      ok: true,
      session: {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
      },
      user: {
        id: data.user.id,
        email: data.user.email,
        display_name: data.user.user_metadata?.display_name || '',
      },
      lastActivity: Date.now(),
    });

    attachSessionCookie(res, {
      userId: data.user.id,
      email: data.user.email || email,
      lastActivity: Date.now(),
    });

    return res;
  } catch {
    return NextResponse.json({ error: 'تعذر معالجة طلب تسجيل الدخول.' }, { status: 500 });
  }
}
