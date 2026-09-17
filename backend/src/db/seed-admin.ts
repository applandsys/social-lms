import { db } from './index';
import { user, account } from './schema';
import { eq } from 'drizzle-orm';
import { faker } from '@faker-js/faker';
import bcrypt from 'bcryptjs';

async function main() {
  console.log('Checking for existing admin user...');
  
  const existingAdmins = await db.select().from(user).where(eq(user.role, 'admin'));
  
  if (existingAdmins.length > 0) {
    console.log(`Admin user already exists: ${existingAdmins[0].email}`);
    process.exit(0);
  }

  console.log('Creating Admin user...');
  const adminId = faker.string.uuid();
  const adminEmail = 'admin@ogobd.com';
  const adminPassword = 'adminpassword123';

  await db.insert(user).values({
    id: adminId,
    name: 'System Administrator',
    email: adminEmail,
    emailVerified: true,
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
    nickname: 'admin',
    role: 'admin',
    createdAt: new Date(),
    updatedAt: new Date()
  });

  const hashedPassword = await bcrypt.hash(adminPassword, 10);
  await db.insert(account).values({
    id: faker.string.uuid(),
    accountId: adminId,
    providerId: 'credential',
    userId: adminId,
    password: hashedPassword,
    createdAt: new Date(),
    updatedAt: new Date()
  });

  console.log(`Admin user created successfully!`);
  console.log(`Email: ${adminEmail}`);
  console.log(`Password: ${adminPassword}`);
  
  process.exit(0);
}

main().catch((err) => {
  console.error('Error seeding admin user:', err);
  process.exit(1);
});
