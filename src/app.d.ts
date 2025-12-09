// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		type AuthUser = import('lucia').User & { email: string };

		interface Locals {
			user: AuthUser | null;
			session: import('lucia').Session | null;
		}
		interface PageData {
			user: AuthUser | null;
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};

declare module 'lucia' {
	type Auth = import('$lib/server/auth').Auth;

	interface Register {
		Lucia: Auth;
		DatabaseUserAttributes: {
			email: string;
		};
	}
}
