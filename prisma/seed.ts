import { PrismaClient, UserRole } from "@prisma/client";

const prisma = new PrismaClient();

type SeedUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  passwordHash: string;
};

const SEED_USERS: SeedUser[] = [
  {
    id: "bootstrap-contractor",
    name: "Bootstrap Contractor",
    email: "contractor@local.dev",
    role: UserRole.CONTRACTOR,
    passwordHash:
      "$2b$10$uLRtwYNddZKamuutlbST6e.8yo3WTVcWhdWHhneJcJZd3ncBfe3B2",
  },
  {
    id: "bootstrap-labor",
    name: "Bootstrap Labor",
    email: "labor@local.dev",
    role: UserRole.LABOR,
    passwordHash:
      "$2b$10$P4JSmc5P3g.gUxoLRxmamOsZnXtp/7R.iyq3UGU710ZHXjOlX4VY2",
  },
  {
    id: "bootstrap-user",
    name: "Bootstrap User",
    email: "user@local.dev",
    role: UserRole.USER,
    passwordHash:
      "$2b$10$Aegj1KCM0.9Lt6IrqGcaCugtJdsxbrbwk.BoQZq/URoTSawu/UZ1O",
  },
];

async function main() {
  for (const seedUser of SEED_USERS) {
    await prisma.user.upsert({
      where: { email: seedUser.email },
      update: {
        id: seedUser.id,
        name: seedUser.name,
        role: seedUser.role,
        passwordHash: seedUser.passwordHash,
      },
      create: {
        id: seedUser.id,
        name: seedUser.name,
        email: seedUser.email,
        role: seedUser.role,
        passwordHash: seedUser.passwordHash,
      },
    });
  }

  console.log("Seeded users:", SEED_USERS.map((user) => user.email).join(", "));
}

main()
  .catch((error) => {
    console.error("Prisma seed failed", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
