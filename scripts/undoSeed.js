const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Undoing seed...');
  const clientEmail = 'testclient@example.com';
  const psychEmail = 'psych1@example.com';
  const psychSipp = '123456789';

  // Delete bookings related to client
  const client = await prisma.user.findUnique({ where: { email: clientEmail } });
  if (client) {
    await prisma.booking.deleteMany({ where: { clientId: client.id } });
    console.log('Deleted bookings for client');
  }

  // Delete bookings related to psychologist profile
  const psychProfile = await prisma.psychologistProfile.findUnique({ where: { sippNumber: psychSipp } });
  if (psychProfile) {
    await prisma.booking.deleteMany({ where: { psychologistId: psychProfile.id } });
    await prisma.schedule.deleteMany({ where: { psychologistId: psychProfile.id } });
    console.log('Deleted bookings and schedules for psychologist');
  }

  // Delete psychologist profile
  if (psychProfile) {
    await prisma.psychologistProfile.deleteMany({ where: { id: psychProfile.id } });
    console.log('Deleted psychologist profile');
  }

  // Delete users
  await prisma.user.deleteMany({ where: { email: { in: [clientEmail, psychEmail] } } });
  console.log('Deleted users');

  console.log('Undo seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
