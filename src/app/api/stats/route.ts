import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const schoolsCount = await prisma.school.count();

    const approvedWorks = await prisma.work.findMany({
      where: { status: 'approved' },
      include: { type: true },
    });

    const approvedWorksCount = approvedWorks.length;

    let treeCount = 0;
    let recycleCount = 0;

    for (const work of approvedWorks) {
      if (work.type.name.includes('Daraxt')) {
        treeCount += 1; // Assuming 1 tree per work
      }
      if (work.type.name.includes('Makulatura')) {
        recycleCount += 100; // Assuming 100kg per work
      }
    }

    return NextResponse.json({
      schoolsCount,
      approvedWorksCount,
      treeCount,
      recycleCount,
    });
  } catch (error) {
    console.error('Stats error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
