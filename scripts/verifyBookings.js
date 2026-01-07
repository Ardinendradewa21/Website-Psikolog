const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const clientEmail = 'testclient@example.com';
  const client = await prisma.user.findUnique({ where: { email: clientEmail } });
  if (!client) {
    console.log('Client not found:', clientEmail, '- nothing to verify.');
    return;
  }

  const bookings = await prisma.booking.findMany({
    where: { clientId: client.id },
    include: { psychologist: { include: { user: true } } },
    orderBy: { date: 'asc' }
  });

  console.log(`Found ${bookings.length} bookings for ${clientEmail}`);
  bookings.forEach((b) => {
    console.log('---');
    console.log('id:', b.id);
    console.log('date:', b.date.toISOString());
    console.log('timeSlot:', b.timeSlot);
    console.log('status:', b.status);
    console.log('psy:', b.psychologist?.user?.name, 'sipp:', b.psychologist?.sippNumber);
    console.log('amount:', b.totalAmount);
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
