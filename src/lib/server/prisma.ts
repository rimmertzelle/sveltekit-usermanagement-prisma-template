import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { DATABASE_URL } from '$env/static/private';
import { Pool } from 'pg';

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient | null };

const createPrismaClient = () => {
	const datasourceUrl = DATABASE_URL;

	if (!datasourceUrl) {
		console.warn('DATABASE_URL is not set. Prisma Client will remain unavailable.');
		return null;
	}

	const pool = new Pool({ connectionString: datasourceUrl });
	const adapter = new PrismaPg(pool);

	return new PrismaClient({ adapter });
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (prisma && process.env.NODE_ENV !== 'production') {
	globalForPrisma.prisma = prisma;
}
