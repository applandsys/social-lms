import { db } from './index';
import { user, friendship, notification, account } from './schema';
import { faker } from '@faker-js/faker';
import bcrypt from 'bcryptjs';

async function main() {
  console.log('Seeding database...');

  console.log('Generating test user...');
  const testUserId = faker.string.uuid();
  const testUser = {
    id: testUserId,
    name: 'Test User',
    email: 'test@example.com',
    emailVerified: true,
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TestUser',
    nickname: 'testuser',
    createdAt: new Date(),
    updatedAt: new Date()
  };

  await db.insert(user).values(testUser);
  
  const hashedPassword = await bcrypt.hash('password123', 10);
  await db.insert(account).values({
    id: faker.string.uuid(),
    accountId: testUserId, // Better auth uses user id for accountId usually when using email? Wait, better-auth email uses the email string or local ID. It usually sets providerId to 'credential' and accountId to email or username. Let's just use email.
    providerId: 'credential',
    userId: testUserId,
    password: hashedPassword,
    createdAt: new Date(),
    updatedAt: new Date()
  });

  console.log('Test user created: test@example.com / password123');

  console.log('Generating random users...');
  const usersToInsert = [];
  
  for (let i = 0; i < 20; i++) {
    usersToInsert.push({
      id: faker.string.uuid(),
      name: faker.person.fullName(),
      email: faker.internet.email(),
      emailVerified: true,
      image: faker.image.avatar(),
      nickname: faker.internet.username(),
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }

  const insertedUsers = await db.insert(user).values(usersToInsert).returning();
  console.log(`Inserted ${insertedUsers.length} random users.`);

  console.log('Generating friendships & notifications for Test User...');
  const friendshipsToInsert = [];
  const notificationsToInsert = [];
  
  // Make 5 accepted friends for test user
  for (let i = 0; i < 5; i++) {
    const friend = insertedUsers[i];
    friendshipsToInsert.push({
      id: faker.string.uuid(),
      userId1: testUserId,
      userId2: friend.id,
      status: 'accepted',
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }

  // Make 3 pending friend requests targeted AT the test user
  for (let i = 5; i < 8; i++) {
    const requester = insertedUsers[i];
    friendshipsToInsert.push({
      id: faker.string.uuid(),
      userId1: requester.id,
      userId2: testUserId,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    // Add notifications for these
    notificationsToInsert.push({
      id: faker.string.uuid(),
      userId: testUserId,
      sourceUserId: requester.id,
      type: 'friend_request',
      isRead: false,
      createdAt: new Date()
    });
  }

  // Make 2 pending requests FROM the test user to others
  for (let i = 8; i < 10; i++) {
    const receiver = insertedUsers[i];
    friendshipsToInsert.push({
      id: faker.string.uuid(),
      userId1: testUserId,
      userId2: receiver.id,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }

  if (friendshipsToInsert.length > 0) {
    const insertedFriendships = await db.insert(friendship).values(friendshipsToInsert).returning();
    console.log(`Inserted ${insertedFriendships.length} friendships.`);
  }

  if (notificationsToInsert.length > 0) {
    await db.insert(notification).values(notificationsToInsert);
    console.log(`Inserted ${notificationsToInsert.length} notifications.`);
  }

  console.log('Database seeding completed successfully.');
  process.exit(0);
}

main().catch((err) => {
  console.error('Error seeding database:', err);
  process.exit(1);
});
