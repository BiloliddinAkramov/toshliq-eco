const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seed boshlanmoqda...');

  // Admin yaratish
  const adminPasswordHash = bcrypt.hashSync('admin123', 10);
  const admin = await prisma.admin.upsert({
    where: { login: 'admin' },
    update: {},
    create: {
      login: 'admin',
      passwordHash: adminPasswordHash,
    },
  });
  console.log('✅ Admin yaratildi:', admin.login);

  // Ish turlari
  const workTypes = await prisma.workType.createMany({
    data: [
      { name: 'Daraxt ekish', points: 10, icon: '🌳' },
      { name: 'Makulatura yig\'ish', points: 8, icon: '♻️' },
      { name: 'Maktab hovlisini obodonlashtirish', points: 7, icon: '🏫' },
      { name: 'Tozalash aksiyasi', points: 6, icon: '🧹' },
      { name: 'Ekologik dars/tadbir', points: 5, icon: '📚' },
    ],
    skipDuplicates: true,
  });
  console.log('✅ Ish turlari yaratildi');

  // Namunaviy maktablar
  const schools = await prisma.school.createMany({
    data: [
      {
        name: '1-sonli Toshliq maktabi',
        number: 1,
        address: 'Toshliq, Shahrisabz ko\'chasi',
      },
      {
        name: '2-sonli Toshliq maktabi',
        number: 2,
        address: 'Toshliq, Mustaqillik ko\'chasi',
      },
      {
        name: '3-sonli Toshliq maktabi',
        number: 3,
        address: 'Toshliq, Mustaqillik maydoni',
      },
      {
        name: '4-sonli Toshliq maktabi',
        number: 4,
        address: 'Toshliq, Chirchiq ko\'chasi',
      },
      {
        name: '5-sonli Toshliq maktabi',
        number: 5,
        address: 'Toshliq, Navoi ko\'chasi',
      },
    ],
    skipDuplicates: true,
  });
  console.log('✅ 5 ta namunaviy maktab yaratildi');

  // Namunaviy ishlar
  const getWorkTypes = await prisma.workType.findMany();
  const getSchools = await prisma.school.findMany().then(s => s.slice(0, 3));

  if (getWorkTypes.length > 0 && getSchools.length > 0) {
    const works = await prisma.work.createMany({
      data: [
        {
          schoolId: getSchools[0].id,
          typeId: getWorkTypes[0].id,
          title: 'Shayx Zaynullabidiy bog\'iga daraxt ekdik',
          description: 'Maktab talabalarini bilan 50 ta daraxt ekdik',
          workDate: new Date('2026-11-15'),
          status: 'approved',
        },
        {
          schoolId: getSchools[1].id,
          typeId: getWorkTypes[1].id,
          title: 'Makulatura yig\'ish aksiyasi',
          description: 'Jami 100 kg makulatura yig\'ildi',
          workDate: new Date('2026-11-20'),
          status: 'approved',
        },
        {
          schoolId: getSchools[2].id,
          typeId: getWorkTypes[2].id,
          title: 'Maktab hovlisini zargarlik ishlar',
          description: 'Maktab hovlisiga gul ekildi va o\'tlar kesildi',
          workDate: new Date('2026-11-25'),
          status: 'pending',
        },
      ],
      skipDuplicates: true,
    });
    console.log('✅ Namunaviy ishlar yaratildi');
  }

  console.log('✨ Seed tugatildi!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
