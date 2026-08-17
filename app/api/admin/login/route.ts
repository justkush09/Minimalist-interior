import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@indianminimalist.com';
    const adminPass = process.env.ADMIN_PASSWORD || 'admin123';

    if (email !== adminEmail || password !== adminPass) {
      return NextResponse.json(
        { success: false, error: 'Invalid admin credentials' },
        { status: 401 }
      );
    }

    // Generate session token
    const token = `im_sess_${Date.now()}_${Math.random().toString(36).substring(2, 10)}`;

    // Set Secure HTTP-only cookie
    const cookieStore = cookies();
    cookieStore.set('im_admin_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24, // 24 hours
    });

    return NextResponse.json({
      success: true,
      user: {
        email: adminEmail,
        role: 'SUPER_ADMIN',
      },
    });
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json({ success: false, error: 'Authentication failed' }, { status: 500 });
  }
}
