import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    // Find psychologist profile for this user
    const psych = await prisma.psychologistProfile.findUnique({ where: { userId: session.user.id } });
    if (!psych) return NextResponse.json({ error: 'Not a psychologist' }, { status: 403 });

    const bookings = await prisma.booking.findMany({
      where: { psychologistId: psych.id },
      include: { client: true },
      orderBy: { date: 'asc' }
    });

    return NextResponse.json({ bookings });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Psychologist bookings GET error', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
