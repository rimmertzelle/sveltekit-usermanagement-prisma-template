import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { prisma } from '$lib/server/prisma';

const missingClient = () =>
	fail(500, { message: 'Prisma client is not configured. Set DATABASE_URL and run migrations.' });

export const load: PageServerLoad = async () => {
	if (!prisma) {
		return {
			todos: [],
			dbError: 'DATABASE_URL is not set. Add it to .env and run `npm run db:migrate`.'
		};
	}

	try {
		const todos = await prisma.todo.findMany({
			orderBy: { createdAt: 'desc' }
		});

		return { todos, dbError: null };
	} catch (error) {
		console.error('Failed to load todos from the database', error);

		return {
			todos: [],
			dbError: 'Database not reachable. Set DATABASE_URL and run `npm run db:migrate`.'
		};
	}
};

export const actions: Actions = {
	create: async ({ request }) => {
		if (!prisma) return missingClient();

		const formData = await request.formData();
		const title = (formData.get('title') as string | null)?.trim();

		if (!title) {
			return fail(400, { message: 'A title is required.' });
		}

		try {
			await prisma.todo.create({ data: { title } });
		} catch (error) {
			console.error('Failed to create todo', error);
			return fail(500, { message: 'Could not create todo. Check your database connection.' });
		}

		return { success: true };
	},
	toggle: async ({ request }) => {
		if (!prisma) return missingClient();

		const formData = await request.formData();
		const id = formData.get('id') as string | null;
		const completed = (formData.get('completed') as string | null) === 'true';

		if (!id) {
			return fail(400, { message: 'Missing todo id.' });
		}

		try {
			await prisma.todo.update({
				where: { id },
				data: { completed }
			});
		} catch (error) {
			console.error('Failed to update todo', error);
			return fail(500, { message: 'Could not update todo. Check your database connection.' });
		}

		return { success: true };
	},
	delete: async ({ request }) => {
		if (!prisma) return missingClient();

		const formData = await request.formData();
		const id = formData.get('id') as string | null;

		if (!id) {
			return fail(400, { message: 'Missing todo id.' });
		}

		try {
			await prisma.todo.delete({ where: { id } });
		} catch (error) {
			console.error('Failed to delete todo', error);
			return fail(500, { message: 'Could not delete todo. Check your database connection.' });
		}

		return { success: true };
	}
};
