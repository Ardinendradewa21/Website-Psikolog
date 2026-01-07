import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Sidebar from '@/components/Sidebar';
import Link from 'next/link';
import BookingItem from './BookingItem';

export const dynamic = 'force-dynamic';

export default async function SchedulePage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const userId = session.user.id;

  const bookings = await prisma.booking.findMany({
    where: { clientId: userId },
    orderBy: { date: 'asc' },
    include: { psychologist: { include: { user: true } } }
  });

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role="client" />
      <main className="flex-1 p-8 ml-64">
        <h1 className="text-2xl font-bold mb-6">Jadwal Saya</h1>
        <div className="space-y-4">
          {bookings.length === 0 ? (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center text-slate-500">Belum ada jadwal. <Link href="/psychologists" className="text-primary-600 font-bold">Cari Psikolog</Link></div>
          ) : (
            bookings.map((b) => (
              <BookingItem key={b.id} booking={b} />
            ))
          )}
        </div>
      </main>
    </div>
  );
}
