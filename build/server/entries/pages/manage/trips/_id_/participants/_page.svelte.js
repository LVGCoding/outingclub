import { Pt as clsx, Ut as escape_html, a as bind_props, c as ensure_array_like, h as spread_props, i as await_block, m as slot, n as attr_style, o as derived, p as sanitize_props, r as attributes, u as props_id, v as stringify } from "../../../../../../chunks/server2.js";
import { n as SvelteMap } from "../../../../../../chunks/index-server.js";
import { A as createBitsAttrs, B as mergeProps, F as attachRef, q as boxWith, r as createId } from "../../../../../../chunks/label.js";
import { n as buttonVariants, t as Button } from "../../../../../../chunks/button.js";
import { n as cn, t as Swal2 } from "../../../../../../chunks/utils.js";
import "../../../../../../chunks/button2.js";
import { t as page } from "../../../../../../chunks/state.js";
import { a as Table_row, c as Table_cell, i as Table, l as Table_body, n as renderSnippet, o as Table_header, r as filterFn_includesString, s as Table_head, t as DataTable, u as toast } from "../../../../../../chunks/DataTable.js";
import { a as Select_item, n as Select_value, r as Select_trigger, s as Select_content, t as Select } from "../../../../../../chunks/select.js";
import { b as updateParticipantStatusBulk, l as getTripParticipants, y as updateParticipantStatus } from "../../../../../../chunks/trips.remote.js";
import { c as Dropdown_menu_label, d as Dropdown_menu_content, l as Dropdown_menu_item, n as Dropdown_menu, r as Dropdown_menu_trigger, t as Badge, u as Dropdown_menu_group } from "../../../../../../chunks/badge.js";
import { t as Separator } from "../../../../../../chunks/separator.js";
import { n as Toggle_group, t as Toggle_group_item } from "../../../../../../chunks/toggle-group.js";
import { t as Icon } from "../../../../../../chunks/Icon2.js";
import { t as ActionWrapper } from "../../../../../../chunks/ActionWrapper.js";
import { n as Card_title, o as Card_content, r as Card_header, t as Card } from "../../../../../../chunks/card.js";
import { n as goto } from "../../../../../../chunks/navigation.js";
import "../../../../../../chunks/badge2.js";
//#region node_modules/bits-ui/dist/bits/progress/progress.svelte.js
var progressAttrs = createBitsAttrs({
	component: "progress",
	parts: ["root"]
});
var ProgressRootState = class ProgressRootState {
	static create(opts) {
		return new ProgressRootState(opts);
	}
	opts;
	attachment;
	constructor(opts) {
		this.opts = opts;
		this.attachment = attachRef(this.opts.ref);
	}
	#props = derived(() => ({
		role: "progressbar",
		value: this.opts.value.current,
		"aria-valuemin": this.opts.min.current,
		"aria-valuemax": this.opts.max.current,
		"aria-valuenow": this.opts.value.current === null ? void 0 : this.opts.value.current,
		"data-value": this.opts.value.current === null ? void 0 : this.opts.value.current,
		"data-state": getProgressDataState(this.opts.value.current, this.opts.max.current),
		"data-max": this.opts.max.current,
		"data-min": this.opts.min.current,
		"data-indeterminate": this.opts.value.current === null ? "" : void 0,
		[progressAttrs.root]: "",
		...this.attachment
	}));
	get props() {
		return this.#props();
	}
	set props($$value) {
		return this.#props($$value);
	}
};
function getProgressDataState(value, max) {
	if (value === null) return "indeterminate";
	return value === max ? "loaded" : "loading";
}
//#endregion
//#region node_modules/bits-ui/dist/bits/progress/components/progress.svelte
function Progress$1($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const uid = props_id($$renderer);
		let { child, children, value = 0, max = 100, min = 0, id = createId(uid), ref = null, $$slots, $$events, ...restProps } = $$props;
		const rootState = ProgressRootState.create({
			value: boxWith(() => value),
			max: boxWith(() => max),
			min: boxWith(() => min),
			id: boxWith(() => id),
			ref: boxWith(() => ref, (v) => ref = v)
		});
		const mergedProps = derived(() => mergeProps(restProps, rootState.props));
		if (child) {
			$$renderer.push("<!--[0-->");
			child($$renderer, { props: mergedProps() });
			$$renderer.push(`<!---->`);
		} else {
			$$renderer.push(`<!--[-1--><div${attributes({ ...mergedProps() })}>`);
			children?.($$renderer);
			$$renderer.push(`<!----></div>`);
		}
		$$renderer.push(`<!--]-->`);
		bind_props($$props, { ref });
	});
}
//#endregion
//#region node_modules/lucide-svelte/dist/icons/chart-column.svelte
function Chart_column($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	/**
	* @license lucide-svelte v1.0.1 - ISC
	*
	* ISC License
	*
	* Copyright (c) 2026 Lucide Icons and Contributors
	*
	* Permission to use, copy, modify, and/or distribute this software for any
	* purpose with or without fee is hereby granted, provided that the above
	* copyright notice and this permission notice appear in all copies.
	*
	* THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
	* WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
	* MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
	* ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
	* WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
	* ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
	* OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
	*
	* ---
	*
	* The following Lucide icons are derived from the Feather project:
	*
	* airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
	*
	* The MIT License (MIT) (for the icons listed above)
	*
	* Copyright (c) 2013-present Cole Bemis
	*
	* Permission is hereby granted, free of charge, to any person obtaining a copy
	* of this software and associated documentation files (the "Software"), to deal
	* in the Software without restriction, including without limitation the rights
	* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
	* copies of the Software, and to permit persons to whom the Software is
	* furnished to do so, subject to the following conditions:
	*
	* The above copyright notice and this permission notice shall be included in all
	* copies or substantial portions of the Software.
	*
	* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
	* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
	* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
	* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
	* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
	* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
	* SOFTWARE.
	*
	*/
	Icon($$renderer, spread_props([
		{ name: "chart-column" },
		$$sanitized_props,
		{
			/**
			* @component @name ChartColumn
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMyAzdjE2YTIgMiAwIDAgMCAyIDJoMTYiIC8+CiAgPHBhdGggZD0iTTE4IDE3VjkiIC8+CiAgPHBhdGggZD0iTTEzIDE3VjUiIC8+CiAgPHBhdGggZD0iTTggMTd2LTMiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/chart-column
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [
				["path", { "d": "M3 3v16a2 2 0 0 0 2 2h16" }],
				["path", { "d": "M18 17V9" }],
				["path", { "d": "M13 17V5" }],
				["path", { "d": "M8 17v-3" }]
			],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
//#endregion
//#region node_modules/lucide-svelte/dist/icons/users.svelte
function Users($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	/**
	* @license lucide-svelte v1.0.1 - ISC
	*
	* ISC License
	*
	* Copyright (c) 2026 Lucide Icons and Contributors
	*
	* Permission to use, copy, modify, and/or distribute this software for any
	* purpose with or without fee is hereby granted, provided that the above
	* copyright notice and this permission notice appear in all copies.
	*
	* THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
	* WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
	* MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
	* ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
	* WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
	* ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
	* OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
	*
	* ---
	*
	* The following Lucide icons are derived from the Feather project:
	*
	* airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
	*
	* The MIT License (MIT) (for the icons listed above)
	*
	* Copyright (c) 2013-present Cole Bemis
	*
	* Permission is hereby granted, free of charge, to any person obtaining a copy
	* of this software and associated documentation files (the "Software"), to deal
	* in the Software without restriction, including without limitation the rights
	* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
	* copies of the Software, and to permit persons to whom the Software is
	* furnished to do so, subject to the following conditions:
	*
	* The above copyright notice and this permission notice shall be included in all
	* copies or substantial portions of the Software.
	*
	* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
	* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
	* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
	* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
	* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
	* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
	* SOFTWARE.
	*
	*/
	Icon($$renderer, spread_props([
		{ name: "users" },
		$$sanitized_props,
		{
			/**
			* @component @name Users
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTYgMjF2LTJhNCA0IDAgMCAwLTQtNEg2YTQgNCAwIDAgMC00IDR2MiIgLz4KICA8cGF0aCBkPSJNMTYgMy4xMjhhNCA0IDAgMCAxIDAgNy43NDQiIC8+CiAgPHBhdGggZD0iTTIyIDIxdi0yYTQgNCAwIDAgMC0zLTMuODciIC8+CiAgPGNpcmNsZSBjeD0iOSIgY3k9IjciIHI9IjQiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/users
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [
				["path", { "d": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }],
				["path", { "d": "M16 3.128a4 4 0 0 1 0 7.744" }],
				["path", { "d": "M22 21v-2a4 4 0 0 0-3-3.87" }],
				["circle", {
					"cx": "9",
					"cy": "7",
					"r": "4"
				}]
			],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
//#endregion
//#region src/lib/components/ui/skeleton/skeleton.svelte
function Skeleton($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { ref = null, class: className, $$slots, $$events, ...restProps } = $$props;
		$$renderer.push(`<div${attributes({
			"data-slot": "skeleton",
			class: clsx(cn("bg-muted rounded-md animate-pulse", className)),
			...restProps
		})}></div>`);
		bind_props($$props, { ref });
	});
}
//#endregion
//#region src/lib/components/ui/progress/progress.svelte
function Progress($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { ref = null, class: className, max = 100, value, $$slots, $$events, ...restProps } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (Progress$1) {
				$$renderer.push("<!--[-->");
				Progress$1($$renderer, spread_props([
					{
						"data-slot": "progress",
						class: cn("bg-muted h-1.5 rounded-full relative flex w-full items-center overflow-x-hidden", className),
						value,
						max
					},
					restProps,
					{
						get ref() {
							return ref;
						},
						set ref($$value) {
							ref = $$value;
							$$settled = false;
						},
						children: ($$renderer) => {
							$$renderer.push(`<div data-slot="progress-indicator" class="bg-primary size-full flex-1 transition-all"${attr_style(`transform: translateX(-${stringify(100 - 100 * (value ?? 0) / (max ?? 1))}%)`)}></div>`);
						},
						$$slots: { default: true }
					}
				]));
				$$renderer.push("<!--]-->");
			} else {
				$$renderer.push("<!--[!-->");
				$$renderer.push("<!--]-->");
			}
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
		bind_props($$props, { ref });
	});
}
//#endregion
//#region src/lib/components/ParticipantsData.svelte
function ParticipantsData($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { participants } = $$props;
		const fields = derived(() => {
			const map = new SvelteMap();
			for (const participant of participants) for (const response of participant.signup.formData ?? []) {
				if (!response) continue;
				if (!map.has(response.label)) map.set(response.label, response.type);
			}
			return [...map.entries()].map(([label, type]) => ({
				label,
				type
			}));
		});
		let selectedField = "";
		const currentField = derived(() => fields().find((field) => field.label === selectedField) ?? fields()[0]);
		const responses = derived(() => {
			if (!currentField()) return [];
			return participants.map((participant) => {
				return {
					participant,
					response: (participant.signup.formData ?? []).find((response) => response?.label === currentField().label)
				};
			}).filter(({ response }) => response !== null && response !== void 0);
		});
		const categoricalResults = derived(() => {
			if (!currentField()) return [];
			const counts = new SvelteMap();
			for (const { response } of responses()) {
				if (!response) continue;
				if (response.type === "checkbox") for (const value of response.value) counts.set(value, (counts.get(value) ?? 0) + 1);
				else if (response.type === "radio") counts.set(response.value, (counts.get(response.value) ?? 0) + 1);
			}
			return [...counts.entries()].map(([value, count]) => ({
				value,
				count,
				percentage: responses().length > 0 ? count / responses().length * 100 : 0
			})).sort((a, b) => b.count - a.count);
		});
		const numericResults = derived(() => {
			const values = responses().filter((response) => response.response?.type === "number").map(({ response }) => Number(response?.value)).filter(Number.isFinite);
			if (values.length === 0) return null;
			const sum = values.reduce((a, b) => a + b, 0);
			return {
				count: values.length,
				average: sum / values.length,
				min: Math.min(...values),
				max: Math.max(...values),
				sum
			};
		});
		const dateResults = derived(() => {
			if (currentField()?.type !== "date") return [];
			const counts = new SvelteMap();
			for (const { response } of responses()) {
				if (!response || response.type !== "date") continue;
				counts.set(response.value, (counts.get(response.value) ?? 0) + 1);
			}
			return [...counts.entries()].map(([value, count]) => ({
				value,
				count
			})).sort((a, b) => a.value.localeCompare(b.value));
		});
		const textResults = derived(() => {
			if (currentField()?.type !== "text" && currentField()?.type !== "textarea") return [];
			return responses().filter(({ response }) => response?.type === "text" || response?.type === "textarea").map(({ participant, response }) => ({
				name: participant.user.name,
				value: response.value
			}));
		});
		const maxCategoricalCount = derived(() => Math.max(...categoricalResults().map((result) => result.count), 1));
		const hasCategoricalData = derived(() => currentField()?.type === "radio" || currentField()?.type === "checkbox");
		const hasNumericData = derived(() => currentField()?.type === "number");
		const hasDateData = derived(() => currentField()?.type === "date");
		const hasTextData = derived(() => currentField()?.type === "text" || currentField()?.type === "textarea");
		const responseCount = derived(() => responses().length);
		const responsePercentage = derived(() => participants.length > 0 ? Math.round(responseCount() / participants.length * 100) : 0);
		if (Card) {
			$$renderer.push("<!--[-->");
			Card($$renderer, {
				class: "w-[98%] p-4 lg:w-[90%]",
				children: ($$renderer) => {
					if (Card_header) {
						$$renderer.push("<!--[-->");
						Card_header($$renderer, {
							children: ($$renderer) => {
								$$renderer.push(`<div class="flex items-center justify-between gap-4"><div>`);
								if (Card_title) {
									$$renderer.push("<!--[-->");
									Card_title($$renderer, {
										class: "flex items-center gap-2",
										children: ($$renderer) => {
											Chart_column($$renderer, { class: "size-5" });
											$$renderer.push(`<!----> Participant Data`);
										},
										$$slots: { default: true }
									});
									$$renderer.push("<!--]-->");
								} else {
									$$renderer.push("<!--[!-->");
									$$renderer.push("<!--]-->");
								}
								$$renderer.push(` <p class="mt-1 text-sm text-muted-foreground">Aggregate responses from participants</p></div> <div class="flex items-center gap-2">`);
								Users($$renderer, { class: "size-4 text-muted-foreground" });
								$$renderer.push(`<!----> `);
								Badge($$renderer, {
									variant: "secondary",
									children: ($$renderer) => {
										$$renderer.push(`<!---->${escape_html(responseCount())} / ${escape_html(participants.length)} responses`);
									},
									$$slots: { default: true }
								});
								$$renderer.push(`<!----></div></div>`);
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
							class: "space-y-6",
							children: ($$renderer) => {
								if (fields().length === 0) $$renderer.push(`<!--[0--><div class="py-8 text-center text-muted-foreground">No participant form data available.</div>`);
								else {
									$$renderer.push("<!--[-1-->");
									if (Select) {
										$$renderer.push("<!--[-->");
										Select($$renderer, {
											type: "single",
											value: currentField()?.label,
											onValueChange: (value) => {
												if (value) selectedField = value;
											},
											children: ($$renderer) => {
												if (Select_trigger) {
													$$renderer.push("<!--[-->");
													Select_trigger($$renderer, {
														class: "w-full",
														children: ($$renderer) => {
															$$renderer.push(`<!---->${escape_html(currentField()?.label ?? "Select a field")}`);
														},
														$$slots: { default: true }
													});
													$$renderer.push("<!--]-->");
												} else {
													$$renderer.push("<!--[!-->");
													$$renderer.push("<!--]-->");
												}
												$$renderer.push(` `);
												if (Select_content) {
													$$renderer.push("<!--[-->");
													Select_content($$renderer, {
														children: ($$renderer) => {
															$$renderer.push(`<!--[-->`);
															const each_array = ensure_array_like(fields());
															for (let i = 0, $$length = each_array.length; i < $$length; i++) {
																let field = each_array[i];
																if (Select_item) {
																	$$renderer.push("<!--[-->");
																	Select_item($$renderer, {
																		value: field.label,
																		children: ($$renderer) => {
																			$$renderer.push(`<!---->${escape_html(field.label)} <span class="ml-2 text-muted-foreground">(${escape_html(field.type)})</span>`);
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
									if (currentField()) {
										$$renderer.push(`<!--[0--><div class="flex items-center justify-between"><div><h3 class="font-medium">${escape_html(currentField().label)}</h3> <p class="text-sm text-muted-foreground capitalize">${escape_html(currentField().type)}</p></div> `);
										Badge($$renderer, {
											variant: "outline",
											children: ($$renderer) => {
												$$renderer.push(`<!---->${escape_html(responsePercentage())}% response rate`);
											},
											$$slots: { default: true }
										});
										$$renderer.push(`<!----></div> `);
										Separator($$renderer, {});
										$$renderer.push(`<!----> `);
										if (hasCategoricalData()) {
											$$renderer.push(`<!--[0--><div class="space-y-4">`);
											if (categoricalResults().length === 0) $$renderer.push(`<!--[0--><p class="text-sm text-muted-foreground">No responses.</p>`);
											else {
												$$renderer.push(`<!--[-1--><!--[-->`);
												const each_array_1 = ensure_array_like(categoricalResults());
												for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
													let result = each_array_1[i];
													$$renderer.push(`<div class="space-y-2"><div class="flex items-center justify-between gap-4"><span class="truncate text-sm font-medium">${escape_html(result.value)}</span> <span class="shrink-0 text-sm text-muted-foreground">${escape_html(result.count)}
											(${escape_html(Math.round(result.percentage))}%)</span></div> `);
													Progress($$renderer, { value: result.count / maxCategoricalCount() * 100 });
													$$renderer.push(`<!----></div>`);
												}
												$$renderer.push(`<!--]-->`);
											}
											$$renderer.push(`<!--]--></div> <div class="overflow-hidden rounded-md border">`);
											if (Table) {
												$$renderer.push("<!--[-->");
												Table($$renderer, {
													children: ($$renderer) => {
														if (Table_header) {
															$$renderer.push("<!--[-->");
															Table_header($$renderer, {
																children: ($$renderer) => {
																	if (Table_row) {
																		$$renderer.push("<!--[-->");
																		Table_row($$renderer, {
																			children: ($$renderer) => {
																				if (Table_head) {
																					$$renderer.push("<!--[-->");
																					Table_head($$renderer, {
																						children: ($$renderer) => {
																							$$renderer.push(`<!---->Response`);
																						},
																						$$slots: { default: true }
																					});
																					$$renderer.push("<!--]-->");
																				} else {
																					$$renderer.push("<!--[!-->");
																					$$renderer.push("<!--]-->");
																				}
																				$$renderer.push(` `);
																				if (Table_head) {
																					$$renderer.push("<!--[-->");
																					Table_head($$renderer, {
																						class: "text-right",
																						children: ($$renderer) => {
																							$$renderer.push(`<!---->Count`);
																						},
																						$$slots: { default: true }
																					});
																					$$renderer.push("<!--]-->");
																				} else {
																					$$renderer.push("<!--[!-->");
																					$$renderer.push("<!--]-->");
																				}
																				$$renderer.push(` `);
																				if (Table_head) {
																					$$renderer.push("<!--[-->");
																					Table_head($$renderer, {
																						class: "text-right",
																						children: ($$renderer) => {
																							$$renderer.push(`<!---->Percentage`);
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
																},
																$$slots: { default: true }
															});
															$$renderer.push("<!--]-->");
														} else {
															$$renderer.push("<!--[!-->");
															$$renderer.push("<!--]-->");
														}
														$$renderer.push(` `);
														if (Table_body) {
															$$renderer.push("<!--[-->");
															Table_body($$renderer, {
																children: ($$renderer) => {
																	$$renderer.push(`<!--[-->`);
																	const each_array_2 = ensure_array_like(categoricalResults());
																	for (let i = 0, $$length = each_array_2.length; i < $$length; i++) {
																		let result = each_array_2[i];
																		if (Table_row) {
																			$$renderer.push("<!--[-->");
																			Table_row($$renderer, {
																				children: ($$renderer) => {
																					if (Table_cell) {
																						$$renderer.push("<!--[-->");
																						Table_cell($$renderer, {
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->${escape_html(result.value)}`);
																							},
																							$$slots: { default: true }
																						});
																						$$renderer.push("<!--]-->");
																					} else {
																						$$renderer.push("<!--[!-->");
																						$$renderer.push("<!--]-->");
																					}
																					$$renderer.push(` `);
																					if (Table_cell) {
																						$$renderer.push("<!--[-->");
																						Table_cell($$renderer, {
																							class: "text-right",
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->${escape_html(result.count)}`);
																							},
																							$$slots: { default: true }
																						});
																						$$renderer.push("<!--]-->");
																					} else {
																						$$renderer.push("<!--[!-->");
																						$$renderer.push("<!--]-->");
																					}
																					$$renderer.push(` `);
																					if (Table_cell) {
																						$$renderer.push("<!--[-->");
																						Table_cell($$renderer, {
																							class: "text-right",
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->${escape_html(Math.round(result.percentage))}%`);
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
										} else if (hasNumericData() && numericResults()) $$renderer.push(`<!--[1--><div class="grid grid-cols-2 gap-4 md:grid-cols-4"><div class="rounded-lg border p-4"><p class="text-sm text-muted-foreground">Average</p> <p class="text-2xl font-semibold">${escape_html(numericResults().average.toFixed(1))}</p></div> <div class="rounded-lg border p-4"><p class="text-sm text-muted-foreground">Minimum</p> <p class="text-2xl font-semibold">${escape_html(numericResults().min)}</p></div> <div class="rounded-lg border p-4"><p class="text-sm text-muted-foreground">Maximum</p> <p class="text-2xl font-semibold">${escape_html(numericResults().max)}</p></div> <div class="rounded-lg border p-4"><p class="text-sm text-muted-foreground">Responses</p> <p class="text-2xl font-semibold">${escape_html(numericResults().count)}</p></div></div>`);
										else if (hasDateData()) {
											$$renderer.push(`<!--[2--><div class="overflow-hidden rounded-md border">`);
											if (Table) {
												$$renderer.push("<!--[-->");
												Table($$renderer, {
													children: ($$renderer) => {
														if (Table_header) {
															$$renderer.push("<!--[-->");
															Table_header($$renderer, {
																children: ($$renderer) => {
																	if (Table_row) {
																		$$renderer.push("<!--[-->");
																		Table_row($$renderer, {
																			children: ($$renderer) => {
																				if (Table_head) {
																					$$renderer.push("<!--[-->");
																					Table_head($$renderer, {
																						children: ($$renderer) => {
																							$$renderer.push(`<!---->Date`);
																						},
																						$$slots: { default: true }
																					});
																					$$renderer.push("<!--]-->");
																				} else {
																					$$renderer.push("<!--[!-->");
																					$$renderer.push("<!--]-->");
																				}
																				$$renderer.push(` `);
																				if (Table_head) {
																					$$renderer.push("<!--[-->");
																					Table_head($$renderer, {
																						class: "text-right",
																						children: ($$renderer) => {
																							$$renderer.push(`<!---->Responses`);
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
																},
																$$slots: { default: true }
															});
															$$renderer.push("<!--]-->");
														} else {
															$$renderer.push("<!--[!-->");
															$$renderer.push("<!--]-->");
														}
														$$renderer.push(` `);
														if (Table_body) {
															$$renderer.push("<!--[-->");
															Table_body($$renderer, {
																children: ($$renderer) => {
																	$$renderer.push(`<!--[-->`);
																	const each_array_3 = ensure_array_like(dateResults());
																	for (let i = 0, $$length = each_array_3.length; i < $$length; i++) {
																		let result = each_array_3[i];
																		if (Table_row) {
																			$$renderer.push("<!--[-->");
																			Table_row($$renderer, {
																				children: ($$renderer) => {
																					if (Table_cell) {
																						$$renderer.push("<!--[-->");
																						Table_cell($$renderer, {
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->${escape_html(result.value)}`);
																							},
																							$$slots: { default: true }
																						});
																						$$renderer.push("<!--]-->");
																					} else {
																						$$renderer.push("<!--[!-->");
																						$$renderer.push("<!--]-->");
																					}
																					$$renderer.push(` `);
																					if (Table_cell) {
																						$$renderer.push("<!--[-->");
																						Table_cell($$renderer, {
																							class: "text-right",
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->${escape_html(result.count)}`);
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
										} else if (hasTextData()) {
											$$renderer.push(`<!--[3--><div class="overflow-hidden rounded-md border">`);
											if (Table) {
												$$renderer.push("<!--[-->");
												Table($$renderer, {
													children: ($$renderer) => {
														if (Table_header) {
															$$renderer.push("<!--[-->");
															Table_header($$renderer, {
																children: ($$renderer) => {
																	if (Table_row) {
																		$$renderer.push("<!--[-->");
																		Table_row($$renderer, {
																			children: ($$renderer) => {
																				if (Table_head) {
																					$$renderer.push("<!--[-->");
																					Table_head($$renderer, {
																						children: ($$renderer) => {
																							$$renderer.push(`<!---->Participant`);
																						},
																						$$slots: { default: true }
																					});
																					$$renderer.push("<!--]-->");
																				} else {
																					$$renderer.push("<!--[!-->");
																					$$renderer.push("<!--]-->");
																				}
																				$$renderer.push(` `);
																				if (Table_head) {
																					$$renderer.push("<!--[-->");
																					Table_head($$renderer, {
																						children: ($$renderer) => {
																							$$renderer.push(`<!---->Response`);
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
																},
																$$slots: { default: true }
															});
															$$renderer.push("<!--]-->");
														} else {
															$$renderer.push("<!--[!-->");
															$$renderer.push("<!--]-->");
														}
														$$renderer.push(` `);
														if (Table_body) {
															$$renderer.push("<!--[-->");
															Table_body($$renderer, {
																children: ($$renderer) => {
																	$$renderer.push(`<!--[-->`);
																	const each_array_4 = ensure_array_like(textResults());
																	for (let i = 0, $$length = each_array_4.length; i < $$length; i++) {
																		let result = each_array_4[i];
																		if (Table_row) {
																			$$renderer.push("<!--[-->");
																			Table_row($$renderer, {
																				children: ($$renderer) => {
																					if (Table_cell) {
																						$$renderer.push("<!--[-->");
																						Table_cell($$renderer, {
																							class: "font-medium",
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->${escape_html(result.name)}`);
																							},
																							$$slots: { default: true }
																						});
																						$$renderer.push("<!--]-->");
																					} else {
																						$$renderer.push("<!--[!-->");
																						$$renderer.push("<!--]-->");
																					}
																					$$renderer.push(` `);
																					if (Table_cell) {
																						$$renderer.push("<!--[-->");
																						Table_cell($$renderer, {
																							class: "whitespace-pre-wrap",
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->${escape_html(result.value)}`);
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
											$$renderer.push(`</div> `);
											if (textResults().length === 0) $$renderer.push(`<!--[0--><p class="text-sm text-muted-foreground">No text responses.</p>`);
											else $$renderer.push("<!--[-1-->");
											$$renderer.push(`<!--]-->`);
										} else $$renderer.push(`<!--[-1--><p class="text-sm text-muted-foreground">No data available for this field.</p>`);
										$$renderer.push(`<!--]-->`);
									} else $$renderer.push("<!--[-1-->");
									$$renderer.push(`<!--]-->`);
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
	});
}
//#endregion
//#region src/routes/manage/trips/[id]/participants/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const data = getTripParticipants({ id: page.params.id ?? "" });
		const statusLabels = {
			pending: "Pending",
			accepted: "Accepted",
			declined: "Declined",
			cancelled: "Cancelled",
			attended: "Attended",
			no_show: "No-show"
		};
		let updatingParticipant = null;
		async function changeStatus(participantId, status) {
			updatingParticipant = participantId;
			try {
				await updateParticipantStatus({
					participantId,
					status
				});
				data.refresh();
				toast.success("Participant status updated");
			} catch (error) {
				console.error(error);
				toast.error("Failed to update participant status");
			} finally {
				updatingParticipant = null;
			}
		}
		function formatDate(date) {
			if (!date) return "Never";
			return new Intl.DateTimeFormat("en-US", {
				month: "short",
				day: "numeric",
				year: "numeric"
			}).format(new Date(date));
		}
		function getClassName(yearJoined) {
			const now = /* @__PURE__ */ new Date();
			const schoolYear = now.getMonth() >= 6 ? now.getFullYear() : now.getFullYear() - 1;
			if (schoolYear < 0) return "Grad Student";
			switch (schoolYear - yearJoined) {
				case 0: return "Freshman";
				case 1: return "Sophomore";
				case 2: return "Junior";
				case 3: return "Senior";
				default: return "Senior+";
			}
		}
		function formatFormValue(value) {
			return Array.isArray(value) ? value.join(", ") : value;
		}
		const formColumns = derived(() => {
			let columns = [];
			if (!data.current) return [];
			for (const i of data.current.trip.formElements) {
				let column = {
					id: i.label,
					header: i.label,
					accessorFn: (participant) => String(participant.signup.formData.find((el) => el?.label === i.label)?.value),
					meta: {
						filter: "text",
						filterPlaceholder: "Search name or email"
					},
					filterFn: filterFn_includesString
				};
				if (i.type === "checkbox") {
					column.filterFn = (row, columnId, value) => {
						if (!value) return true;
						if (!value.value) return true;
						value.value.sort();
						let data = (row.original.signup.formData.find((el) => el?.label === i.label)?.value ?? []).toSorted();
						if (value.requireAll) return value.value.toString() === data.toString();
						return value.value.some((el) => data.includes(el));
					};
					column.meta = {
						filter: "select",
						filterPlaceholder: "Any class",
						filterOptions: i.options.map((el) => ({
							label: el.value,
							value: el.value
						})),
						multi: true
					};
				} else if (i.type === "radio") {
					column.filterFn = (row, columnId, value) => {
						if (!value) return true;
						return value.includes(row.getValue(columnId));
					};
					column.meta = {
						filter: "select",
						filterPlaceholder: "Any class",
						filterOptions: i.options.map((el) => ({
							label: el.value,
							value: el.value
						}))
					};
				}
				columns.push(column);
			}
			return columns;
		});
		const columns = derived(() => [
			{
				id: "participant",
				header: "Participant",
				accessorFn: (participant) => participant.user.name,
				filterFn: (row, _columnId, value) => {
					if (!value) return true;
					const search = String(value).toLowerCase();
					return row.original.user.name.toLowerCase().includes(search) || row.original.user.email.toLowerCase().includes(search);
				},
				meta: {
					filter: "text",
					filterPlaceholder: "Search name or email"
				}
			},
			{
				id: "class",
				header: "Class",
				accessorKey: "yearJoined",
				cell: ({ row }) => getClassName(row.original.user.yearJoined),
				filterFn: (row, columnId, value) => {
					if (!value) return true;
					return value.includes(getClassName(row.original.user.yearJoined));
				},
				meta: {
					filter: "select",
					filterPlaceholder: "Any class",
					filterOptions: [
						{
							label: "Freshman",
							value: "Freshman"
						},
						{
							label: "Sophomore",
							value: "Sophomore"
						},
						{
							label: "Junior",
							value: "Junior"
						},
						{
							label: "Senior",
							value: "Senior"
						},
						{
							label: "Senior+",
							value: "Senior+"
						},
						{
							label: "Grad Student",
							value: "Grad Student"
						}
					]
				}
			},
			{
				id: "trips",
				header: "Trips",
				accessorFn: (participant) => participant.history.totalTrips,
				cell: ({ row }) => row.original.history.totalTrips
			},
			{
				id: "activityTrips",
				header: data.current?.trip.activity + " trips",
				accessorFn: (participant) => participant.history.currentActivityTrips,
				cell: ({ row }) => row.original.history.currentActivityTrips
			},
			{
				id: "noShows",
				header: "No-shows",
				accessorFn: (participant) => participant.history.noShowTrips,
				cell: ({ row }) => row.original.history.noShowTrips
			},
			{
				id: "cancellations",
				header: "Cancellations",
				accessorFn: (participant) => participant.history.cancelledTrips,
				cell: ({ row }) => row.original.history.cancelledTrips
			},
			{
				id: "status",
				header: "Status",
				accessorFn: (participant) => participant.signup.status,
				cell: ({ row }) => {
					const participant = row.original;
					return renderSnippet(Status, participant);
				},
				filterFn: (row, columnId, value) => {
					if (!value || value.length === 0) return true;
					const status = row.getValue(columnId);
					if (Array.isArray(value)) return value.includes(status);
					return status === value;
				},
				meta: {
					filter: "select",
					filterPlaceholder: "Any status",
					filterOptions: [
						{
							label: "Pending",
							value: "pending"
						},
						{
							label: "Accepted",
							value: "accepted"
						},
						{
							label: "Attended",
							value: "attended"
						},
						{
							label: "No-show",
							value: "no_show"
						},
						{
							label: "Cancelled",
							value: "cancelled"
						},
						{
							label: "Declined",
							value: "declined"
						}
					]
				}
			},
			...formColumns()
		]);
		async function exportToTable() {
			let elements = [{
				number: "",
				name: "Name",
				email: "RPI Email",
				phoneNumber: "Phone Number",
				emergency: "Emergency Contact",
				emergencyPhone: "Phone Number"
			}];
			if (!data.current) return;
			let i = 1;
			for (const el of data.current.trip.leaders) {
				elements.push({
					number: i.toString(),
					name: el.users.name,
					email: el.users.email,
					phoneNumber: el.users.phoneNumber,
					emergency: el.users.emergencyContact,
					emergencyPhone: el.users.emergencyContactNumber
				});
				i++;
			}
			for (const el of data.current.participants) if (el.signup.status === "accepted") {
				elements.push({
					number: i.toString(),
					name: el.user.name,
					email: el.user.email,
					phoneNumber: el.user.phoneNumber,
					emergency: el.user.emergencyContact,
					emergencyPhone: el.user.emergencyContactNumber
				});
				i++;
			}
			await copyTableToClipboard(elements);
		}
		async function copyTableToClipboard(data) {
			if (data.length === 0) return;
			const columns = Object.keys(data[0]);
			const html = `
        <table border="1">
            <tbody>
                ${data.map((row) => `
                    <tr>
                        ${columns.map((c) => `<td>${escape(String(row[c] ?? ""))}</td>`).join("")}
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;
			const text = [columns.join("	"), ...data.map((row) => columns.map((c) => row[c] ?? "").join("	"))].join("\n");
			await navigator.clipboard.write([new ClipboardItem({
				"text/html": new Blob([html], { type: "text/html" }),
				"text/plain": new Blob([text], { type: "text/plain" })
			})]);
		}
		function escape(str) {
			return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
		}
		function Status($$renderer, participant) {
			if (Select) {
				$$renderer.push("<!--[-->");
				Select($$renderer, {
					type: "single",
					value: participant.signup.status,
					onValueChange: (value) => changeStatus(participant.id, value),
					children: ($$renderer) => {
						if (Select_trigger) {
							$$renderer.push("<!--[-->");
							Select_trigger($$renderer, {
								class: "w-32.5",
								disabled: updatingParticipant === participant.id,
								children: ($$renderer) => {
									if (Select_value) {
										$$renderer.push("<!--[-->");
										Select_value($$renderer, {
											children: ($$renderer) => {
												$$renderer.push(`<!---->${escape_html(statusLabels[participant.signup.status])}`);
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
						if (Select_content) {
							$$renderer.push("<!--[-->");
							Select_content($$renderer, {
								children: ($$renderer) => {
									if (Select_item) {
										$$renderer.push("<!--[-->");
										Select_item($$renderer, {
											value: "pending",
											children: ($$renderer) => {
												$$renderer.push(`<!---->Pending`);
											},
											$$slots: { default: true }
										});
										$$renderer.push("<!--]-->");
									} else {
										$$renderer.push("<!--[!-->");
										$$renderer.push("<!--]-->");
									}
									$$renderer.push(` `);
									if (Select_item) {
										$$renderer.push("<!--[-->");
										Select_item($$renderer, {
											value: "accepted",
											children: ($$renderer) => {
												$$renderer.push(`<!---->Accepted`);
											},
											$$slots: { default: true }
										});
										$$renderer.push("<!--]-->");
									} else {
										$$renderer.push("<!--[!-->");
										$$renderer.push("<!--]-->");
									}
									$$renderer.push(` `);
									if (Select_item) {
										$$renderer.push("<!--[-->");
										Select_item($$renderer, {
											value: "attended",
											children: ($$renderer) => {
												$$renderer.push(`<!---->Attended`);
											},
											$$slots: { default: true }
										});
										$$renderer.push("<!--]-->");
									} else {
										$$renderer.push("<!--[!-->");
										$$renderer.push("<!--]-->");
									}
									$$renderer.push(` `);
									if (Select_item) {
										$$renderer.push("<!--[-->");
										Select_item($$renderer, {
											value: "no_show",
											children: ($$renderer) => {
												$$renderer.push(`<!---->No-show`);
											},
											$$slots: { default: true }
										});
										$$renderer.push("<!--]-->");
									} else {
										$$renderer.push("<!--[!-->");
										$$renderer.push("<!--]-->");
									}
									$$renderer.push(` `);
									if (Select_item) {
										$$renderer.push("<!--[-->");
										Select_item($$renderer, {
											value: "cancelled",
											children: ($$renderer) => {
												$$renderer.push(`<!---->Cancelled`);
											},
											$$slots: { default: true }
										});
										$$renderer.push("<!--]-->");
									} else {
										$$renderer.push("<!--[!-->");
										$$renderer.push("<!--]-->");
									}
									$$renderer.push(` `);
									if (Select_item) {
										$$renderer.push("<!--[-->");
										Select_item($$renderer, {
											value: "declined",
											children: ($$renderer) => {
												$$renderer.push(`<!---->Declined`);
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
					},
					$$slots: { default: true }
				});
				$$renderer.push("<!--]-->");
			} else {
				$$renderer.push("<!--[!-->");
				$$renderer.push("<!--]-->");
			}
		}
		$$renderer.push(`<div class="flex flex-col items-center justify-center gap-2">`);
		await_block($$renderer, data, () => {
			if (Card) {
				$$renderer.push("<!--[-->");
				Card($$renderer, {
					class: "w-[98%] p-4 lg:w-[90%]",
					children: ($$renderer) => {
						if (Card_header) {
							$$renderer.push("<!--[-->");
							Card_header($$renderer, {
								children: ($$renderer) => {
									Skeleton($$renderer, { class: "h-6 w-48" });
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
								class: "space-y-4",
								children: ($$renderer) => {
									$$renderer.push(`<!--[-->`);
									const each_array = ensure_array_like(Array(5));
									for (let i = 0, $$length = each_array.length; i < $$length; i++) {
										$$renderer.push(`<div class="flex items-center gap-4">`);
										Skeleton($$renderer, { class: "h-10 w-10 rounded-full" });
										$$renderer.push(`<!----> <div class="space-y-2">`);
										Skeleton($$renderer, { class: "h-4 w-32" });
										$$renderer.push(`<!----> `);
										Skeleton($$renderer, { class: "h-3 w-24" });
										$$renderer.push(`<!----></div></div>`);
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
		}, (result) => {
			if (Card) {
				$$renderer.push("<!--[-->");
				Card($$renderer, {
					class: "w-[98%] p-4 lg:w-[90%]",
					children: ($$renderer) => {
						if (Card_header) {
							$$renderer.push("<!--[-->");
							Card_header($$renderer, {
								children: ($$renderer) => {
									$$renderer.push(`<div class="flex items-center justify-center">`);
									if (Toggle_group) {
										$$renderer.push("<!--[-->");
										Toggle_group($$renderer, {
											class: "w-80",
											type: "single",
											value: "c",
											children: ($$renderer) => {
												if (Toggle_group_item) {
													$$renderer.push("<!--[-->");
													Toggle_group_item($$renderer, {
														onclick: () => goto("/manage/trips/" + page.params.id),
														class: "flex-1",
														value: "a",
														children: ($$renderer) => {
															$$renderer.push(`<!---->Trip`);
														},
														$$slots: { default: true }
													});
													$$renderer.push("<!--]-->");
												} else {
													$$renderer.push("<!--[!-->");
													$$renderer.push("<!--]-->");
												}
												$$renderer.push(` `);
												if (Toggle_group_item) {
													$$renderer.push("<!--[-->");
													Toggle_group_item($$renderer, {
														class: "flex-1",
														onclick: () => goto("/manage/trips/" + page.params.id + "/form"),
														value: "b",
														children: ($$renderer) => {
															$$renderer.push(`<!---->Form`);
														},
														$$slots: { default: true }
													});
													$$renderer.push("<!--]-->");
												} else {
													$$renderer.push("<!--[!-->");
													$$renderer.push("<!--]-->");
												}
												$$renderer.push(` `);
												if (Toggle_group_item) {
													$$renderer.push("<!--[-->");
													Toggle_group_item($$renderer, {
														class: "flex-1",
														value: "c",
														children: ($$renderer) => {
															$$renderer.push(`<!---->Participants`);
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
									$$renderer.push(`</div> <div class="flex items-center justify-between gap-4"><div>`);
									if (Card_title) {
										$$renderer.push("<!--[-->");
										Card_title($$renderer, {
											children: ($$renderer) => {
												$$renderer.push(`<!---->Participants`);
											},
											$$slots: { default: true }
										});
										$$renderer.push("<!--]-->");
									} else {
										$$renderer.push("<!--[!-->");
										$$renderer.push("<!--]-->");
									}
									$$renderer.push(` <p class="mt-1 text-sm text-muted-foreground">${escape_html(result.participants.length)}
							${escape_html(result.participants.length === 1 ? "participant" : "participants")}</p></div> <div class="text-sm text-muted-foreground">`);
									if (Dropdown_menu) {
										$$renderer.push("<!--[-->");
										Dropdown_menu($$renderer, {
											children: ($$renderer) => {
												if (Dropdown_menu_trigger) {
													$$renderer.push("<!--[-->");
													Dropdown_menu_trigger($$renderer, {
														class: buttonVariants({
															variant: "outline",
															size: "icon-sm"
														}),
														children: ($$renderer) => {
															$$renderer.push(`<!---->...`);
														},
														$$slots: { default: true }
													});
													$$renderer.push("<!--]-->");
												} else {
													$$renderer.push("<!--[!-->");
													$$renderer.push("<!--]-->");
												}
												$$renderer.push(` `);
												if (Dropdown_menu_content) {
													$$renderer.push("<!--[-->");
													Dropdown_menu_content($$renderer, {
														children: ($$renderer) => {
															if (Dropdown_menu_group) {
																$$renderer.push("<!--[-->");
																Dropdown_menu_group($$renderer, {
																	children: ($$renderer) => {
																		if (Dropdown_menu_label) {
																			$$renderer.push("<!--[-->");
																			Dropdown_menu_label($$renderer, {
																				children: ($$renderer) => {
																					$$renderer.push(`<!---->Actions`);
																				},
																				$$slots: { default: true }
																			});
																			$$renderer.push("<!--]-->");
																		} else {
																			$$renderer.push("<!--[!-->");
																			$$renderer.push("<!--]-->");
																		}
																		$$renderer.push(` `);
																		{
																			function children($$renderer, { props, spinnerIcon }) {
																				if (Dropdown_menu_item) {
																					$$renderer.push("<!--[-->");
																					Dropdown_menu_item($$renderer, spread_props([props, {
																						children: ($$renderer) => {
																							spinnerIcon($$renderer);
																							$$renderer.push(`<!----> Decline Non Accepted`);
																						},
																						$$slots: { default: true }
																					}]));
																					$$renderer.push("<!--]-->");
																				} else {
																					$$renderer.push("<!--[!-->");
																					$$renderer.push("<!--]-->");
																				}
																			}
																			ActionWrapper($$renderer, {
																				onclick: async () => {
																					await updateParticipantStatusBulk({
																						participantId: data.current?.participants.reduce((cur, el) => el.signup.status === "pending" ? [...cur, el.id] : cur, []) ?? [],
																						status: "declined"
																					});
																					data.refresh();
																				},
																				children,
																				$$slots: { default: true }
																			});
																		}
																		$$renderer.push(`<!----> `);
																		if (Dropdown_menu_item) {
																			$$renderer.push("<!--[-->");
																			Dropdown_menu_item($$renderer, {
																				onclick: async () => {
																					exportToTable();
																					Swal2.fire("Coppied", "The emails were coppied to your clipboard", "success");
																				},
																				children: ($$renderer) => {
																					$$renderer.push(`<!---->Copy Trip sheet participants`);
																				},
																				$$slots: { default: true }
																			});
																			$$renderer.push("<!--]-->");
																		} else {
																			$$renderer.push("<!--[!-->");
																			$$renderer.push("<!--]-->");
																		}
																		$$renderer.push(` `);
																		if (Dropdown_menu_item) {
																			$$renderer.push("<!--[-->");
																			Dropdown_menu_item($$renderer, {
																				onclick: async () => {
																					let emails = data.current?.participants.reduce((cur, el, i) => cur + (el.signup.status === "accepted" ? (i !== 0 ? ", " : "") + el.user.email : ""), "") ?? "";
																					await navigator.clipboard.writeText(emails);
																					Swal2.fire("Coppied", "The emails were coppied to your clipboard", "success");
																				},
																				children: ($$renderer) => {
																					$$renderer.push(`<!---->Copy Accepted Emails`);
																				},
																				$$slots: { default: true }
																			});
																			$$renderer.push("<!--]-->");
																		} else {
																			$$renderer.push("<!--[!-->");
																			$$renderer.push("<!--]-->");
																		}
																		$$renderer.push(` `);
																		if (Dropdown_menu_item) {
																			$$renderer.push("<!--[-->");
																			Dropdown_menu_item($$renderer, {
																				onclick: async () => {
																					let emails = data.current?.participants.reduce((cur, el, i) => cur + (el.signup.status === "declined" ? (i !== 0 ? ", " : "") + el.user.email : ""), "") ?? "";
																					await navigator.clipboard.writeText(emails);
																					Swal2.fire("Coppied", "The emails were coppied to your clipboard", "success");
																				},
																				children: ($$renderer) => {
																					$$renderer.push(`<!---->Copy Declined Emails`);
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
									$$renderer.push(`</div></div>`);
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
								class: "p-0",
								children: ($$renderer) => {
									if (result.participants.length === 0) {
										$$renderer.push("<!--[0-->");
										if (Card) {
											$$renderer.push("<!--[-->");
											Card($$renderer, {
												class: "m-8 w-full border border-dashed! ring-0",
												children: ($$renderer) => {
													if (Card_content) {
														$$renderer.push("<!--[-->");
														Card_content($$renderer, {
															children: ($$renderer) => {
																$$renderer.push(`<p>No participants have signed up yet.</p>`);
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
										{
											function expandedRow($$renderer, { row }) {
												const participant = row.original;
												$$renderer.push(`<div class="space-y-5">`);
												Button($$renderer, {
													onclick: () => {
														copyTableToClipboard([{
															number: "",
															name: row.original.user.name,
															email: row.original.user.email,
															phoneNumber: row.original.user.phoneNumber,
															emergency: row.original.user.emergencyContact,
															emergencyPhone: row.original.user.emergencyContactNumber
														}]);
													},
													children: ($$renderer) => {
														$$renderer.push(`<!---->Copy User trip form row`);
													},
													$$slots: { default: true }
												});
												$$renderer.push(`<!----> <div class="grid gap-6 md:grid-cols-3"><div><h4 class="mb-3 text-sm font-medium">Contact</h4> <div class="space-y-1 text-sm"><div>${escape_html(participant.user.email)}</div> <div class="text-muted-foreground">${escape_html(participant.user.phoneNumber)}</div> <div class="text-muted-foreground">${escape_html(getClassName(participant.user.yearJoined))}</div></div></div> <div><h4 class="mb-3 text-sm font-medium">Emergency Contact</h4> <div class="space-y-1 text-sm"><div>${escape_html(participant.user.emergencyContact)}</div> <div class="text-muted-foreground">${escape_html(participant.user.emergencyContactNumber)}</div></div></div> <div><h4 class="mb-3 text-sm font-medium">Trip history</h4> <div class="space-y-1 text-sm"><div><strong>${escape_html(participant.history.totalTrips)}</strong> attended</div> <div><strong>${escape_html(participant.history.currentActivityTrips)}</strong> ${escape_html(result.trip.activity)}
												${escape_html(participant.history.currentActivityTrips === 1 ? " trip" : " trips")}</div> <div class="text-muted-foreground">First trip:
												${escape_html(formatDate(participant.history.firstTrip))}</div> <div class="text-muted-foreground">Last trip:
												${escape_html(formatDate(participant.history.lastTrip))}</div></div></div> <div><h4 class="mb-3 text-sm font-medium">Reliability</h4> <div class="space-y-1 text-sm"><div><span class="font-medium">${escape_html(participant.history.cancelledTrips)}</span> ${escape_html(participant.history.cancelledTrips === 1 ? " cancellation" : " cancellations")}</div> <div><span class="font-medium">${escape_html(participant.history.noShowTrips)}</span> ${escape_html(participant.history.noShowTrips === 1 ? " no-show" : " no-shows")}</div></div></div></div> `);
												if (participant.history.activityCounts.length > 0) {
													$$renderer.push("<!--[0-->");
													Separator($$renderer, {});
													$$renderer.push(`<!----> <div><h4 class="mb-3 text-sm font-medium">Activities</h4> <div class="flex flex-wrap gap-2"><!--[-->`);
													const each_array_1 = ensure_array_like(participant.history.activityCounts);
													for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
														let activity = each_array_1[$$index_1];
														Badge($$renderer, {
															variant: "outline",
															children: ($$renderer) => {
																$$renderer.push(`<!---->${escape_html(activity.activity)} <span class="ml-1 text-muted-foreground">× ${escape_html(activity.count)}</span>`);
															},
															$$slots: { default: true }
														});
													}
													$$renderer.push(`<!--]--></div></div>`);
												} else $$renderer.push("<!--[-1-->");
												$$renderer.push(`<!--]--> `);
												if (participant.user.notes) {
													$$renderer.push("<!--[0-->");
													Separator($$renderer, {});
													$$renderer.push(`<!----> <div><h4 class="mb-2 text-sm font-medium">Leader notes</h4> <p class="text-sm whitespace-pre-wrap text-muted-foreground">${escape_html(participant.user.notes)}</p></div>`);
												} else $$renderer.push("<!--[-1-->");
												$$renderer.push(`<!--]--> `);
												if (participant.signup.formData?.length) {
													$$renderer.push("<!--[0-->");
													Separator($$renderer, {});
													$$renderer.push(`<!----> <div><h4 class="mb-3 text-sm font-medium">Sign-up information</h4> <div class="grid gap-x-8 gap-y-3 sm:grid-cols-2"><!--[-->`);
													const each_array_2 = ensure_array_like(participant.signup.formData);
													for (let i = 0, $$length = each_array_2.length; i < $$length; i++) {
														let response = each_array_2[i];
														if (response) $$renderer.push(`<!--[0--><div class="min-w-0 text-sm"><div class="font-medium">${escape_html(response.label)}</div> <div class="mt-0.5 whitespace-pre-wrap text-muted-foreground">${escape_html(formatFormValue(response.value))}</div></div>`);
														else $$renderer.push("<!--[-1-->");
														$$renderer.push(`<!--]-->`);
													}
													$$renderer.push(`<!--]--></div></div>`);
												} else $$renderer.push("<!--[-1-->");
												$$renderer.push(`<!--]--></div>`);
											}
											DataTable($$renderer, {
												data: result.participants,
												columns: columns(),
												expandable: true,
												pageSize: 25,
												emptyMessage: "No participants match your filters.",
												expandedRow,
												$$slots: { expandedRow: true }
											});
										}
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
			$$renderer.push(` `);
			ParticipantsData($$renderer, { participants: data.current?.participants ?? [] });
			$$renderer.push(`<!---->`);
		});
		$$renderer.push(`<!--]--></div>`);
	});
}
//#endregion
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map