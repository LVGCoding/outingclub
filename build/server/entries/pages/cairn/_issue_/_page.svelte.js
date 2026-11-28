import { Nt as attr, Ut as escape_html, h as spread_props, l as head, o as derived, v as stringify } from "../../../../chunks/server2.js";
import { t as Button } from "../../../../chunks/button.js";
import "../../../../chunks/button2.js";
import { t as Icon } from "../../../../chunks/Icon.js";
import { t as Chevron_left } from "../../../../chunks/chevron-left.js";
import { t as Chevron_right } from "../../../../chunks/chevron-right.js";
import { n as Card_title, o as Card_content, r as Card_header, t as Card } from "../../../../chunks/card.js";
//#region node_modules/@lucide/svelte/dist/icons/download.svelte
function Download($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "download",
		"size": 24,
		"node": [
			["path", { "d": "M12 15V3" }],
			["path", { "d": "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
			["path", { "d": "m7 10 5 5 5-5" }]
		]
	} }]));
}
//#endregion
//#region node_modules/@lucide/svelte/dist/icons/external-link.svelte
function External_link($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "external-link",
		"size": 24,
		"node": [
			["path", { "d": "M15 3h6v6" }],
			["path", { "d": "M10 14 21 3" }],
			["path", { "d": "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }]
		]
	} }]));
}
//#endregion
//#region node_modules/@lucide/svelte/dist/icons/list.svelte
function List($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "list",
		"size": 24,
		"node": [
			["path", { "d": "M3 5h.01" }],
			["path", { "d": "M3 12h.01" }],
			["path", { "d": "M3 19h.01" }],
			["path", { "d": "M8 5h13" }],
			["path", { "d": "M8 12h13" }],
			["path", { "d": "M8 19h13" }]
		]
	} }]));
}
//#endregion
//#region src/routes/cairn/[issue]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data } = $$props;
		let label = derived(() => data.issue.note ? `${data.issue.title} (${data.issue.note})` : data.issue.title);
		head("87wkms", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>The Cairn: ${escape_html(label())}</title>`);
			});
		});
		$$renderer.push(`<div class="flex flex-col items-center py-4">`);
		if (Card) {
			$$renderer.push("<!--[-->");
			Card($$renderer, {
				class: "w-[98%] gap-3 p-4 lg:w-[80%]",
				children: ($$renderer) => {
					if (Card_header) {
						$$renderer.push("<!--[-->");
						Card_header($$renderer, {
							class: "flex flex-wrap items-center justify-between gap-2",
							children: ($$renderer) => {
								if (Card_title) {
									$$renderer.push("<!--[-->");
									Card_title($$renderer, {
										children: ($$renderer) => {
											$$renderer.push(`<!---->The Cairn: ${escape_html(label())}`);
										},
										$$slots: { default: true }
									});
									$$renderer.push("<!--]-->");
								} else {
									$$renderer.push("<!--[!-->");
									$$renderer.push("<!--]-->");
								}
								$$renderer.push(` <div class="flex flex-wrap gap-2">`);
								Button($$renderer, {
									variant: "outline",
									href: "/cairn",
									children: ($$renderer) => {
										List($$renderer, {});
										$$renderer.push(`<!----> All issues`);
									},
									$$slots: { default: true }
								});
								$$renderer.push(`<!----> `);
								Button($$renderer, {
									variant: "outline",
									href: data.viewUrl,
									target: "_blank",
									rel: "noopener",
									children: ($$renderer) => {
										External_link($$renderer, {});
										$$renderer.push(`<!----> Open in Drive`);
									},
									$$slots: { default: true }
								});
								$$renderer.push(`<!----> `);
								Button($$renderer, {
									variant: "outline",
									href: data.downloadUrl,
									rel: "noopener",
									children: ($$renderer) => {
										Download($$renderer, {});
										$$renderer.push(`<!----> Download`);
									},
									$$slots: { default: true }
								});
								$$renderer.push(`<!----></div>`);
							},
							$$slots: { default: true }
						});
						$$renderer.push("<!--]-->");
					} else {
						$$renderer.push("<!--[!-->");
						$$renderer.push("<!--]-->");
					}
					$$renderer.push(` `);
					if (Card_content) {
						$$renderer.push("<!--[-->");
						Card_content($$renderer, {
							class: "flex flex-col gap-3",
							children: ($$renderer) => {
								$$renderer.push(`<!---->`);
								$$renderer.push(`<iframe${attr("src", data.previewUrl)}${attr("title", `The Cairn, ${stringify(label())}`)} class="h-[80vh] w-full rounded-md border bg-white" allow="autoplay" loading="lazy"></iframe>`);
								$$renderer.push(`<!----> <nav class="flex flex-wrap justify-between gap-2" aria-label="Other issues">`);
								if (data.prev) {
									$$renderer.push("<!--[0-->");
									Button($$renderer, {
										variant: "outline",
										href: `/cairn/${stringify(encodeURIComponent(data.prev.slug))}`,
										children: ($$renderer) => {
											Chevron_left($$renderer, {});
											$$renderer.push(`<!----> ${escape_html(data.prev.title)}${escape_html(data.prev.note ? ` (${data.prev.note})` : "")}`);
										},
										$$slots: { default: true }
									});
								} else $$renderer.push(`<!--[-1--><span></span>`);
								$$renderer.push(`<!--]--> `);
								if (data.next) {
									$$renderer.push("<!--[0-->");
									Button($$renderer, {
										variant: "outline",
										href: `/cairn/${stringify(encodeURIComponent(data.next.slug))}`,
										children: ($$renderer) => {
											$$renderer.push(`<!---->${escape_html(data.next.title)}${escape_html(data.next.note ? ` (${data.next.note})` : "")} `);
											Chevron_right($$renderer, {});
											$$renderer.push(`<!---->`);
										},
										$$slots: { default: true }
									});
								} else $$renderer.push("<!--[-1-->");
								$$renderer.push(`<!--]--></nav>`);
							},
							$$slots: { default: true }
						});
						$$renderer.push("<!--]-->");
					} else {
						$$renderer.push("<!--[!-->");
						$$renderer.push("<!--]-->");
					}
				},
				$$slots: { default: true }
			});
			$$renderer.push("<!--]-->");
		} else {
			$$renderer.push("<!--[!-->");
			$$renderer.push("<!--]-->");
		}
		$$renderer.push(`</div>`);
	});
}
//#endregion
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map