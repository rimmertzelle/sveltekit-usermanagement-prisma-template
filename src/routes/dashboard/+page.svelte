<script lang="ts">
	import type { PageData } from './$types';

	export let data: PageData;
</script>

<svelte:head>
	<title>Dashboard</title>
</svelte:head>

<main class="min-h-screen">
	<div class="mx-auto flex max-w-4xl flex-col gap-8 px-4 pb-14 pt-10">
		<section class="rounded-2xl border border-white/5 bg-white/5 p-6 shadow-card backdrop-blur">
			<div class="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div>
					<p class="text-xs uppercase tracking-[0.14em] text-slate-400">Signed in as</p>
					<h1 class="text-2xl font-semibold text-white">{data.user.email}</h1>
				</div>
				<form method="POST" action="/logout">
					<button
						type="submit"
						class="rounded-lg border border-white/15 px-3 py-2 text-sm font-semibold text-slate-100 transition hover:border-white/30"
					>
						Log out
					</button>
				</form>
			</div>
			<p class="text-lg text-slate-200">
				You have {data.todoCount} open todo{data.todoCount === 1 ? '' : 's'}.
			</p>
			<p class="text-sm text-slate-400">Visit the home page to manage todos.</p>
			<div class="mt-6">
				<a
					class="inline-flex items-center rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-sky-500/20 transition hover:brightness-110"
					href="/"
				>
					Go to todos
				</a>
			</div>
		</section>
	</div>
</main>
