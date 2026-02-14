import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Hash the admin password
  const hashedPassword = await bcrypt.hash('@Abc123456', 10);

  // Create or update admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@amazoniabanco.com' },
    update: {},
    create: {
      email: 'admin@amazoniabanco.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  console.log('✅ Admin user created:', admin.email);
  console.log('📧 Email: admin@amazoniabanco.com');
  console.log('🔑 Password: @Abc123456');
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
