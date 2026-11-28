import { h as spread_props } from "./server2.js";
import { t as Icon } from "./Icon.js";
//#region node_modules/@lucide/svelte/dist/icons/chevron-left.svelte
function Chevron_left($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "chevron-left",
		"size": 24,
		"node": [["path", { "d": "m15 18-6-6 6-6" }]]
	} }]));
}
//#endregion
export { Chevron_left as t };

//# sourceMappingURL=chevron-left.js.map