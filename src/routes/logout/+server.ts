import { auth } from '$lib/server/auth';
import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ locals, cookies }) => {
	const session = locals.session;

	if (session) {
		await auth.invalidateSession(session.id);
	}

	const blank = auth.createBlankSessionCookie();
	cookies.set(blank.name, blank.value, { path: '/', ...blank.attributes });

	throw redirect(302, '/login');
};
