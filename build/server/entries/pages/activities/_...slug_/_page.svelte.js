import { o as derived } from "../../../../chunks/server2.js";
import { t as Page } from "../../../../chunks/Page.js";
//#region src/routes/activities/[...slug]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data } = $$props;
		let title = derived(() => data.page.title ?? "");
		let type = derived(() => data.page.pageCategory ?? "");
		let content = derived(() => {
			return data.page.content ?? "";
		});
		$$renderer.push(`<div class="page flex flex-col items-center justify-center gap-2 svelte-1y7mm9w">`);
		Page($$renderer, {
			title: title(),
			content: content(),
			type: type(),
			editMode: false
		});
		$$renderer.push(`<!----></div> <div class="h-100"></div>`);
	});
}
//#endregion
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map