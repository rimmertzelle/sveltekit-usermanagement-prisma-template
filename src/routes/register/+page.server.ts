import { auth } from '$lib/server/auth';
import { prisma } from '$lib/server/prisma';
import { hashPassword } from '$lib/server/password';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (locals.user) {
		throw redirect(302, '/dashboard');
	}

	return {};
};

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		if (!prisma) {
			return fail(500, { message: 'Database not configured. Set DATABASE_URL.' });
		}

		const formData = await request.formData();
		const email = (formData.get('email') as string | null)?.toLowerCase().trim();
		const password = (formData.get('password') as string | null) ?? '';

		if (!email || !password) {
			return fail(400, { message: 'Email and password are required.' });
		}

		if (password.length < 8) {
			return fail(400, { message: 'Password must be at least 8 characters.' });
		}

		const existing = await prisma.user.findUnique({ where: { email } });
		if (existing) {
			return fail(400, { message: 'That email is already registered.' });
		}

		const passwordHash = await hashPassword(password);

		const user = await prisma.user.create({
			data: { email, passwordHash }
		});

		const session = await auth.createSession(user.id, {});

		const sessionCookie = auth.createSessionCookie(session.id);
		cookies.set(sessionCookie.name, sessionCookie.value, {
			path: '/',
			...sessionCookie.attributes
		});

		throw redirect(302, '/dashboard');
	}
};
