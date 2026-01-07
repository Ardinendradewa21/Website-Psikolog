import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import DashboardContent from './DashboardContent';

// Force dynamic rendering since we are fetching user-specific data
export const dynamic = 'force-dynamic';

export default async function ClientDashboard() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  const userId = session.user.id;
  const userName = session.user.name || 'Pengguna';

  // Fetch real data from Prisma
  const [completedSessions, upcomingSessionsCount, totalHours, upcomingSession, consultationHistory] = await Promise.all([
    prisma.booking.count({
      where: { clientId: userId, status: 'COMPLETED' }
    }),
    prisma.booking.count({
      where: {
        clientId: userId,
        status: { in: ['CONFIRMED', 'PENDING'] },
        date: { gte: new Date() }
      }
    }),
    prisma.booking.count({
        where: { clientId: userId, status: 'COMPLETED' }
    }),
    prisma.booking.findFirst({
      where: {
        clientId: userId,
        status: { in: ['CONFIRMED', 'PENDING'] },
        date: { gte: new Date() }
      },
      orderBy: { date: 'asc' },
      include: { psychologist: { include: { user: true } } }
    }),
    prisma.booking.findMany({
      where: { clientId: userId, status: { in: ['COMPLETED', 'CANCELLED'] } },
      orderBy: { date: 'desc' },
      take: 5,
      include: { psychologist: { include: { user: true } } }
    })
  ]);

  // Fetch client's profile to get assigned/current psychologist (if any)
  const clientProfile = await prisma.clientProfile.findUnique({
    where: { userId },
    include: { currentPsychologist: { include: { user: true } } }
  });

  const assignedPsychologist = clientProfile?.currentPsychologist ?? null;

  // Pass plain objects to Client Component
  return (
    <DashboardContent
      userName={userName}
      completedSessions={completedSessions}
      upcomingSessionsCount={upcomingSessionsCount}
      totalHours={totalHours}
      upcomingSession={upcomingSession}
      consultationHistory={consultationHistory}
      assignedPsychologist={assignedPsychologist}
    />
  );
}
