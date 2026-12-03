import { h as spread_props } from "./server2.js";
import { t as Swal2 } from "./utils.js";
import { t as Icon } from "./Icon.js";
import { n as beforeNavigate, r as goto } from "./navigation.js";
//#region node_modules/@lucide/svelte/dist/icons/save.svelte
function Save($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "save",
		"size": 24,
		"node": [
			["path", { "d": "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" }],
			["path", { "d": "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" }],
			["path", { "d": "M7 3v4a1 1 0 0 0 1 1h7" }]
		]
	} }]));
}
//#endregion
//#region src/lib/unsavedChanges.svelte.ts
function guardUnsavedChanges(isDirty) {
	let bypass = false;
	beforeNavigate((navigation) => {
		if (bypass || !isDirty()) return;
		if (navigation.type === "leave") {
			navigation.cancel();
			return;
		}
		const target = navigation.to?.url;
		if (!target) return;
		const willUnload = navigation.willUnload;
		navigation.cancel();
		Swal2.fire({
			title: "Unsaved changes",
			text: "You have unsaved changes. Are you sure you want to leave without saving?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: "Leave",
			cancelButtonText: "Stay"
		}).then((result) => {
			if (!result.isConfirmed) return;
			bypass = true;
			if (willUnload) location.href = target.href;
			else goto(target).finally(() => bypass = false);
		});
	});
	return { 
	/** Navigate without prompting (e.g. after deleting the record). */
skip() {
		bypass = true;
	} };
}
//#endregion
export { Save as n, guardUnsavedChanges as t };

//# sourceMappingURL=unsavedChanges.svelte.js.map