import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request, ctx: any) {
  const params = ctx?.params;
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const booking = await prisma.booking.findUnique({
      where: { id: params.id },
      include: { psychologist: { include: { user: true } }, client: true }
    });

    if (!booking) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    // Ensure the user can only read their own booking (client) or the psychologist's user id
    const psychProfile = await prisma.psychologistProfile.findUnique({ where: { id: booking.psychologistId } });
    const psychUserId = psychProfile?.userId;
    if (booking.clientId !== session.user.id && psychUserId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    return NextResponse.json({ booking });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Booking GET by id error', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function DELETE(req: Request, ctx: any) {
  const params = ctx?.params;
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const booking = await prisma.booking.findUnique({ where: { id: params.id } });
    if (!booking) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    if (booking.clientId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Soft-cancel by updating status
    const cancelled = await prisma.booking.update({ where: { id: params.id }, data: { status: 'CANCELLED' } });

    return NextResponse.json({ booking: cancelled });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Booking DELETE error', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function PATCH(req: Request, ctx: any) {
  const params = ctx?.params;
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const { date, timeSlot, status } = body;

    const booking = await prisma.booking.findUnique({ where: { id: params.id } });
    if (!booking) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    // Only client who booked or the psychologist may reschedule/modify
    const userId = session.user.id;
    const psychologistProfile = await prisma.psychologistProfile.findUnique({ where: { id: booking.psychologistId } });
    const psychologistUserId = psychologistProfile?.userId;

    if (booking.clientId !== userId && psychologistUserId !== userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const updateData: any = {};
    if (date) updateData.date = new Date(date);
    if (timeSlot) updateData.timeSlot = timeSlot;
    if (status) updateData.status = status;

    const updated = await prisma.booking.update({ where: { id: params.id }, data: updateData });

    return NextResponse.json({ booking: updated });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Booking PATCH error', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
