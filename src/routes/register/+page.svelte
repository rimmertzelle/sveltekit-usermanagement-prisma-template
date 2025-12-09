<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	export let form: ActionData;
</script>

<svelte:head>
	<title>Create account</title>
</svelte:head>

<main class="grid min-h-screen place-items-center px-4 py-12">
	<section class="w-full max-w-md rounded-2xl border border-white/5 bg-white/5 p-8 shadow-card backdrop-blur">
		<div class="mb-6 space-y-1">
			<h1 class="text-2xl font-semibold text-white">Create an account</h1>
			<p class="text-sm text-slate-300">Register to access the dashboard.</p>
		</div>

		{#if form?.message}
			<p class="mb-4 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm text-rose-100">
				{form.message}
			</p>
		{/if}

		<form method="POST" use:enhance class="space-y-4">
			<label class="block text-sm font-medium text-slate-200" for="email">Email</label>
			<input
				id="email"
				name="email"
				type="email"
				placeholder="you@example.com"
				required
				class="w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30"
			/>

			<label class="block text-sm font-medium text-slate-200" for="password">Password</label>
			<input
				id="password"
				name="password"
				type="password"
				minlength="8"
				required
				class="w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30"
			/>

			<button
				type="submit"
				class="mt-2 w-full rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-sky-500/20 transition hover:brightness-110"
			>
				Create account
			</button>
		</form>

		<p class="mt-6 text-center text-sm text-slate-400">
			Already have an account?
			<a class="font-semibold text-sky-300 transition hover:text-sky-200" href="/login">Log in</a>
		</p>
	</section>
</main>
