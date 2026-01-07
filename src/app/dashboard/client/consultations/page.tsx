import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Sidebar from '@/components/Sidebar';

export const dynamic = 'force-dynamic';

export default async function ConsultationsPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const userId = session.user.id;

  const history = await prisma.booking.findMany({
    where: { clientId: userId, status: { in: ['COMPLETED', 'CANCELLED'] } },
    orderBy: { date: 'desc' },
    include: { psychologist: { include: { user: true } } }
  });

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role="client" />
      <main className="flex-1 p-8 ml-64">
        <h1 className="text-2xl font-bold mb-6">Konsultasi</h1>
        <div className="space-y-4">
          {history.length === 0 ? (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center text-slate-500">Belum ada riwayat.</div>
          ) : (
            history.map((b) => (
              <div key={b.id} className="bg-white p-4 rounded-xl border border-slate-100 flex justify-between items-center">
                <div>
                  <p className="font-bold">{b.psychologist?.user.name ?? 'Psikolog'}</p>
                  <p className="text-sm text-slate-500">{new Date(b.date).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">{b.status}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
