import { prisma } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const period = request.nextUrl.searchParams.get('period') || 'total';

    let dateFilter = {};
    if (period === 'monthly') {
      const now = new Date();
      const monthAgo = new Date(now.getFullYear(), now.getMonth(), 1);
      dateFilter = {
        createdAt: {
          gte: monthAgo,
        },
      };
    }

    const schools = await prisma.school.findMany({
      include: {
        works: {
          where: {
            status: 'approved',
            ...dateFilter,
          },
          include: {
            type: true,
          },
        },
      },
    });

    const ranking = schools
      .map((school: any) => ({
        schoolId: school.id,
        schoolName: school.name,
        schoolNumber: school.number,
        totalPoints: school.works.reduce((sum: number, work: any) => sum + work.type.points, 0),
        approvedWorks: school.works.length,
      }))
      .sort((a: any, b: any) => b.totalPoints - a.totalPoints)
      .slice(0, 10)
      .map((item: any, index: number) => ({
        ...item,
        rank: index + 1,
      }));

    return NextResponse.json(ranking);
  } catch (error) {
    console.error('Ranking error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
