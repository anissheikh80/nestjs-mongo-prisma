import { PrismaClient, Role } from '../generated/prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

type SeedUser = {
  email: string;
  password: string;
  role: Role;
};

const seedUser: SeedUser = {
  email: process.env.SEED_SUPER_ADMIN_EMAIL ?? 'superadmin@example.com',
  password: process.env.SEED_SUPER_ADMIN_PASSWORD ?? 'ChangeMe123!',
  role: Role.SUPER_ADMIN,
};

async function main() {
  const hash = await bcrypt.hash(seedUser.password, 10);
  await prisma.user.upsert({
    where: { email: seedUser.email },
    update: { password: hash, role: seedUser.role },
    create: { email: seedUser.email, password: hash, role: seedUser.role },
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
