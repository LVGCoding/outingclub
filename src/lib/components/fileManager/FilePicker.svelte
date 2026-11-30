<!--
	Text box for a file URL with a "Browse" list of the site's files: Google Drive
	files and uploaded files. Typing any URL by hand still works.
-->
<script lang="ts">
	import type { FileType } from '#lib/server/db/schema';
	import { FILE_TYPE_LABELS, type SiteFile } from '#lib/files';
	import { getFileContext } from '../../../routes/fileState';
	import * as Popover from '../ui/popover';
	import * as Command from '../ui/command';
	import { Button } from '../ui/button';
	import { Input } from '../ui/input';
	import { FileText, FolderOpen } from '@lucide/svelte';

	let {
		value = $bindable(''),
		types = ['images'],
		placeholder = 'Paste a URL or browse',
		id
	}: {
		value?: string;
		types?: FileType[];
		placeholder?: string;
		id?: string;
	} = $props();

	const files = getFileContext();
	let open = $state(false);

	const groups = $derived.by(() => {
		const result: { heading: string; files: SiteFile[] }[] = [];
		for (const source of ['drive', 'upload'] as const) {
			for (const type of types) {
				const list = files[type].filter((f) => f.source === source);
				if (!list.length) continue;
				const where = source === 'drive' ? 'Google Drive' : 'Uploaded';
				result.push({
					heading: types.length > 1 ? `${where}: ${FILE_TYPE_LABELS[type]}` : where,
					files: list
				});
			}
		}
		return result;
	});

	function preview(file: SiteFile): string | null {
		if (file.thumbnail) return file.thumbnail;
		if (file.type !== 'pdfs' && file.source === 'upload') return file.url;
		return null;
	}
</script>

<div class="flex w-full min-w-0 gap-1">
	<Input {id} bind:value {placeholder} class="min-w-0" />
	<Popover.Root bind:open>
		<Popover.Trigger>
			{#snippet child({ props })}
				<Button {...props} type="button" variant="outline" title="Browse files">
					<FolderOpen /> Browse
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content class="w-80 p-0" align="end">
			<Command.Root>
				<Command.Input placeholder="Search files..." />
				<Command.List class="max-h-80">
					<Command.Empty>No files found.</Command.Empty>
					{#each groups as group (group.heading)}
						<Command.Group heading={group.heading}>
							{#each group.files as file (file.id)}
								{@const src = preview(file)}
								<Command.Item
									value="{file.name} {file.id}"
									onSelect={() => {
										value = file.url;
										open = false;
									}}>
									{#if src}
										<img
											{src}
											alt=""
											loading="lazy"
											referrerpolicy="no-referrer"
											class="size-8 shrink-0 rounded object-cover" />
									{:else}
										<FileText class="size-8 shrink-0 p-1.5 opacity-60" />
									{/if}
									<span class="truncate">{file.name}</span>
								</Command.Item>
							{/each}
						</Command.Group>
					{/each}
				</Command.List>
			</Command.Root>
		</Popover.Content>
	</Popover.Root>
</div>
