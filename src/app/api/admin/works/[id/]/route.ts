import { prisma } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const approveSchema = z.object({
  action: z.enum(['approve', 'reject']),
  rejectReason: z.string().optional(),
});

async function checkAdminAuth(request: NextRequest) {
  const adminId = request.cookies.get('admin_id')?.value;
  return !!adminId;
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const isAdmin = await checkAdminAuth(request);
    if (!isAdmin) {
      return NextResponse.json(
        { error: 'Sizga ruxsat yo\'q' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { action, rejectReason } = approveSchema.parse(body);

    const workId = parseInt(params.id);

    if (action === 'approve') {
      await prisma.work.update({
        where: { id: workId },
        data: { status: 'approved' },
      });
    } else if (action === 'reject') {
      await prisma.work.update({
        where: { id: workId },
        data: {
          status: 'rejected',
          rejectReason: rejectReason || 'Rad etildi',
        },
      });
    }

    return NextResponse.json({
      success: true,
      message: `Ish ${action === 'approve' ? 'tasdiqlandi' : 'rad etildi'}`,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Noto\'g\'ri ma\'lumot' },
        { status: 400 }
      );
    }
    console.error('Work action error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
