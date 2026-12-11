import { prisma } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const verifySchema = z.object({
  code: z.string().min(6).max(6),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code } = verifySchema.parse(body);

    const school = await prisma.school.findUnique({
      where: { accessCode: code },
    });

    if (!school) {
      return NextResponse.json(
        { error: 'Noto\'g\'ri kod' },
        { status: 404 }
      );
    }

    if (!school.isActive) {
      return NextResponse.json(
        { error: 'Maktab deaktivlangan' },
        { status: 403 }
      );
    }

    // Set cookie
    const response = NextResponse.json({
      success: true,
      schoolId: school.id,
      schoolName: school.name,
    });

    response.cookies.set('school_id', school.id.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60, // 30 days
    });

    response.cookies.set('school_code', code, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Noto\'g\'ri ma\'lumot' },
        { status: 400 }
      );
    }
    console.error('Verify error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
