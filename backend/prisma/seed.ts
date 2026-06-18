import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  // Clear existing data for a clean seed
  await prisma.rating.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.store.deleteMany({});

  const password = await bcrypt.hash('Password123!', 10);

  // 1. Create Admin
  const admin = await prisma.user.create({
    data: {
      name: 'System Administrator',
      email: 'admin@test.com',
      password,
      address: 'AdminHQ',
      role: 'ADMIN'
    }
  });

  // 2. Create Stores
  const store1 = await prisma.store.create({
    data: { name: 'Tech Haven', email: 'contact@techhaven.com', address: '123 Silicon Ave' }
  });
  const store2 = await prisma.store.create({
    data: { name: 'Book Worm', email: 'hello@bookworm.com', address: '456 Library St' }
  });

  // 3. Create Store Owners
  await prisma.user.create({
    data: {
      name: 'Tech Owner', email: 'owner@techhaven.com', password, address: 'Owner House 1', role: 'STORE_OWNER', storeId: store1.id
    }
  });
  await prisma.user.create({
    data: {
      name: 'Book Owner', email: 'owner@bookworm.com', password, address: 'Owner House 2', role: 'STORE_OWNER', storeId: store2.id
    }
  });

  // 4. Create Normal Users & Ratings
  const user1 = await prisma.user.create({
    data: { name: 'Alice Normal', email: 'alice@test.com', password, address: '1 User Lane', role: 'USER' }
  });
  const user2 = await prisma.user.create({
    data: { name: 'Bob Regular', email: 'bob@test.com', password, address: '2 User Lane', role: 'USER' }
  });

  await prisma.rating.createMany({
    data: [
      { score: 5, userId: user1.id, storeId: store1.id },
      { score: 4, userId: user2.id, storeId: store1.id },
      { score: 5, userId: user1.id, storeId: store2.id }
    ]
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
