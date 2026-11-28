<script lang="ts">
	import * as Card from '#lib/components/ui/card/';
	import { Button } from '#lib/components/ui/button/';
	import { ChevronLeft, ChevronRight, Download, ExternalLink, List } from '@lucide/svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let label = $derived(
		data.issue.note ? `${data.issue.title} (${data.issue.note})` : data.issue.title
	);
</script>

<svelte:head>
	<title>The Cairn: {label}</title>
</svelte:head>

<div class="flex flex-col items-center py-4">
	<Card.Root class="w-[98%] gap-3 p-4 lg:w-[80%]">
		<Card.Header class="flex flex-wrap items-center justify-between gap-2">
			<Card.Title>The Cairn: {label}</Card.Title>
			<div class="flex flex-wrap gap-2">
				<Button variant="outline" href="/cairn"><List /> All issues</Button>
				<Button variant="outline" href={data.viewUrl} target="_blank" rel="noopener">
					<ExternalLink /> Open in Drive
				</Button>
				<Button variant="outline" href={data.downloadUrl} rel="noopener">
					<Download /> Download
				</Button>
			</div>
		</Card.Header>

		<Card.Content class="flex flex-col gap-3">
			{#key data.issue.id}
				<iframe
					src={data.previewUrl}
					title="The Cairn, {label}"
					class="h-[80vh] w-full rounded-md border bg-white"
					allow="autoplay"
					loading="lazy">
				</iframe>
			{/key}

			<nav class="flex flex-wrap justify-between gap-2" aria-label="Other issues">
				{#if data.prev}
					<Button variant="outline" href="/cairn/{encodeURIComponent(data.prev.slug)}">
						<ChevronLeft />
						{data.prev.title}{data.prev.note ? ` (${data.prev.note})` : ''}
					</Button>
				{:else}
					<span></span>
				{/if}
				{#if data.next}
					<Button variant="outline" href="/cairn/{encodeURIComponent(data.next.slug)}">
						{data.next.title}{data.next.note ? ` (${data.next.note})` : ''}
						<ChevronRight />
					</Button>
				{/if}
			</nav>
		</Card.Content>
	</Card.Root>
</div>
