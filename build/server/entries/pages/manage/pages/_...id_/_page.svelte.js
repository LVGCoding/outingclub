import { o as derived } from "../../../../../chunks/server2.js";
import { t as page } from "../../../../../chunks/state.js";
import { o as getPageById } from "../../../../../chunks/page.remote.js";
import { t as Page } from "../../../../../chunks/Page.js";
//#region src/routes/manage/pages/[...id]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var page$1, title, path, type, content;
		var $$promises = $$renderer.run([async () => page$1 = await getPageById({ id: page.params.id ?? "" }), () => {
			title = derived(() => page$1.title ?? "");
			path = derived(() => page$1.path ?? "");
			type = derived(() => page$1.pageCategory ?? "");
			content = derived(() => {
				return page$1.content ?? [];
			});
		}]);
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<div class="page flex flex-col items-center justify-center gap-2 svelte-1f9oiqd">`);
			$$renderer.async_block([
				$$promises[1],
				$$promises[1],
				$$promises[1],
				$$promises[1]
			], ($$renderer) => {
				Page($$renderer, {
					id: page.params.id,
					editMode: true,
					get title() {
						return title();
					},
					set title($$value) {
						title($$value);
						$$settled = false;
					},
					get content() {
						return content();
					},
					set content($$value) {
						content($$value);
						$$settled = false;
					},
					get type() {
						return type();
					},
					set type($$value) {
						type($$value);
						$$settled = false;
					},
					get path() {
						return path();
					},
					set path($$value) {
						path($$value);
						$$settled = false;
					}
				});
			});
			$$renderer.push(`</div> <div class="h-100"></div>`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
	});
}
//#endregion
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map