<script lang="ts">
	import './layout.css';
	import { toggleMode, ModeWatcher } from 'mode-watcher';
	import type { LayoutProps } from './$types';
	import { Button } from '#lib/components/ui/button';
	import { enhance } from '$app/forms';
	import { cn, mulberry32 } from '#lib/utils';
	import { page } from '$app/state';
	import {
		ChevronDown,
		ChevronRight,
		CircleUserRound,
		ClipboardPen,
		Compass,
		FaceGrinning,
		FaceNeutral,
		House,
		MessagesSquare,
		MoonIcon,
		Park,
		SunIcon,
		UserGroup,
		type LucideIcon
	} from '@lucide/svelte';
	import { onMount } from 'svelte';
	import { goofyMode } from '#lib/goofy/goofyMode.svelte';
	import { setFileContext, type FileState } from './fileState';
	import { getFiles } from './query/files.remote';

	let { children, data }: LayoutProps = $props();
	let fileState: FileState = $state({
		backgrounds: [],
		goofyImages: [],
		images: [],
		pdfs: [],
		refetch: async () => {
			await getFiles().refresh();
			const files = await getFiles();
			fileState.backgrounds = files.filter((f) => f.type === 'backgrounds');
			fileState.goofyImages = files.filter((f) => f.type === 'goofyImages');
			fileState.images = files.filter((f) => f.type === 'images');
			fileState.pdfs = files.filter((f) => f.type === 'pdfs');
		}
	});
	setFileContext(fileState);

	// The phone menu and its dropdowns are CSS checkbox toggles; untick them all when a link is tapped.
	function closeMenuOnLinkClick(event: MouseEvent) {
		if (!(event.target as Element).closest('a[href]')) return;
		for (const box of document.querySelectorAll<HTMLInputElement>(
			'#menu-toggle, input.dropdown-menu-toggle'
		)) {
			box.checked = false;
		}
	}
	await fileState.refetch();
	// svelte-ignore state_referenced_locally
	let seededRand = mulberry32(data.seed);
	let backdrop = $derived(
		!goofyMode.enabled || fileState.goofyImages.length === 0
			? fileState.backgrounds[Math.floor(seededRand() * fileState.backgrounds.length)]
			: fileState.goofyImages[Math.floor(seededRand() * fileState.goofyImages.length)]
	);
	let manageItems = $derived.by(() => {
		let items = [];
		if (data.canCreateTrips) items.push({ label: 'Manage Trips', href: '/manage/trips' });
		if (data.canViewUsers) items.push({ label: 'Manage Users', href: '/manage/users' });
		if (data.canCreatePages) items.push({ label: 'Manage Pages', href: '/manage/pages' });
		if (data.canUploadFiles) items.push({ label: 'Manage Files', href: '/manage/files' });
		return items;
	});
	let width = $state(1000);
	onMount(() => {
		goofyMode.initialize(fileState.goofyImages.map((f) => f.url));
	});
</script>

<svelte:body bind:clientWidth={width} />

