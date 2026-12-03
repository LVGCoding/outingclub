<script lang="ts">
	import FormElement from '#lib/components/FormElement.svelte';
	import Button from '#lib/components/ui/button/button.svelte';
	import * as Card from '#lib/components/ui/card';
	import { page } from '$app/state';
	import { Swal2 } from '#lib/utils';
	import { deleteTrip, getTripLeader, updateFormElements } from '../../../../query/trips.remote';
	import DraggableList from '#lib/components/draggableList/DraggableList.svelte';
	import { GripHorizontal } from 'lucide-svelte';
	import { cn } from '#lib/utils';
	import * as Select from '#lib/components/ui/select/index.js';
	import Input from '#lib/components/ui/input/input.svelte';
	import ActionWrapper from '#lib/components/ActionWrapper.svelte';
	import { goto } from '$app/navigation';
	import * as ToggleGroup from '#lib/components/ui/toggle-group/';
	import { Form, Save } from '@lucide/svelte';
	import { guardUnsavedChanges } from '#lib/unsavedChanges.svelte';

	let tripPromise = $derived(getTripLeader({ id: page.params.id ?? '' }));
	let trip = $derived.by(() => {
		let temp = $state(tripPromise.current);

		return temp;
	});
	let formElements = $derived.by(() => {
		let proxified = $state(trip?.formElements ?? []);
		return proxified;
	});
	let rect: HTMLDivElement | null = $state(null);

	let savedSnapshot = $derived(JSON.stringify(tripPromise.current?.formElements ?? []));
	const unsaved = guardUnsavedChanges(() => !!trip && JSON.stringify(formElements) !== savedSnapshot);
</script>

<div class="flex flex-col items-center justify-center">
	{#if trip}
		<Card.Root class="w-[98%] p-4 lg:w-[80%]" bind:ref={rect}>
			<div class="flex items-center justify-center">
				<ToggleGroup.Root class="w-80" type="single" value="b">
					<ToggleGroup.Item
						onclick={() => goto('/manage/trips/' + trip.id)}
						class="flex-1"
						value="a">
						Trip
					</ToggleGroup.Item>
					<ToggleGroup.Item class="flex-1" value="b">Form</ToggleGroup.Item>
					<ToggleGroup.Item
						class="flex-1"
						onclick={() => goto('/manage/trips/' + trip.id + '/participants')}
						value="c">
						Participants
					</ToggleGroup.Item>
				</ToggleGroup.Root>
			</div>
			<Card.Header>
				<Card.Title>
					Title <Input bind:value={trip.title} />
				</Card.Title>
				<Card.Action>
					<ActionWrapper
						onclick={async () => {
							const confirm = await Swal2.fire({
								title: 'Delete Trip',
								text: 'Are you sure you want to delete this trip?',
								icon: 'warning',
								showCancelButton: true,
								confirmButtonText: 'Delete',
								cancelButtonText: 'Cancel'
							});
							if (!confirm.isConfirmed) return;
							let result = await deleteTrip({ id: trip.id ?? '' });
							if (result) {
								Swal2.fire('Success', 'Trip deleted successfully', 'success');
								unsaved.skip();
								goto('/manage/trips');
							}
						}}>
						{#snippet children({ props, spinnerIcon })}
							<Button {...props} variant="destructive">{@render spinnerIcon()}Delete Trip</Button>
						{/snippet}
					</ActionWrapper>
				</Card.Action>
			</Card.Header>
			<Card.Content>
				<h2 class="text-2xl">Sign Up Form</h2>
				<DraggableList
					items={formElements}
					width={(rect?.getBoundingClientRect().width || 100) * 0.96}>
					{#snippet card({ cardProps, handelProps, index })}
						<Card.Root {...cardProps} class={cn('relative flex pt-4', cardProps.class)}>
							<GripHorizontal
								{...handelProps}
								class={cn(
									'absolute top-0 left-[50%] mr-1 translate-x-[-50%]',
									handelProps.class
								)} />
							<Card.Header>
								<FormElement response={null} editMode bind:element={formElements[index]} />
								<Card.Action>
									<Select.Root
										value={formElements[index].type}
										onValueChange={(type) => {
											if (type === 'radio' || type === 'checkbox') {
												formElements[index] = {
													id: formElements[index].id,
													order: formElements[index].order,
													label: formElements[index].label,
													required: formElements[index].required,
													type: type as
														'text' | 'number' | 'date' | 'textarea' | 'radio' | 'checkbox',
													//@ts-expect-error dumb
													options: formElements[index]?.options ?? []
												};
											} else {
												formElements[index] = {
													type: type as 'text' | 'number' | 'date' | 'textarea',
													id: formElements[index].id,
													order: formElements[index].order,
													label: formElements[index].label,
													required: formElements[index].required
												};
											}
										}}
										type="single">
										<Select.Trigger class="w-45">
											<Select.Value placeholder="Select type" />
										</Select.Trigger>
										<Select.Content>
											<Select.Item value="text">Text</Select.Item>
											<Select.Item value="number">Number</Select.Item>
											<Select.Item value="date">Date</Select.Item>
											<Select.Item value="textarea">Paragraph</Select.Item>
											<Select.Item value="radio">Radio Buttons</Select.Item>
											<Select.Item value="checkbox">Checkboxes</Select.Item>
										</Select.Content>
									</Select.Root>
									<Button
										class="mt-2 w-full"
										variant="destructive"
										onclick={() => formElements.splice(index, 1)}>
										Delete
									</Button>
								</Card.Action>
							</Card.Header>
							<Card.Content></Card.Content>
						</Card.Root>
					{/snippet}
				</DraggableList>
				{#if formElements.length === 0}
					<Card.Root class="w-full border border-dashed! ring-0">
						<Card.Content>
							<p>No form elements have been created.</p>
						</Card.Content>
					</Card.Root>
				{/if}
				<Card.Root class={cn('relative flex')}>
					<Card.Header><Card.Title>Add a new form element</Card.Title></Card.Header>
					<Card.Content>
						<Button
							variant="secondary"
							onclick={() =>
								formElements.push({
									id: Math.random(),
									order: formElements.length,
									type: 'text',
									label: '',
									required: false
								})}>
							<Form /> New Element
						</Button>
					</Card.Content>
				</Card.Root>
				<ActionWrapper
					onclick={async () => {
						const uniqueValues = new Set(formElements.map((obj) => obj.label));
						if (uniqueValues.size < formElements.length) {
							Swal2.fire(
								'Warning',
								"You can't have multiple form elements with the same label.",
								'warning'
							);
							return;
						}
						let result = await updateFormElements({ id: trip.id ?? '', formElements });
						if (result) {
							Swal2.fire('Success', 'Form elements updated successfully', 'success');
							tripPromise.refresh();
						} else {
							Swal2.fire('Error', 'Failed to update form elements', 'error');
						}
					}}>
					{#snippet children({ props, spinnerIcon })}
						<Button {...props}>{@render spinnerIcon()}<Save /> Save Form</Button>
					{/snippet}
				</ActionWrapper>
			</Card.Content>
		</Card.Root>
	{/if}
</div>
