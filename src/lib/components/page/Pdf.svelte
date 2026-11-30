<script lang="ts">
	import { attachDraggable } from '@thisux/sveltednd';
	import { Button } from '../ui/button';
	import * as Card from '../ui/card';
	import { PDF_CARD_COLOR } from './cardColors';
	import { type PageContent } from './Page.svelte';
	import FilePicker from '../fileManager/FilePicker.svelte';
	import { GripVertical } from 'lucide-svelte';
	type Pdf = PageContent & { type: 'pdf' };
	let {
		pdf = $bindable(),
		editMode,
		rowIndex,
		props
	}: { pdf: Pdf; editMode: boolean; rowIndex: number; props: Record<string, unknown> } = $props();
	let expanded = $state(false);
</script>

<Card.Root
	{...props}
	{@attach attachDraggable(() => ({
		container: 'item row:' + rowIndex.toString(),
		handle: '.drag-handle-item',
		containerGroup: 'item',
		disabled: !editMode,
		dragData: {
			id: pdf.id,
			type: 'pdf'
		}
	}))}
	class="relative flex-1 p-0">
	{#if editMode}
		<GripVertical class="drag-handle-item absolute top-1 left-1" />
	{/if}
	<div
		style="border-color: {PDF_CARD_COLOR};"
		class="expand flex h-full w-full flex-col border-l-5 p-6">
		<Card.Header class="text-2xl">
			<Card.Title>
				{#if editMode}
					<input
						title="title"
						class="rounded bg-card p-1"
						placeholder="title"
						bind:value={pdf.title} />
				{:else}
					{pdf.title}
				{/if}
			</Card.Title>
			<Card.Action>
				<Button variant="secondary" onclick={() => (expanded = !expanded)}>Expand/Collapse</Button>
			</Card.Action>
		</Card.Header>
		<Card.Content class="expand">
			{#if editMode}
				<div class="flex items-center gap-2">
					PDF: <FilePicker bind:value={pdf.url} types={['pdfs']} placeholder="PDF URL" />
				</div>
			{/if}
			<a class="text-xl text-blue-500" href={pdf.url} target="_blank">Download PDF</a>
			<iframe
				style="max-height: {expanded ? '1000px' : 0};"
				class="expand h-250"
				title={pdf.title}
				src={pdf.url}>
			</iframe>
		</Card.Content>
	</div>
</Card.Root>

<style>
	.expand {
		overflow: hidden;
		transition: max-height 0.5s ease-out;
	}
</style>
