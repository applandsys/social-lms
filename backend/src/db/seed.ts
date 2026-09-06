import { db } from './index';
import { user, follow, notification, account, studyAbroadOffer } from './schema';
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

  console.log('Generating study abroad offers...');
  const offersToInsert = [
    {
      id: faker.string.uuid(),
      countryCode: "GB",
      consultancy: "ড্রীম ভিসা কনসালটেন্সি",
      discount: "১৫% ছাড়",
      featured: true,
      title: "যুক্তরাজ্য স্টাডি ভিসা প্যাকেজ",
      description: "স্নাতক ও স্নাতকোত্তর ভর্তি থেকে শুরু করে ভিসা প্রসেসিং সহ যাবতীয় সহায়তা।",
      audience: "ব্যাচেলর/মাস্টার্স ভর্তি শিক্ষার্থী • যুক্তরাজ্য",
      originalPrice: "৳ ৩৮,০০০",
      price: "৳ ৩২,২০০",
      date: "৩০ সেপ্টেম্বর ২০২৪",
      hotDeal: false,
    },
    {
      id: faker.string.uuid(),
      countryCode: "AU",
      consultancy: "ব্রিজ এডুকেশন",
      discount: null,
      featured: true,
      title: "অস্ট্রেলিয়া স্কলারশিপ গাইডেন্স",
      description: "শীর্ষ বিশ্ববিদ্যালয়গুলোতে আংশিক স্কলারশিপ প্রাপ্তির সুবর্ণ সুযোগ।",
      audience: "HSC/A Level শিক্ষার্থী • অস্ট্রেলিয়া",
      originalPrice: null,
      price: "৳ ৩৫,৫০০",
      date: "১৫ অক্টোবর ২০২৪",
      hotDeal: false,
    },
    {
      id: faker.string.uuid(),
      countryCode: "CA",
      consultancy: "গ্লোবাল কনসালটেন্টস",
      discount: "১০% ছাড়",
      featured: false,
      title: "কানাডা স্টাডি পারমিট প্রসেসিং",
      description: "সহজ শর্তে ও দ্রুততম সময়ে কানাডার স্টাডি পারমিট আবেদন প্রসেসিং।",
      audience: "ডিপ্লোমা/স্নাতক শিক্ষার্থী • কানাডা",
      originalPrice: "৳ ৫০,০০০",
      price: "৳ ৪৫,০০০",
      date: "৫ নভেম্বর ২০২৪",
      hotDeal: true,
    },
    {
      id: faker.string.uuid(),
      countryCode: "DE",
      consultancy: "ইউরোপাথ",
      discount: null,
      featured: false,
      title: "জার্মানি ফ্রি-টিউশন ভর্তি সহায়তা",
      description: "পাবলিক বিশ্ববিদ্যালয়গুলোতে বিনামূল্যে উচ্চশিক্ষার সম্পূর্ণ গাইডলাইন।",
      audience: "ইঞ্জিনিয়ারিং শিক্ষার্থী • জার্মানি",
      originalPrice: null,
      price: "৳ ২৮,০০০",
      date: "২০ সেপ্টেম্বর ২০২৪",
      hotDeal: false,
    },
    {
      id: faker.string.uuid(),
      countryCode: "KR",
      consultancy: "সিউল ড্রিম",
      discount: "২৫% ছাড়",
      featured: true,
      title: "দক্ষিণ কোরিয়া ভাষা কোর্স + ভর্তি",
      description: "কোরিয়ান ভাষা কোর্স এবং সরাসরি বিশ্ববিদ্যালয়ে ভর্তির সুযোগ।",
      audience: "HSC পাসকৃত শিক্ষার্থী • দক্ষিণ কোরিয়া",
      originalPrice: "৳ ৩২,০০০",
      price: "৳ ২৪,০০০",
      date: "১০ ডিসেম্বর ২০২৪",
      hotDeal: true,
    }
  ];
  await db.insert(studyAbroadOffer).values(offersToInsert);
  console.log(`Inserted ${offersToInsert.length} study abroad offers.`);

  console.log('Database seeding completed successfully.');
  process.exit(0);
}

main().catch((err) => {
  console.error('Error seeding database:', err);
  process.exit(1);
});
