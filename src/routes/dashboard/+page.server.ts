import { prisma } from '$lib/server/prisma';
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		throw redirect(302, '/login');
	}

	const todoCount = prisma
		? await prisma.todo.count({ where: { completed: false } })
		: 0;

	return {
		user: locals.user,
		todoCount
	};
};