{#snippet link({
	label,
	href,
	icon,
	noHover
}: {
	label: string;
	icon?: LucideIcon;
	href: string | undefined;
	noHover?: boolean;
})}
	{@const Icon = icon}
	<li class="grow">
		<a
			class={cn(
				'flex items-center gap-1 border-b-2 border-transparent px-2 py-3 marker:hidden  lg:p-4 ',
				{
					'border-accent': page.url.pathname === href,
					'hover:bg-[#199619bf]': !noHover
				}
			)}
			{href}>
			{#if icon}
				<Icon size={15} class="inline" />
			{/if}
			{label}
		</a>
	</li>
{/snippet}
{#snippet dropdown({
	label,
	href,
	items,
	icon
}: {
	label: string;
	href: string | undefined;
	icon?: LucideIcon;
	items: { label: string; href: string }[];
})}
	{@const Icon = icon}
	{@const id = `dropdown-${Math.random().toString(36).slice(2)}`}

	<div class="group/dd relative hidden lg:block">
		<a
			type="button"
			{href}
			class={cn(
				'flex items-center gap-1 border-b-2 border-transparent px-0 py-3 marker:hidden hover:bg-[#199619bf] lg:p-4',
				{
					'border-accent': page.url.pathname === href
				}
			)}
			aria-haspopup="true">
			{#if icon}
				<Icon size={15} class="inline" />
			{/if}
			{label}
			<ChevronDown size={15} />
		</a>
		<div
			class="invisible absolute top-full left-0 z-20 pt-3 opacity-0 transition-opacity duration-200 group-focus-within/dd:visible group-focus-within/dd:opacity-100 group-hover/dd:visible group-hover/dd:opacity-100">
			<ul
				class="min-w-50 rounded-xl border border-white/10 bg-black/80 p-2 text-white backdrop-blur">
				{#each items as item, i (i)}
					<li>
						<a
							href={item.href}
							class="flex items-center rounded-md px-3 py-2 text-sm font-normal text-white/90 hover:bg-[#199619bf] hover:text-white">
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
	<div class="contents lg:hidden">
		<label for={id} class="dropdown-menu-toggle flex items-center hover:bg-[#199619bf]">
			{@render link({ href, label, icon, noHover: true })}
			<ChevronRight />
		</label>
		<input {id} type="checkbox" class="dropdown-menu-toggle hidden" />
		<div class="dropdown-menu hidden pl-2 text-sm">
			{#each items as item, i (i)}
				{@render link({ href: item.href, label: item.label })}
			{/each}
		</div>
	</div>
{/snippet}
<ModeWatcher defaultMode="dark" />
<svelte:head>
	<link rel="icon" href="/ROC_favicon.png" />
	<title>Rpi Outing Trips</title>
</svelte:head>
<header class="dark flex flex-wrap items-center border-b bg-background px-6 py-2 lg:px-16 lg:py-0">
	<div class="flex flex-1 items-center justify-between">
		<a href="/">
			<img style="min-width:48px;" class="h-12" alt="logo" src="/logo.png" />
		</a>
	</div>

	<label for="menu-toggle" class="pointer-cursor block lg:hidden">
		<svg
			class="fill-current text-foreground"
			xmlns="http://www.w3.org/2000/svg"
			width="20"
			height="20"
			viewBox="0 0 20 20">
			<title>menu</title>
			<path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z"></path>
		</svg>
	</label>
	<input class="hidden" type="checkbox" id="menu-toggle" />

	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<div
		class="hidden w-full lg:flex lg:w-auto lg:items-center"
		id="menu"
		onclick={closeMenuOnLinkClick}>
		<nav>
			<ul
				class="items-center justify-between pt-4 text-sm leading-[25px] font-normal text-foreground lg:flex lg:pt-0">
				{@render link({ href: '/', label: 'Home', icon: House })}
				{#if data.paths['activity']}
					{@render dropdown({
						label: 'Activities',
						href: undefined,
						icon: Compass,
						items: data.paths['activity'].map((path) => ({
							label: path.title,
							href: path.link ? path.path : `/activities/${path.path}`
						}))
					})}
				{/if}
				{#if data.paths['club']}
					{@render dropdown({
						label: 'Club',
						href: undefined,
						icon: UserGroup,
						items: data.paths['club'].map((path) => ({
							label: path.title,
							href: path.link ? path.path : `/club/${path.path}`
						}))
					})}
				{/if}
				{#if data.paths['social']}
					{@render dropdown({
						label: 'Social Media',
						href: undefined,
						icon: MessagesSquare,
						items: data.paths['social'].map((path) => ({
							label: path.title,
							href: path.path
						}))
					})}
				{/if}
				{@render link({ href: '/trip', label: 'Trips', icon: Park })}
				{#if manageItems.length > 0}
					{@render dropdown({
						label: 'Manage',
						icon: ClipboardPen,
						href: undefined,
						items: manageItems
					})}
				{/if}
				{#if data.user}
					<form
						class="flex flex-1 items-center justify-between pr-2"
						method="post"
						action="/login/?/signOut"
						use:enhance>
						<Button style="margin-top: 10px; margin-bottom: 8px;" variant="outline" type="submit">
							Sign out
						</Button>
					</form>
				{:else}
					{@render link({ href: '/login', label: 'Login/Register' })}
				{/if}
				<Button class="bg-card" onclick={toggleMode} variant="outline" size="icon">
					<SunIcon
						class="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all! dark:scale-0 dark:-rotate-90" />
					<MoonIcon
						class="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all! dark:scale-100 dark:rotate-0" />
					<span class="sr-only">Toggle theme</span>
				</Button>
				<Button href="/profile" class="ml-2" variant="outline" size="icon">
					<CircleUserRound />
				</Button>
				<!-- <Button
					class="ml-2"
					title="Turn on Goofy mode"
					variant="outline"
					size="icon"
					onclick={() => goofyMode.toggle()}>
					{#if goofyMode.enabled}
						<FaceNeutral />
					{:else}
						<FaceGrinning />
					{/if}
				</Button> -->
			</ul>
		</nav>
	</div>
</header>
<div
	class="height-full w-full grow overflow-y-auto p-5 lg:p-10"
	style="background-image: url({backdrop?.url});  background-size: cover;
	background-position: center;
">
	{@render children()}
</div>

<style>
	#menu-toggle:checked + #menu {
		display: block;
	}
	.dropdown-menu-toggle:checked + .dropdown-menu {
		display: block;
	}
	label:has(+ .dropdown-menu-toggle:checked) {
		:global(svg) {
			transform: rotate(90deg);
		}
	}
</style>
