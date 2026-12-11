import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const schools = await prisma.school.findMany({
      where: { isActive: true },
      include: {
        works: {
          where: { status: 'approved' },
          include: { type: true },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });

    const schoolsWithStats = schools.map((school: any) => ({
      ...school,
      totalPoints: school.works.reduce((sum: number, work: any) => sum + work.type.points, 0),
      approvedWorksCount: school.works.length,
    }));

    return NextResponse.json(schoolsWithStats);
  } catch (error) {
    console.error('Schools error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
