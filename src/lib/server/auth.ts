import { dev } from '$app/environment';
import { PrismaAdapter } from '@lucia-auth/adapter-prisma';
import { Lucia } from 'lucia';
import { prisma } from '$lib/server/prisma';

if (!prisma) {
	throw new Error('Prisma client is not initialized. Check DATABASE_URL.');
}

const adapter = new PrismaAdapter(prisma.session, prisma.user);

export const auth = new Lucia(adapter, {
	sessionCookie: {
		attributes: {
			secure: !dev
		}
	},
	getUserAttributes: (attributes: { email: string }) => ({
		email: attributes.email
	})
});

export type Auth = typeof auth;
