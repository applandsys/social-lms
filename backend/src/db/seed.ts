import { db } from './index';
import { user, follow, notification, account } from './schema';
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

  console.log('Generating follows & notifications for Test User...');
  const followsToInsert = [];
  const notificationsToInsert = [];
  
  // Make 5 users follow test user
  for (let i = 0; i < 5; i++) {
    const follower = insertedUsers[i];
    followsToInsert.push({
      id: faker.string.uuid(),
      followerId: follower.id,
      followingId: testUserId,
      createdAt: new Date()
    });
    
    // Add notifications for these
    notificationsToInsert.push({
      id: faker.string.uuid(),
      userId: testUserId,
      sourceUserId: follower.id,
      type: 'new_follower',
      isRead: false,
      createdAt: new Date()
    });
  }

  // Make test user follow 3 other users
  for (let i = 5; i < 8; i++) {
    const following = insertedUsers[i];
    followsToInsert.push({
      id: faker.string.uuid(),
      followerId: testUserId,
      followingId: following.id,
      createdAt: new Date()
    });
  }

  if (followsToInsert.length > 0) {
    const insertedFollows = await db.insert(follow).values(followsToInsert).returning();
    console.log(`Inserted ${insertedFollows.length} follows.`);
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
