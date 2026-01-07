import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = session.user.id;
    const bookings = await prisma.booking.findMany({
      where: { clientId: userId },
      orderBy: { date: 'asc' },
      include: { psychologist: { include: { user: true } } }
    });

    return NextResponse.json({ bookings });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Booking GET error', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    // helpful logging for debugging
    // eslint-disable-next-line no-console
    console.log('POST /api/bookings body:', body);

    const { psychologistSipp, date, timeSlot, totalAmount } = body;

    if (!psychologistSipp || !date || !timeSlot || !totalAmount) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    // Find psychologist profile by SIPP number
    // Try to find by SIPP first
    let psychologist = await prisma.psychologistProfile.findUnique({ where: { sippNumber: psychologistSipp } });
    // eslint-disable-next-line no-console
    console.log('Found psychologist by sipp:', !!psychologist, psychologist ? psychologist.sippNumber : null);

    // If not found, try matching by provided psychologistName (case-insensitive)
    if (!psychologist && body.psychologistName) {
      psychologist = await prisma.psychologistProfile.findFirst({ where: { user: { name: { contains: body.psychologistName, mode: 'insensitive' } } } });
      // eslint-disable-next-line no-console
      console.log('Found psychologist by name fallback (contains):', !!psychologist);
    }

    if (!psychologist) {
      return NextResponse.json({ error: 'Psychologist not found' }, { status: 404 });
    }

    const userId = session.user?.id;
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const booking = await prisma.booking.create({
      data: {
        clientId: userId,
        psychologistId: psychologist.id,
        date: new Date(date),
        timeSlot,
        status: 'CONFIRMED',
        totalAmount: Number(totalAmount)
      }
    });

    // Set this psychologist as the client's current/assigned psychologist
    try {
      await prisma.clientProfile.upsert({
        where: { userId },
        update: { currentPsychologistId: psychologist.id },
        create: { userId, currentPsychologistId: psychologist.id }
      });
    } catch (e) {
      // eslint-disable-next-line no-console
      console.warn('Failed to upsert clientProfile currentPsychologistId', e);
    }

    return NextResponse.json({ booking });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Booking API error', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
