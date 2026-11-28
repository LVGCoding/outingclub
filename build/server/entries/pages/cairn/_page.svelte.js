import { Nt as attr, Ut as escape_html, c as ensure_array_like, h as spread_props, l as head, v as stringify } from "../../../chunks/server2.js";
import { t as Icon } from "../../../chunks/Icon.js";
import { n as Card_title, o as Card_content, r as Card_header, s as Card_action, t as Card } from "../../../chunks/card.js";
//#region node_modules/@lucide/svelte/dist/icons/file-text.svelte
function File_text($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "file-text",
		"size": 24,
		"node": [
			["path", { "d": "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }],
			["path", { "d": "M14 2v5a1 1 0 0 0 1 1h5" }],
			["path", { "d": "M10 9H8" }],
			["path", { "d": "M16 13H8" }],
			["path", { "d": "M16 17H8" }]
		]
	} }]));
}
//#endregion
//#region src/routes/cairn/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data } = $$props;
		head("1w4yrio", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>The Cairn Archive</title>`);
			});
		});
		$$renderer.push(`<div class="flex flex-col items-center gap-4 py-4">`);
		if (Card) {
			$$renderer.push("<!--[-->");
			Card($$renderer, {
				class: "w-[98%] p-4 lg:w-[80%]",
				children: ($$renderer) => {
					if (Card_header) {
						$$renderer.push("<!--[-->");
						Card_header($$renderer, {
							children: ($$renderer) => {
								if (Card_title) {
									$$renderer.push("<!--[-->");
									Card_title($$renderer, {
										children: ($$renderer) => {
											$$renderer.push(`<!---->The Cairn Archive`);
										},
										$$slots: { default: true }
									});
									$$renderer.push("<!--]-->");
								} else {
									$$renderer.push("<!--[!-->");
									$$renderer.push("<!--]-->");
								}
								$$renderer.push(` `);
								if (data.configured && data.count) {
									$$renderer.push("<!--[0-->");
									if (Card_action) {
										$$renderer.push("<!--[-->");
										Card_action($$renderer, {
											children: ($$renderer) => {
												$$renderer.push(`<span class="rounded-full border px-3 py-1 text-sm">${escape_html(data.count)} issues</span>`);
											},
											$$slots: { default: true }
										});
										$$renderer.push("<!--]-->");
									} else {
										$$renderer.push("<!--[!-->");
										$$renderer.push("<!--]-->");
									}
								} else $$renderer.push("<!--[-1-->");
								$$renderer.push(`<!--]-->`);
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
								$$renderer.push(`<p>The Cairn is the Outing Club's own newsletter. Articles are written by members and alumni,
				then compiled by the Cairn Editor. This has been a tradition since the 1940s.</p> `);
								if (data.configured && data.decades.length > 1) {
									$$renderer.push(`<!--[0--><nav aria-label="Jump to decade" class="flex flex-wrap gap-2"><!--[-->`);
									const each_array = ensure_array_like(data.decades);
									for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
										let d = each_array[$$index];
										$$renderer.push(`<a${attr("href", `#decade-${stringify(d.decade)}`)} class="rounded-md border px-3 py-1 text-sm hover:bg-[#199619bf] hover:text-white">${escape_html(d.decade)}</a>`);
									}
									$$renderer.push(`<!--]--></nav>`);
								} else $$renderer.push("<!--[-1-->");
								$$renderer.push(`<!--]-->`);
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
		$$renderer.push(` `);
		if (!data.configured) {
			$$renderer.push("<!--[0-->");
			if (Card) {
				$$renderer.push("<!--[-->");
				Card($$renderer, {
					class: "w-[98%] border border-dashed! p-4 ring-0 lg:w-[80%]",
					children: ($$renderer) => {
						if (Card_content) {
							$$renderer.push("<!--[-->");
							Card_content($$renderer, {
								children: ($$renderer) => {
									$$renderer.push(`<p>The Cairn archive hasn't been connected yet. Check back soon!</p>`);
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
		} else {
			$$renderer.push("<!--[-1-->");
			if (data.error) {
				$$renderer.push("<!--[0-->");
				if (Card) {
					$$renderer.push("<!--[-->");
					Card($$renderer, {
						class: "w-[98%] border-destructive p-4 lg:w-[80%]",
						children: ($$renderer) => {
							if (Card_content) {
								$$renderer.push("<!--[-->");
								Card_content($$renderer, {
									children: ($$renderer) => {
										$$renderer.push(`<p>${escape_html(data.error)} Please try again in a few minutes.</p>`);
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
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (!data.error && data.count === 0) {
				$$renderer.push("<!--[0-->");
				if (Card) {
					$$renderer.push("<!--[-->");
					Card($$renderer, {
						class: "w-[98%] border border-dashed! p-4 ring-0 lg:w-[80%]",
						children: ($$renderer) => {
							if (Card_content) {
								$$renderer.push("<!--[-->");
								Card_content($$renderer, {
									children: ($$renderer) => {
										$$renderer.push(`<p>No issues have been added to the archive yet.</p>`);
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
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <!--[-->`);
			const each_array_1 = ensure_array_like(data.decades);
			for (let $$index_3 = 0, $$length = each_array_1.length; $$index_3 < $$length; $$index_3++) {
				let d = each_array_1[$$index_3];
				if (Card) {
					$$renderer.push("<!--[-->");
					Card($$renderer, {
						id: `decade-${stringify(d.decade)}`,
						class: "w-[98%] scroll-mt-24 p-4 lg:w-[80%]",
						children: ($$renderer) => {
							if (Card_header) {
								$$renderer.push("<!--[-->");
								Card_header($$renderer, {
									children: ($$renderer) => {
										if (Card_title) {
											$$renderer.push("<!--[-->");
											Card_title($$renderer, {
												children: ($$renderer) => {
													$$renderer.push(`<!---->${escape_html(d.decade)}`);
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
							$$renderer.push(` `);
							if (Card_content) {
								$$renderer.push("<!--[-->");
								Card_content($$renderer, {
									class: "flex flex-col gap-4",
									children: ($$renderer) => {
										$$renderer.push(`<!--[-->`);
										const each_array_2 = ensure_array_like(d.years);
										for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
											let y = each_array_2[$$index_2];
											$$renderer.push(`<section><h3 class="mb-2 border-b pb-1">${escape_html(y.year)}</h3> <ul class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
											const each_array_3 = ensure_array_like(y.issues);
											for (let $$index_1 = 0, $$length = each_array_3.length; $$index_1 < $$length; $$index_1++) {
												let issue = each_array_3[$$index_1];
												$$renderer.push(`<li><a${attr("href", `/cairn/${stringify(encodeURIComponent(issue.slug))}`)} class="flex items-center gap-2 rounded-md border px-3 py-2 hover:bg-[#199619bf] hover:text-white">`);
												File_text($$renderer, {
													size: 16,
													class: "shrink-0"
												});
												$$renderer.push(`<!----> <span>${escape_html(issue.title)} `);
												if (issue.note) $$renderer.push(`<!--[0--><span class="text-sm opacity-75">(${escape_html(issue.note)})</span>`);
												else $$renderer.push("<!--[-1-->");
												$$renderer.push(`<!--]--></span></a></li>`);
											}
											$$renderer.push(`<!--]--></ul></section>`);
										}
										$$renderer.push(`<!--]-->`);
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
			}
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></div>`);
	});
}
//#endregion
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map