import { beforeNavigate, goto } from '$app/navigation';
import { Swal2 } from '#lib/utils';

/**
 * Warns the user before they navigate away while `isDirty()` returns true.
 * In-app navigation shows a Swal confirm; closing/reloading the tab shows the browser's native prompt.
 * Must be called during component initialisation.
 */
export function guardUnsavedChanges(isDirty: () => boolean) {
	let bypass = false;

	beforeNavigate((navigation) => {
		if (bypass || !isDirty()) return;

		// Closing the tab, reloading, or typing a new URL: only the native dialog is allowed here.
		if (navigation.type === 'leave') {
			navigation.cancel();
			return;
		}

		const target = navigation.to?.url;
		if (!target) return;
		const willUnload = navigation.willUnload;

		navigation.cancel();
		Swal2.fire({
			title: 'Unsaved changes',
			text: 'You have unsaved changes. Are you sure you want to leave without saving?',
			icon: 'warning',
			showCancelButton: true,
			confirmButtonText: 'Leave',
			cancelButtonText: 'Stay'
		}).then((result) => {
			if (!result.isConfirmed) return;
			bypass = true;
			if (willUnload) {
				location.href = target.href;
			} else {
				goto(target).finally(() => (bypass = false));
			}
		});
	});

	return {
		/** Navigate without prompting (e.g. after deleting the record). */
		skip() {
			bypass = true;
		}
	};
}
