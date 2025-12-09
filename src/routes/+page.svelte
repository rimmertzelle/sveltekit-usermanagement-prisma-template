<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageData } from './$types';

	export let data: PageData;
	const dbUnavailable = Boolean(data.dbError);
</script>

<svelte:head>
	<title>SvelteKit + Prisma + Postgres</title>
</svelte:head>

<main class="min-h-screen">
	<div class="mx-auto flex max-w-5xl flex-col gap-8 px-4 pb-14 pt-10">
		<nav class="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 px-4 py-3 backdrop-blur">
			<div class="flex items-center gap-3">
				<span class="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 shadow-[0_0_16px_rgba(99,102,241,0.8)]"></span>
				<p class="text-sm font-semibold tracking-tight text-slate-100">SvelteKit + Prisma</p>
			</div>

			{#if data.user}
				<div class="flex items-center gap-3 text-sm text-slate-200">
					<p class="hidden sm:block">{data.user.email}</p>
					<form method="POST" action="/logout">
						<button
							type="submit"
							class="rounded-lg border border-white/15 px-3 py-2 text-slate-100 transition hover:border-white/30"
						>
							Log out
						</button>
					</form>
					<a
						class="rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 px-3 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-sky-500/20 transition hover:brightness-110"
						href="/dashboard"
					>
						Dashboard
					</a>
				</div>
			{:else}
				<div class="flex items-center gap-3 text-sm">
					<a
						class="rounded-lg border border-white/15 px-3 py-2 text-slate-100 transition hover:border-white/30"
						href="/login"
					>
						Log in
					</a>
					<a
						class="rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 px-3 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-sky-500/20 transition hover:brightness-110"
						href="/register"
					>
						Register
					</a>
				</div>
			{/if}
		</nav>

		<div class="space-y-2">
			<h1 class="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
				SvelteKit + Prisma + Postgres
			</h1>
			<p class="text-base text-slate-300">
				This page uses Prisma Client on the server to read and write todos in a PostgreSQL database.
			</p>
		</div>

		{#if data.dbError}
			<p class="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-rose-100">
				{data.dbError}
			</p>
		{/if}

		<section class="rounded-2xl border border-white/5 bg-white/5 p-6 shadow-card backdrop-blur">
			<div class="mb-4 flex items-center justify-between gap-3">
				<div>
					<p class="text-sm uppercase tracking-[0.12em] text-slate-400">Create</p>
					<h2 class="text-lg font-semibold text-white">Add a todo</h2>
				</div>
				{#if dbUnavailable}
					<span class="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-200">DB unavailable</span>
				{/if}
			</div>
			<form method="POST" action="?/create" use:enhance class="space-y-3">
				<label for="title" class="text-sm font-medium text-slate-200">Title</label>
				<div class="flex flex-col gap-3 sm:flex-row">
					<input
						id="title"
						name="title"
						type="text"
						placeholder="Write a migration"
						required
						disabled={dbUnavailable}
						class="flex-1 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30 disabled:opacity-60"
					/>
					<button
						type="submit"
						class="inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-sky-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
						disabled={dbUnavailable}
					>
						Save
					</button>
				</div>
			</form>
		</section>

		<section class="rounded-2xl border border-white/5 bg-white/5 p-6 shadow-card backdrop-blur">
			<div class="mb-4 flex items-center justify-between gap-3">
				<div>
					<p class="text-sm uppercase tracking-[0.12em] text-slate-400">List</p>
					<h2 class="text-lg font-semibold text-white">Todos</h2>
				</div>
				<p class="text-sm text-slate-400">{data.todos.length} item{data.todos.length === 1 ? '' : 's'}</p>
			</div>

			{#if data.todos.length === 0}
				<p class="text-sm text-slate-400">No todos yet. Add one above.</p>
			{:else}
				<ul class="divide-y divide-white/5">
					{#each data.todos as todo}
						<li class="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
							<div class="flex flex-1 items-center gap-3">
								<form method="POST" action="?/toggle" use:enhance>
									<input type="hidden" name="id" value={todo.id} />
									<input type="hidden" name="completed" value={!todo.completed} />
									<button
										type="submit"
										class="rounded-full border border-sky-400/40 bg-sky-400/15 px-3 py-1 text-xs font-semibold text-sky-100 transition hover:border-sky-300 disabled:opacity-60"
										disabled={dbUnavailable}
									>
										{todo.completed ? 'Mark active' : 'Complete'}
									</button>
								</form>
								<p class={`text-sm ${todo.completed ? 'text-slate-500 line-through' : 'text-slate-100'}`}>
									{todo.title}
								</p>
							</div>
							<form method="POST" action="?/delete" use:enhance class="sm:flex-none">
								<input type="hidden" name="id" value={todo.id} />
								<button
									type="submit"
									class="rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/30 disabled:opacity-60"
									aria-label={`Delete ${todo.title}`}
									disabled={dbUnavailable}
								>
									Delete
								</button>
							</form>
						</li>
					{/each}
				</ul>
			{/if}
		</section>
	</div>
</main>
