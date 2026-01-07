const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const clientEmail = 'testclient@example.com';
  const clientPassword = 'password123';
  const psychEmail = 'psych1@example.com';
  const psychPassword = 'password123';
  const psychSipp = '123456789';

  const hashedClient = await bcrypt.hash(clientPassword, 10);
  const hashedPsych = await bcrypt.hash(psychPassword, 10);

  // Upsert client user
  const client = await prisma.user.upsert({
    where: { email: clientEmail },
    update: { password: hashedClient, name: 'Test Client', role: 'CLIENT' },
    create: { email: clientEmail, password: hashedClient, name: 'Test Client', role: 'CLIENT' }
  });

  console.log('Client user ensured:', clientEmail);

  // Upsert psychologist user
  const psychUser = await prisma.user.upsert({
    where: { email: psychEmail },
    update: { password: hashedPsych, name: 'Dra. Rina Situmorang', role: 'PSYCHOLOGIST' },
    create: { email: psychEmail, password: hashedPsych, name: 'Dra. Rina Situmorang', role: 'PSYCHOLOGIST' }
  });

  console.log('Psychologist user ensured:', psychEmail);

  // Upsert psychologist profile
  const psychProfile = await prisma.psychologistProfile.upsert({
    where: { sippNumber: psychSipp },
    update: {
      userId: psychUser.id,
      specialization: ['Kecemasan', 'Stress'],
      experienceYears: 8,
      bio: 'Psikolog seeded untuk pengujian',
      pricePerHour: 150000,
      rating: 4.9
    },
    create: {
      userId: psychUser.id,
      sippNumber: psychSipp,
      specialization: ['Kecemasan', 'Stress'],
      experienceYears: 8,
      bio: 'Psikolog seeded untuk pengujian',
      pricePerHour: 150000,
      rating: 4.9
    }
  });

  console.log('Psychologist profile ensured:', psychSipp);

  // Optionally create a schedule entry if none
  const schedule = await prisma.schedule.findFirst({ where: { psychologistId: psychProfile.id } });
  if (!schedule) {
    await prisma.schedule.create({
      data: {
        psychologistId: psychProfile.id,
        dayOfWeek: new Date().getDay(),
        startTime: '09:00',
        endTime: '17:00',
        isAvailable: true
      }
    });
    console.log('Default schedule created for psychologist');
  }

  console.log('Seeding finished. Credentials:');
  console.log('Client ->', clientEmail, '/', clientPassword);
  console.log('Psychologist ->', psychEmail, '/', psychPassword);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
