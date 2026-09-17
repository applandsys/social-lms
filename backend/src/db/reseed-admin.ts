import { db } from './index';
import { user, account } from './schema';
import { eq } from 'drizzle-orm';
import { auth } from '../modules/auth/auth.service';

async function main() {
  const adminEmail = 'admin@ogobd.com';
  const adminPassword = 'adminpassword123';

  console.log('Removing old admin user if exists...');
  const existingAdmins = await db.select().from(user).where(eq(user.email, adminEmail));
  
  if (existingAdmins.length > 0) {
    for (const admin of existingAdmins) {
      await db.delete(account).where(eq(account.userId, admin.id));
      await db.delete(user).where(eq(user.id, admin.id));
    }
    console.log('Old admin removed.');
  }

  console.log('Creating Admin user via better-auth API...');
  
  // We mock a request/response object or just pass headers if needed, 
  // but signUpEmail can usually be called with just the body.
  const res = await auth.api.signUpEmail({
    body: {
      email: adminEmail,
      password: adminPassword,
      name: 'System Administrator',
    }
  });

  if (res?.user) {
    console.log('Updating role to admin...');
    await db.update(user).set({ role: 'admin', nickname: 'admin' }).where(eq(user.id, res.user.id));
    
    console.log(`Admin user created successfully!`);
    console.log(`Email: ${adminEmail}`);
    console.log(`Password: ${adminPassword}`);
  } else {
    console.log('Failed to create admin:', res);
  }

  process.exit(0);
}

main().catch((err) => {
  console.error('Error seeding admin user:', err);
  process.exit(1);
});
