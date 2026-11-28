import { h as spread_props } from "./server2.js";
import { t as Icon } from "./Icon.js";
//#region node_modules/@lucide/svelte/dist/icons/chevron-down.svelte
function Chevron_down($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "chevron-down",
		"size": 24,
		"node": [["path", { "d": "m6 9 6 6 6-6" }]]
	} }]));
}
//#endregion
export { Chevron_down as t };

//# sourceMappingURL=chevron-down.js.map