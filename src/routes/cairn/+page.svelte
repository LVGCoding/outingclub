<script lang="ts">
	import * as Card from '#lib/components/ui/card/';
	import { FileText } from '@lucide/svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>The Cairn Archive</title>
</svelte:head>

<div class="flex flex-col items-center gap-4 py-4">
	<Card.Root class="w-[98%] p-4 lg:w-[80%]">
		<Card.Header>
			<Card.Title>The Cairn Archive</Card.Title>
			{#if data.configured && data.count}
				<Card.Action>
					<span class="rounded-full border px-3 py-1 text-sm">{data.count} issues</span>
				</Card.Action>
			{/if}
		</Card.Header>
		<Card.Content class="flex flex-col gap-3">
			<p>
				The Cairn is the Outing Club's own newsletter. Articles are written by members and alumni,
				then compiled by the Cairn Editor. This has been a tradition since the 1940s.
			</p>

			{#if data.configured && data.decades.length > 1}
				<nav aria-label="Jump to decade" class="flex flex-wrap gap-2">
					{#each data.decades as d (d.decade)}
						<a
							href="#decade-{d.decade}"
							class="rounded-md border px-3 py-1 text-sm hover:bg-[#199619bf] hover:text-white">
							{d.decade}
						</a>
					{/each}
				</nav>
			{/if}
		</Card.Content>
	</Card.Root>

	{#if !data.configured}
		<Card.Root class="w-[98%] border border-dashed! p-4 ring-0 lg:w-[80%]">
			<Card.Content>
				<p>The Cairn archive hasn't been connected yet. Check back soon!</p>
			</Card.Content>
		</Card.Root>
	{:else}
		{#if data.error}
			<Card.Root class="w-[98%] border-destructive p-4 lg:w-[80%]">
				<Card.Content><p>{data.error} Please try again in a few minutes.</p></Card.Content>
			</Card.Root>
		{/if}

		{#if !data.error && data.count === 0}
			<Card.Root class="w-[98%] border border-dashed! p-4 ring-0 lg:w-[80%]">
				<Card.Content><p>No issues have been added to the archive yet.</p></Card.Content>
			</Card.Root>
		{/if}

		{#each data.decades as d (d.decade)}
			<Card.Root id="decade-{d.decade}" class="w-[98%] scroll-mt-24 p-4 lg:w-[80%]">
				<Card.Header>
					<Card.Title>{d.decade}</Card.Title>
				</Card.Header>
				<Card.Content class="flex flex-col gap-4">
					{#each d.years as y (y.year)}
						<section>
							<h3 class="mb-2 border-b pb-1">{y.year}</h3>
							<ul class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
								{#each y.issues as issue (issue.id)}
									<li>
										<a
											href="/cairn/{encodeURIComponent(issue.slug)}"
											class="flex items-center gap-2 rounded-md border px-3 py-2 hover:bg-[#199619bf] hover:text-white">
											<FileText size={16} class="shrink-0" />
											<span>
												{issue.title}
												{#if issue.note}
													<span class="text-sm opacity-75">({issue.note})</span>
												{/if}
											</span>
										</a>
									</li>
								{/each}
							</ul>
						</section>
					{/each}
				</Card.Content>
			</Card.Root>
		{/each}
	{/if}
</div>
