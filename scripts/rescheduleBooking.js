const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const clientEmail = 'testclient@example.com';
  const client = await prisma.user.findUnique({ where: { email: clientEmail } });
  if (!client) {
    console.log('Client not found; run seed first');
    return;
  }

  const bookings = await prisma.booking.findMany({ where: { clientId: client.id }, orderBy: { date: 'asc' } });
  if (!bookings || bookings.length === 0) {
    console.log('No bookings to reschedule');
    return;
  }

  const b = bookings[0];
  const newDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000); // +3 days

  const updated = await prisma.booking.update({ where: { id: b.id }, data: { date: newDate, timeSlot: '17:00' } });
  console.log('Rescheduled booking:', updated.id, 'new date:', updated.date.toISOString(), 'timeSlot:', updated.timeSlot);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
