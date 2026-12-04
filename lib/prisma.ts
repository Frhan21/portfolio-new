import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/generated/prisma/client';

const globalPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const databaseUrl = new URL(process.env.DATABASE_URL!);
const ca = process.env.DATABASE_CA_CERT?.replace(/\\n/g, '\n');

// Default tetap SSL (require). Untuk Postgres lokal, tambahkan ?sslmode=disable di DATABASE_URL.
const useSsl = databaseUrl.searchParams.get('sslmode') !== 'disable';

if (useSsl && !ca) throw new Error('DATABASE_CA_CERT belum dikonfigurasi');
databaseUrl.searchParams.delete('sslmode');

const adapter = new PrismaPg({
  connectionString: databaseUrl.toString(),
  ssl: useSsl ? { rejectUnauthorized: true, ca } : undefined,
});

const prisma =
  globalPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: ['query'],
  });

if (process.env.NODE_ENV !== 'production') globalPrisma.prisma = prisma;

export default prisma;
