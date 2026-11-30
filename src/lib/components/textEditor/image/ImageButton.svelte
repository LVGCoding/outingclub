<script lang="ts">
	import { $getSelection as getSelection, $insertNodes as insertNodes } from 'lexical';
	import { createImageNode } from './ImageNode';
	import { getEditor } from 'svelte-lexical';
	import { ImageIcon } from 'lucide-svelte';
	import * as Dialog from '#lib/components/ui/dialog';
	import { Button, buttonVariants } from '#lib/components/ui/button';
	import FilePicker from '#lib/components/fileManager/FilePicker.svelte';

	const editor = getEditor();

	let open = $state(false);
	let url = $state('');

	function insertImage() {
		const src = url.trim();
		if (!src) return;
		editor.update(() => {
			const selection = getSelection();
			if (selection) {
				const node = createImageNode(src, 'Unset', 'inline', { width: -1, height: -1 });
				insertNodes([node]);
			}
		});
		open = false;
		url = '';
	}
</script>

<button type="button" aria-label="Image" onclick={() => (open = true)} class="toolbar-item mx-1">
	<ImageIcon size={15} />
</button>

<Dialog.Root bind:open>
	<Dialog.Content class="sm:max-w-md">
		<form
			onsubmit={(e) => {
				e.preventDefault();
				insertImage();
			}}>
			<Dialog.Header>
				<Dialog.Title>Insert image</Dialog.Title>
				<Dialog.Description>
					Pick an image from Google Drive or the uploaded files, or paste an image URL.
				</Dialog.Description>
			</Dialog.Header>
			<div class="my-4">
				<FilePicker bind:value={url} types={['images', 'backgrounds']} />
			</div>
			{#if url.trim()}
				<img src={url.trim()} alt="Preview" class="mb-4 max-h-48 w-full rounded object-contain" />
			{/if}
			<Dialog.Footer>
				<Dialog.Close type="button" class={buttonVariants({ variant: 'outline' })}>
					Cancel
				</Dialog.Close>
				<Button type="submit" disabled={!url.trim()}>Insert</Button>
			</Dialog.Footer>
		</form>
	</Dialog.Content>
</Dialog.Root>
