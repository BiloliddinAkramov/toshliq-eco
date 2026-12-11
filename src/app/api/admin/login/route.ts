import { prisma } from '@/lib/db';
import { verifyPassword } from '@/lib/utils';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const loginSchema = z.object({
  login: z.string().min(3),
  password: z.string().min(6),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { login, password } = loginSchema.parse(body);

    const admin = await prisma.admin.findUnique({
      where: { login },
    });

    if (!admin || !verifyPassword(password, admin.passwordHash)) {
      return NextResponse.json(
        { error: 'Noto\'g\'ri login yoki parol' },
        { status: 401 }
      );
    }

    const response = NextResponse.json({
      success: true,
      message: 'Tizimga kiridingiz',
    });

    response.cookies.set('admin_id', admin.id.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60, // 1 day
    });

    return response;
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Noto\'g\'ri ma\'lumot' },
        { status: 400 }
      );
    }
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
