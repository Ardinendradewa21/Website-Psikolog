const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const clientEmail = 'testclient@example.com';
  const psychSipp = '123456789';

  const client = await prisma.user.findUnique({ where: { email: clientEmail } });
  if (!client) {
    console.log('Client not found; run seed first');
    return;
  }

  const psych = await prisma.psychologistProfile.findUnique({ where: { sippNumber: psychSipp } });
  if (!psych) {
    console.log('Psychologist profile not found; run seed first');
    return;
  }

  const booking = await prisma.booking.create({
    data: {
      clientId: client.id,
      psychologistId: psych.id,
      date: new Date(Date.now() + 24 * 60 * 60 * 1000), // tomorrow
      timeSlot: '16:00',
      status: 'CONFIRMED',
      totalAmount: 155000
    }
  });

  console.log('Booking created:', booking.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
