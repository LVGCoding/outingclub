import { Nt as attr, Pt as clsx, Ut as escape_html, a as bind_props, c as ensure_array_like, h as spread_props, l as head, m as slot, n as attr_style, o as derived, p as sanitize_props, r as attributes, t as attr_class, v as stringify, x as createContext } from "./server2.js";
import "./index-server2.js";
import { B as mergeProps, i as noop, n as Input, q as boxWith, t as Label } from "./label.js";
import { t as Button } from "./button.js";
import { n as cn, t as Swal2 } from "./utils.js";
import "./button2.js";
import { a as Select_item, i as Select_label, n as Select_value, o as Select_group, r as Select_trigger, s as Select_content, t as Select } from "./select.js";
import { n as FilePicker, t as Editor } from "./Editor.js";
import { l as updatePage, o as getPageById } from "./page.remote.js";
import { d as CONTEXT_MENU_TRIGGER_ATTR, n as useId, p as Portal } from "./scroll-lock.js";
import { f as Menu_item, g as MenuRootState, h as MenuMenuState, m as MenuContentState, p as ContextMenuTriggerState, t as Badge } from "./badge.js";
import { a as Floating_layer, i as getFloatingContentCSSVars, n as Popper_layer, r as Floating_layer_anchor, t as Popper_layer_force_mount } from "./popper-layer-force-mount.js";
import { t as Separator } from "./separator.js";
import { r as Grip_vertical, t as Switch } from "./switch.js";
import { t as Icon } from "./Icon2.js";
import { t as Grip_horizontal } from "./grip-horizontal.js";
import { t as ActionWrapper } from "./ActionWrapper.js";
import { a as Card_description, n as Card_title, o as Card_content, r as Card_header, s as Card_action, t as Card } from "./card.js";
import { t as LexicalRenderer } from "./LexicalRenderer.js";
import { i as invalidate } from "./navigation.js";
//#region node_modules/@thisux/sveltednd/dist/stores/dnd.svelte.js
var dndState = {
	isDragging: false,
	draggedItem: null,
	sourceContainer: "",
	targetContainer: null,
	targetElement: null,
	dropPosition: null,
	invalidDrop: false,
	dragInput: null,
	sourceContainerGroup: null
};
//#endregion
//#region node_modules/bits-ui/dist/bits/context-menu/components/context-menu.svelte
function Context_menu$1($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { open = false, dir = "ltr", onOpenChange = noop, onOpenChangeComplete = noop, children } = $$props;
		const root = MenuRootState.create({
			variant: boxWith(() => "context-menu"),
			dir: boxWith(() => dir),
			onClose: () => {
				open = false;
				onOpenChange?.(false);
			}
		});
		MenuMenuState.create({
			open: boxWith(() => open, (v) => {
				open = v;
				onOpenChange(v);
			}),
			onOpenChangeComplete: boxWith(() => onOpenChangeComplete)
		}, root);
		Floating_layer($$renderer, {
			children: ($$renderer) => {
				children?.($$renderer);
				$$renderer.push(`<!---->`);
			},
			$$slots: { default: true }
		});
		bind_props($$props, { open });
	});
}
//#endregion
//#region node_modules/bits-ui/dist/bits/context-menu/components/context-menu-content.svelte
function Context_menu_content$1($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { id = useId(), child, children, ref = null, loop = true, onInteractOutside = noop, onCloseAutoFocus = noop, onOpenAutoFocus = noop, preventScroll = true, side = "right", sideOffset = 2, align = "start", onEscapeKeydown = noop, forceMount = false, trapFocus = false, style, $$slots, $$events, ...restProps } = $$props;
		const contentState = MenuContentState.create({
			id: boxWith(() => id),
			loop: boxWith(() => loop),
			ref: boxWith(() => ref, (v) => ref = v),
			onCloseAutoFocus: boxWith(() => onCloseAutoFocus)
		});
		const mergedProps = derived(() => mergeProps(restProps, contentState.props, {
			side,
			sideOffset,
			align,
			onOpenAutoFocus,
			isValidEvent,
			trapFocus,
			loop,
			id,
			ref: contentState.opts.ref,
			preventScroll,
			onInteractOutside: handleInteractOutside,
			onEscapeKeydown: handleEscapeKeydown,
			shouldRender: contentState.shouldRender
		}));
		function handleInteractOutside(e) {
			onInteractOutside(e);
			if (e.defaultPrevented) return;
			if (e.target && e.target instanceof Element) {
				const subContentSelector = `[${contentState.parentMenu.root.getBitsAttr("sub-content")}]`;
				if (e.target.closest(subContentSelector)) return;
			}
			contentState.parentMenu.onClose();
		}
		function handleEscapeKeydown(e) {
			onEscapeKeydown(e);
			if (e.defaultPrevented) return;
			contentState.parentMenu.onClose();
		}
		function isValidEvent(e) {
			if ("button" in e && e.button === 2) {
				const target = e.target;
				if (!target) return false;
				return target.closest(`[${CONTEXT_MENU_TRIGGER_ATTR}]`) !== contentState.parentMenu.triggerNode;
			}
			return false;
		}
		if (forceMount) {
			$$renderer.push("<!--[0-->");
			{
				function popper($$renderer, { props, wrapperProps }) {
					const finalProps = mergeProps(props, { style: getFloatingContentCSSVars("context-menu") }, { style });
					if (child) {
						$$renderer.push("<!--[0-->");
						child($$renderer, {
							props: finalProps,
							wrapperProps,
							...contentState.snippetProps
						});
						$$renderer.push(`<!---->`);
					} else {
						$$renderer.push(`<!--[-1--><div${attributes({ ...wrapperProps })}><div${attributes({ ...finalProps })}>`);
						children?.($$renderer);
						$$renderer.push(`<!----></div></div>`);
					}
					$$renderer.push(`<!--]-->`);
				}
				Popper_layer_force_mount($$renderer, spread_props([
					mergedProps(),
					contentState.popperProps,
					{
						enabled: contentState.parentMenu.opts.open.current,
						popper,
						$$slots: { popper: true }
					}
				]));
			}
		} else if (!forceMount) {
			$$renderer.push("<!--[1-->");
			{
				function popper($$renderer, { props, wrapperProps }) {
					const finalProps = mergeProps(props, { style: getFloatingContentCSSVars("context-menu") }, { style });
					if (child) {
						$$renderer.push("<!--[0-->");
						child($$renderer, {
							props: finalProps,
							wrapperProps,
							...contentState.snippetProps
						});
						$$renderer.push(`<!---->`);
					} else {
						$$renderer.push(`<!--[-1--><div${attributes({ ...wrapperProps })}><div${attributes({ ...finalProps })}>`);
						children?.($$renderer);
						$$renderer.push(`<!----></div></div>`);
					}
					$$renderer.push(`<!--]-->`);
				}
				Popper_layer($$renderer, spread_props([
					mergedProps(),
					contentState.popperProps,
					{
						open: contentState.parentMenu.opts.open.current,
						popper,
						$$slots: { popper: true }
					}
				]));
			}
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
		bind_props($$props, { ref });
	});
}
//#endregion
//#region node_modules/bits-ui/dist/bits/context-menu/components/context-menu-trigger.svelte
function Context_menu_trigger$1($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { id = useId(), ref = null, child, children, disabled = false, $$slots, $$events, ...restProps } = $$props;
		const triggerState = ContextMenuTriggerState.create({
			id: boxWith(() => id),
			disabled: boxWith(() => disabled),
			ref: boxWith(() => ref, (v) => ref = v)
		});
		const mergedProps = derived(() => mergeProps(restProps, triggerState.props, { style: { pointerEvents: "auto" } }, {
			style: restProps.style,
			tabindex: restProps.tabindex
		}));
		if (Floating_layer_anchor) {
			$$renderer.push("<!--[-->");
			Floating_layer_anchor($$renderer, {
				id,
				virtualEl: triggerState.virtualElement,
				ref: triggerState.opts.ref,
				children: ($$renderer) => {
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
				},
				$$slots: { default: true }
			});
			$$renderer.push("<!--]-->");
		} else {
			$$renderer.push("<!--[!-->");
			$$renderer.push("<!--]-->");
		}
		bind_props($$props, { ref });
	});
}
//#endregion
//#region node_modules/lucide-svelte/dist/icons/save.svelte
function Save($$renderer, $$props) {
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
		{ name: "save" },
		$$sanitized_props,
		{
			/**
			* @component @name Save
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTUuMiAzYTIgMiAwIDAgMSAxLjQuNmwzLjggMy44YTIgMiAwIDAgMSAuNiAxLjRWMTlhMiAyIDAgMCAxLTIgMkg1YTIgMiAwIDAgMS0yLTJWNWEyIDIgMCAwIDEgMi0yeiIgLz4KICA8cGF0aCBkPSJNMTcgMjF2LTdhMSAxIDAgMCAwLTEtMUg4YTEgMSAwIDAgMC0xIDF2NyIgLz4KICA8cGF0aCBkPSJNNyAzdjRhMSAxIDAgMCAwIDEgMWg3IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/save
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [
				["path", { "d": "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" }],
				["path", { "d": "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" }],
				["path", { "d": "M7 3v4a1 1 0 0 0 1 1h7" }]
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
//#region src/lib/components/page/cardColors.ts
/**
* Card sidebar colors, taken from the old outing.org site so every card on the
* new site uses the same small palette.
*/
var CARD_COLORS = [
	{
		name: "Green",
		value: "#007700"
	},
	{
		name: "Blue",
		value: "#3366dd"
	},
	{
		name: "Light blue",
		value: "#5599dd"
	},
	{
		name: "Brown",
		value: "#a52a2a"
	},
	{
		name: "Orange",
		value: "#dd5500"
	}
];
var DEFAULT_CARD_COLOR = "#007700";
/** Sidebar for PDF cards (the old site's "large section" blue). */
var PDF_CARD_COLOR = "#3366dd";
/** Sidebar for bio cards (the old site's ".bio" blue). */
var BIO_CARD_COLOR = "#5599dd";
function parseHex(color) {
	const hex = color.trim().replace(/^#/, "");
	if (/^[0-9a-f]{3}$/i.test(hex)) return [
		0,
		1,
		2
	].map((i) => parseInt(hex[i] + hex[i], 16));
	if (/^[0-9a-f]{6}$/i.test(hex)) return [
		0,
		2,
		4
	].map((i) => parseInt(hex.slice(i, i + 2), 16));
	return null;
}
/**
* Map any stored color (older cards used a free color picker) to the closest
* palette color, so existing pages match without migrating saved content.
*/
function cardColor(color) {
	if (!color) return DEFAULT_CARD_COLOR;
	const exact = CARD_COLORS.find((c) => c.value === color.toLowerCase());
	if (exact) return exact.value;
	const rgb = parseHex(color);
	if (!rgb) return DEFAULT_CARD_COLOR;
	let best = DEFAULT_CARD_COLOR;
	let bestDistance = Infinity;
	for (const c of CARD_COLORS) {
		const [r, g, b] = parseHex(c.value);
		const rMean = (rgb[0] + r) / 2;
		const dr = rgb[0] - r;
		const dg = rgb[1] - g;
		const db = rgb[2] - b;
		const distance = (2 + rMean / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rMean) / 256) * db * db;
		if (distance < bestDistance) {
			bestDistance = distance;
			best = c.value;
		}
	}
	return best;
}
//#endregion
//#region src/lib/components/page/Bio.svelte
function Bio($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { bio = void 0, editMode, rowIndex, props } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (Card) {
				$$renderer.push("<!--[-->");
				Card($$renderer, spread_props([props, {
					class: "relative max-w-90 py-0",
					children: ($$renderer) => {
						if (editMode) {
							$$renderer.push("<!--[0-->");
							Grip_vertical($$renderer, { class: "drag-handle-item absolute top-1 left-1" });
						} else $$renderer.push("<!--[-1-->");
						$$renderer.push(`<!--]--> <div${attr_style(`border-color: ${stringify(BIO_CARD_COLOR)};`)} class="flex h-full w-full flex-col border-l-5 p-6">`);
						if (Card_header) {
							$$renderer.push("<!--[-->");
							Card_header($$renderer, {
								children: ($$renderer) => {
									if (Card_title) {
										$$renderer.push("<!--[-->");
										Card_title($$renderer, {
											children: ($$renderer) => {
												if (editMode) $$renderer.push(`<!--[0--><input title="title" class="rounded bg-card p-1" placeholder="title"${attr("value", bio.title)}/>`);
												else $$renderer.push(`<!--[-1-->${escape_html(bio.title)}`);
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
									Separator($$renderer, {});
									$$renderer.push(`<!---->`);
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
								children: ($$renderer) => {
									$$renderer.push(`<img class="w-full"${attr("src", bio.image)}${attr("alt", bio.title)}/> `);
									if (editMode) {
										$$renderer.push(`<!--[0-->Image: `);
										FilePicker($$renderer, {
											types: ["images"],
											placeholder: "bio image URL",
											get value() {
												return bio.image;
											},
											set value($$value) {
												bio.image = $$value;
												$$settled = false;
											}
										});
										$$renderer.push(`<!---->`);
									} else $$renderer.push("<!--[-1-->");
									$$renderer.push(`<!--]--> `);
									if (editMode) $$renderer.push(`<!--[0--><input title="name" class="rounded bg-card p-1" placeholder="name"${attr("value", bio.name)}/>`);
									else $$renderer.push(`<!--[-1-->${escape_html(bio.name)} <br/>`);
									$$renderer.push(`<!--]--> Email: `);
									if (editMode) $$renderer.push(`<!--[0--><input title="email" class="rounded bg-card p-1" placeholder="email"${attr("value", bio.email)}/>`);
									else $$renderer.push(`<!--[-1-->${escape_html(bio.email)} <br/>`);
									$$renderer.push(`<!--]--> Bio: `);
									if (editMode) {
										$$renderer.push("<!--[0-->");
										if (Card_description) {
											$$renderer.push("<!--[-->");
											Card_description($$renderer, {
												children: ($$renderer) => {
													Editor($$renderer, {
														editable: editMode,
														get content() {
															return bio.bio;
														},
														set content($$value) {
															bio.bio = $$value;
															$$settled = false;
														}
													});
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
										if (Card_description) {
											$$renderer.push("<!--[-->");
											Card_description($$renderer, {
												children: ($$renderer) => {
													LexicalRenderer($$renderer, { content: bio.bio });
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
						$$renderer.push(`</div>`);
					},
					$$slots: { default: true }
				}]));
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
		bind_props($$props, { bio });
	});
}
//#endregion
//#region src/lib/components/page/Card.svelte
function Card_1($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { card = void 0, editMode, rowIndex, props } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (Card) {
				$$renderer.push("<!--[-->");
				Card($$renderer, spread_props([props, {
					style: card.shrink ? "flex: 0 0 auto; min-width: " + card.minWidth + "rem; max-width: 100%;" : "flex: 1 1 300px;",
					class: cn("relative min-w-80 bg-card/95 p-0", {}),
					children: ($$renderer) => {
						if (editMode) {
							$$renderer.push("<!--[0-->");
							Grip_vertical($$renderer, { class: "drag-handle-item absolute top-1 left-1" });
						} else $$renderer.push("<!--[-1-->");
						$$renderer.push(`<!--]--> <div${attr_style(`border-color: ${stringify(cardColor(card.color))};`)} class="flex h-full w-full flex-col border-l-5 p-6">`);
						if (editMode || card.title || card.badge) {
							$$renderer.push("<!--[0-->");
							if (Card_header) {
								$$renderer.push("<!--[-->");
								Card_header($$renderer, {
									class: "",
									children: ($$renderer) => {
										if (Card_title) {
											$$renderer.push("<!--[-->");
											Card_title($$renderer, {
												children: ($$renderer) => {
													if (editMode) {
														$$renderer.push(`<!--[0--><input title="title" class="rounded bg-card p-1" placeholder="title"${attr("value", card.title)}/> <div class="flex items-center space-x-2">`);
														Switch($$renderer, {
															id: "shrink",
															get checked() {
																return card.shrink;
															},
															set checked($$value) {
																card.shrink = $$value;
																$$settled = false;
															}
														});
														$$renderer.push(`<!----> `);
														Label($$renderer, {
															for: "shrink",
															children: ($$renderer) => {
																$$renderer.push(`<!---->Shrink`);
															},
															$$slots: { default: true }
														});
														$$renderer.push(`<!----></div> `);
														if (card.shrink) $$renderer.push(`<!--[0--><input title="minWidth" class="rounded bg-card p-1" placeholder="minWidth"${attr("value", card.minWidth)}/>`);
														else $$renderer.push("<!--[-1-->");
														$$renderer.push(`<!--]-->`);
													} else $$renderer.push(`<!--[-1-->${escape_html(card.title)}`);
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
										if (card.badge || editMode) {
											$$renderer.push("<!--[0-->");
											if (Card_action) {
												$$renderer.push("<!--[-->");
												Card_action($$renderer, {
													children: ($$renderer) => {
														Badge($$renderer, {
															style: card.badge ? "background-color: rgb(51, 102, 51);" : "background-color: transparent",
															class: "mb-1 h-auto rounded px-5 text-lg text-white",
															children: ($$renderer) => {
																if (editMode) $$renderer.push(`<!--[0--><input title="Badge" size="1" class="w-auto rounded border bg-transparent p-1" placeholder="Badge"${attr("value", card.badge)}/>`);
																else if (card.badge) $$renderer.push(`<!--[1-->${escape_html(card.badge)}`);
																else $$renderer.push("<!--[-1-->");
																$$renderer.push(`<!--]-->`);
															},
															$$slots: { default: true }
														});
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
						} else $$renderer.push("<!--[-1-->");
						$$renderer.push(`<!--]--> `);
						if (Card_content) {
							$$renderer.push("<!--[-->");
							Card_content($$renderer, {
								children: ($$renderer) => {
									if (editMode || card.title || card.badge) {
										$$renderer.push("<!--[0-->");
										Separator($$renderer, {});
									} else $$renderer.push("<!--[-1-->");
									$$renderer.push(`<!--]--> `);
									if (editMode) {
										$$renderer.push(`<!--[0--><fieldset class="flex flex-wrap items-center gap-2"><legend class="contents text-sm">Side Color:</legend> <!--[-->`);
										const each_array = ensure_array_like(CARD_COLORS);
										for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
											let c = each_array[$$index];
											$$renderer.push(`<label${attr("title", c.name)} class="size-7 cursor-pointer rounded-full border-2 border-transparent has-checked:border-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring"${attr_style(`background-color: ${stringify(c.value)};`)}><input type="radio" class="sr-only"${attr("name", `card-color-${stringify(card.id)}`)}${attr("value", c.value)}${attr("aria-label", c.name)}${attr("checked", cardColor(card.color) === c.value, true)}/></label>`);
										}
										$$renderer.push(`<!--]--></fieldset> `);
										Editor($$renderer, {
											editable: editMode,
											get content() {
												return card.content;
											},
											set content($$value) {
												card.content = $$value;
												$$settled = false;
											}
										});
										$$renderer.push(`<!---->`);
									} else {
										$$renderer.push("<!--[-1-->");
										LexicalRenderer($$renderer, { content: card.content });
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
						$$renderer.push(`</div>`);
					},
					$$slots: { default: true }
				}]));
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
		bind_props($$props, { card });
	});
}
//#endregion
//#region src/lib/components/page/ImageLink.svelte
function ImageLink($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { img = void 0, editMode, rowIndex, props } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (editMode) {
				$$renderer.push(`<!--[0--><div${attributes({
					...props,
					class: "relative"
				})}>`);
				if (editMode) {
					$$renderer.push("<!--[0-->");
					Grip_vertical($$renderer, { class: "drag-handle-item absolute top-1 left-1 bg-black" });
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> <a class="flex justify-center"${attr("href", img.href || void 0)}${attr("target", img.href ? "_blank" : void 0)}><img${attr("src", img.url)}${attr("alt", img.url)}/></a> <div class="flex items-center gap-2">`);
				Label($$renderer, {
					class: "shrink-0",
					children: ($$renderer) => {
						$$renderer.push(`<!---->Image:`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> `);
				FilePicker($$renderer, {
					types: ["images", "backgrounds"],
					get value() {
						return img.url;
					},
					set value($$value) {
						img.url = $$value;
						$$settled = false;
					}
				});
				$$renderer.push(`<!----></div> `);
				Label($$renderer, {
					children: ($$renderer) => {
						$$renderer.push(`<!---->Link url: `);
						Input($$renderer, {
							get value() {
								return img.href;
							},
							set value($$value) {
								img.href = $$value;
								$$settled = false;
							}
						});
						$$renderer.push(`<!---->`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----></div>`);
			} else $$renderer.push(`<!--[-1--><a class="flex justify-center"${attr("href", img.href || void 0)}${attr("target", img.href ? "_blank" : void 0)}><img${attr("src", img.url)}${attr("alt", img.url)}/></a>`);
			$$renderer.push(`<!--]-->`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
		bind_props($$props, { img });
	});
}
//#endregion
//#region src/lib/components/page/Pdf.svelte
function Pdf($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { pdf = void 0, editMode, rowIndex, props } = $$props;
		let expanded = false;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (Card) {
				$$renderer.push("<!--[-->");
				Card($$renderer, spread_props([props, {
					class: "relative flex-1 p-0",
					children: ($$renderer) => {
						if (editMode) {
							$$renderer.push("<!--[0-->");
							Grip_vertical($$renderer, { class: "drag-handle-item absolute top-1 left-1" });
						} else $$renderer.push("<!--[-1-->");
						$$renderer.push(`<!--]--> <div${attr_style(`border-color: ${stringify(PDF_CARD_COLOR)};`)} class="expand flex h-full w-full flex-col border-l-5 p-6 svelte-9lq5v6">`);
						if (Card_header) {
							$$renderer.push("<!--[-->");
							Card_header($$renderer, {
								class: "text-2xl",
								children: ($$renderer) => {
									if (Card_title) {
										$$renderer.push("<!--[-->");
										Card_title($$renderer, {
											children: ($$renderer) => {
												if (editMode) $$renderer.push(`<!--[0--><input title="title" class="rounded bg-card p-1" placeholder="title"${attr("value", pdf.title)}/>`);
												else $$renderer.push(`<!--[-1-->${escape_html(pdf.title)}`);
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
									if (Card_action) {
										$$renderer.push("<!--[-->");
										Card_action($$renderer, {
											children: ($$renderer) => {
												Button($$renderer, {
													variant: "secondary",
													onclick: () => expanded = !expanded,
													children: ($$renderer) => {
														$$renderer.push(`<!---->Expand/Collapse`);
													},
													$$slots: { default: true }
												});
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
								class: "expand",
								children: ($$renderer) => {
									if (editMode) {
										$$renderer.push(`<!--[0--><div class="flex items-center gap-2">PDF: `);
										FilePicker($$renderer, {
											types: ["pdfs"],
											placeholder: "PDF URL",
											get value() {
												return pdf.url;
											},
											set value($$value) {
												pdf.url = $$value;
												$$settled = false;
											}
										});
										$$renderer.push(`<!----></div>`);
									} else $$renderer.push("<!--[-1-->");
									$$renderer.push(`<!--]--> <a class="text-xl text-blue-500"${attr("href", pdf.url)} target="_blank">Download PDF</a> <iframe${attr_style(`max-height: ${stringify(expanded ? "1000px" : 0)};`)} class="expand h-250 svelte-9lq5v6"${attr("title", pdf.title)}${attr("src", pdf.url)}></iframe>`);
								},
								$$slots: { default: true }
							});
							$$renderer.push("<!--]-->");
						} else {
							$$renderer.push("<!--[!-->");
							$$renderer.push("<!--]-->");
						}
						$$renderer.push(`</div>`);
					},
					$$slots: { default: true }
				}]));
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
		bind_props($$props, { pdf });
	});
}
//#endregion
//#region src/lib/components/page/context.ts
var [getPageStuff, setPageStuff] = createContext();
//#endregion
//#region src/lib/components/ui/context-menu/context-menu-portal.svelte
function Context_menu_portal($$renderer, $$props) {
	let { $$slots, $$events, ...restProps } = $$props;
	if (Portal) {
		$$renderer.push("<!--[-->");
		Portal($$renderer, spread_props([restProps]));
		$$renderer.push("<!--]-->");
	} else {
		$$renderer.push("<!--[!-->");
		$$renderer.push("<!--]-->");
	}
}
//#endregion
//#region src/lib/components/ui/context-menu/context-menu-content.svelte
function Context_menu_content($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { ref = null, portalProps, class: className, $$slots, $$events, ...restProps } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			Context_menu_portal($$renderer, spread_props([portalProps, {
				children: ($$renderer) => {
					if (Context_menu_content$1) {
						$$renderer.push("<!--[-->");
						Context_menu_content$1($$renderer, spread_props([
							{
								"data-slot": "context-menu-content",
								class: cn("data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-foreground/10 bg-popover text-popover-foreground min-w-36 rounded-md p-1 shadow-md ring-1 duration-100 z-50 max-h-(--bits-context-menu-content-available-height) origin-(--bits-context-menu-content-transform-origin) overflow-x-hidden overflow-y-auto", className)
							},
							restProps,
							{
								get ref() {
									return ref;
								},
								set ref($$value) {
									ref = $$value;
									$$settled = false;
								}
							}
						]));
						$$renderer.push("<!--]-->");
					} else {
						$$renderer.push("<!--[!-->");
						$$renderer.push("<!--]-->");
					}
				},
				$$slots: { default: true }
			}]));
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
//#region src/lib/components/ui/context-menu/context-menu-item.svelte
function Context_menu_item($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { ref = null, class: className, inset, variant = "default", $$slots, $$events, ...restProps } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (Menu_item) {
				$$renderer.push("<!--[-->");
				Menu_item($$renderer, spread_props([
					{
						"data-slot": "context-menu-item",
						"data-inset": inset,
						"data-variant": variant,
						class: cn("focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:text-destructive focus:*:[svg]:text-accent-foreground gap-2 rounded-sm px-2 py-1.5 text-sm data-inset:pl-8 [&_svg:not([class*='size-'])]:size-4 group/context-menu-item relative flex cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0", className)
					},
					restProps,
					{
						get ref() {
							return ref;
						},
						set ref($$value) {
							ref = $$value;
							$$settled = false;
						}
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
//#region src/lib/components/ui/context-menu/context-menu-trigger.svelte
function Context_menu_trigger($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { ref = null, class: className, $$slots, $$events, ...restProps } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (Context_menu_trigger$1) {
				$$renderer.push("<!--[-->");
				Context_menu_trigger$1($$renderer, spread_props([
					{
						"data-slot": "context-menu-trigger",
						class: cn("select-none", className)
					},
					restProps,
					{
						get ref() {
							return ref;
						},
						set ref($$value) {
							ref = $$value;
							$$settled = false;
						}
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
//#region src/lib/components/ui/context-menu/context-menu.svelte
function Context_menu($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { open = false, $$slots, $$events, ...restProps } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (Context_menu$1) {
				$$renderer.push("<!--[-->");
				Context_menu$1($$renderer, spread_props([restProps, {
					get open() {
						return open;
					},
					set open($$value) {
						open = $$value;
						$$settled = false;
					}
				}]));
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
		bind_props($$props, { open });
	});
}
//#endregion
//#region src/lib/components/page/CoolButton.svelte
function CoolButton($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { coolButton = void 0, editMode, rowIndex, props } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (editMode) {
				$$renderer.push(`<!--[0--><div${attributes({
					...props,
					class: "relative"
				}, "svelte-1yr6ndd")}>`);
				if (editMode) {
					$$renderer.push("<!--[0-->");
					Grip_vertical($$renderer, { class: "drag-handle-item absolute top-1 left-1 bg-black" });
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> `);
				Button($$renderer, {
					class: "relative z-0 p-8 pr-12 text-2xl",
					variant: "secondary",
					href: coolButton.href || void 0,
					children: ($$renderer) => {
						$$renderer.push(`<img class="absolute top-0 right-0 -z-1 w-full"${attr("src", coolButton.img)}${attr("alt", coolButton.img)}/> ${escape_html(coolButton.text)}`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> `);
				Label($$renderer, {
					children: ($$renderer) => {
						$$renderer.push(`<!---->Button Text: `);
						Input($$renderer, {
							get value() {
								return coolButton.text;
							},
							set value($$value) {
								coolButton.text = $$value;
								$$settled = false;
							}
						});
						$$renderer.push(`<!---->`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> `);
				Label($$renderer, {
					children: ($$renderer) => {
						$$renderer.push(`<!---->Image url: `);
						Input($$renderer, {
							get value() {
								return coolButton.img;
							},
							set value($$value) {
								coolButton.img = $$value;
								$$settled = false;
							}
						});
						$$renderer.push(`<!---->`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> `);
				Label($$renderer, {
					children: ($$renderer) => {
						$$renderer.push(`<!---->Link url: `);
						Input($$renderer, {
							get value() {
								return coolButton.href;
							},
							set value($$value) {
								coolButton.href = $$value;
								$$settled = false;
							}
						});
						$$renderer.push(`<!---->`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----></div>`);
			} else {
				$$renderer.push("<!--[-1-->");
				Button($$renderer, {
					class: "p-4",
					variant: "secondary",
					href: coolButton.href || void 0,
					children: ($$renderer) => {
						$$renderer.push(`<!---->${escape_html(coolButton.text)} <img${attr("src", coolButton.img)}${attr("alt", coolButton.img)}/>`);
					},
					$$slots: { default: true }
				});
			}
			$$renderer.push(`<!--]-->`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
		bind_props($$props, { coolButton });
	});
}
//#endregion
//#region src/lib/components/page/Video.svelte
function Video($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { video = void 0, editMode, rowIndex, props } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (editMode) {
				$$renderer.push("<!--[0-->");
				if (Card) {
					$$renderer.push("<!--[-->");
					Card($$renderer, spread_props([props, {
						class: "relative ",
						style: "flex: 1 1 300px;",
						children: ($$renderer) => {
							if (editMode) {
								$$renderer.push("<!--[0-->");
								Grip_vertical($$renderer, { class: "drag-handle-item absolute top-1 left-1 bg-black" });
							} else $$renderer.push("<!--[-1-->");
							$$renderer.push(`<!--]-->`);
							if (Card_header) {
								$$renderer.push("<!--[-->");
								Card_header($$renderer, {
									children: ($$renderer) => {
										if (Card_title) {
											$$renderer.push("<!--[-->");
											Card_title($$renderer, {
												children: ($$renderer) => {
													Label($$renderer, {
														children: ($$renderer) => {
															$$renderer.push(`<!---->Title: `);
															Input($$renderer, {
																get value() {
																	return video.title;
																},
																set value($$value) {
																	video.title = $$value;
																	$$settled = false;
																}
															});
															$$renderer.push(`<!---->`);
														},
														$$slots: { default: true }
													});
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
									children: ($$renderer) => {
										$$renderer.push(`<!---->`);
										$$renderer.push(`<video controls=""><source${attr("src", video.src)}/> Download the <a${attr("href", video.src)}>Video</a></video>`);
										$$renderer.push(`<!----> `);
										Label($$renderer, {
											children: ($$renderer) => {
												$$renderer.push(`<!---->Video url: `);
												Input($$renderer, {
													get value() {
														return video.src;
													},
													set value($$value) {
														video.src = $$value;
														$$settled = false;
													}
												});
												$$renderer.push(`<!---->`);
											},
											$$slots: { default: true }
										});
										$$renderer.push(`<!---->`);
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
					}]));
					$$renderer.push("<!--]-->");
				} else {
					$$renderer.push("<!--[!-->");
					$$renderer.push("<!--]-->");
				}
			} else {
				$$renderer.push("<!--[-1-->");
				if (Card) {
					$$renderer.push("<!--[-->");
					Card($$renderer, {
						children: ($$renderer) => {
							if (Card_header) {
								$$renderer.push("<!--[-->");
								Card_header($$renderer, {
									children: ($$renderer) => {
										if (Card_title) {
											$$renderer.push("<!--[-->");
											Card_title($$renderer, {
												children: ($$renderer) => {
													$$renderer.push(`<!---->${escape_html(video.title)}`);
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
									children: ($$renderer) => {
										$$renderer.push(`<video controls="" width="250"><source${attr("src", video.src)}/> Download the <a${attr("href", video.src)}>Video</a></video>`);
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
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
		bind_props($$props, { video });
	});
}
//#endregion
//#region src/lib/components/page/Row.svelte
function Row($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { row = void 0, editMode, page, index } = $$props;
		let meDragging = derived(() => dndState.draggedItem.id === row.id && dndState.draggedItem.type === "row");
		let pageStuff = getPageStuff();
		function moveCol($$renderer, { i }) {
			$$renderer.push(`<div${attr_class(clsx(cn("mx-1 inline-block w-5 rounded", {
				draggingHappening: dndState.isDragging && !meDragging(),
				"adding-row": pageStuff.adding
			})))}></div>`);
		}
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<div role="row"${attr("tabindex", index)} style="row-gap: 1.5rem;"${attr_class(clsx(cn("relative flex flex-wrap justify-center ", {
				"rounded border-4 bg-card/10 pt-8": editMode,
				"bg-card": dndState.isDragging && meDragging(),
				"gap-6": !editMode
			})))}>`);
			if (editMode) {
				$$renderer.push("<!--[0-->");
				Grip_horizontal($$renderer, { class: "drag-handle absolute top-1 left-[50%] translate-x-[-50%] rounded bg-card" });
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (editMode) {
				$$renderer.push("<!--[0-->");
				moveCol($$renderer, { i: 0 });
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <!--[-->`);
			const each_array = ensure_array_like(row.columns);
			for (let i = 0, $$length = each_array.length; i < $$length; i++) {
				let item = each_array[i];
				if (Context_menu) {
					$$renderer.push("<!--[-->");
					Context_menu($$renderer, {
						children: ($$renderer) => {
							{
								function child($$renderer, { props }) {
									if (editMode) {
										$$renderer.push("<!--[0-->");
										if (item.type === "row") $$renderer.push(`<!--[0-->Error Cant have row in row`);
										else if (item.type === "bio") {
											$$renderer.push("<!--[1-->");
											Bio($$renderer, {
												props,
												rowIndex: index,
												editMode,
												get bio() {
													return row.columns[i];
												},
												set bio($$value) {
													row.columns[i] = $$value;
													$$settled = false;
												}
											});
										} else if (item.type === "card") {
											$$renderer.push("<!--[2-->");
											Card_1($$renderer, {
												props,
												rowIndex: index,
												editMode,
												get card() {
													return row.columns[i];
												},
												set card($$value) {
													row.columns[i] = $$value;
													$$settled = false;
												}
											});
										} else if (item.type === "image") {
											$$renderer.push("<!--[3-->");
											ImageLink($$renderer, {
												props,
												rowIndex: index,
												editMode,
												get img() {
													return row.columns[i];
												},
												set img($$value) {
													row.columns[i] = $$value;
													$$settled = false;
												}
											});
										} else if (item.type === "pdf") {
											$$renderer.push("<!--[4-->");
											Pdf($$renderer, {
												props,
												rowIndex: index,
												editMode,
												get pdf() {
													return row.columns[i];
												},
												set pdf($$value) {
													row.columns[i] = $$value;
													$$settled = false;
												}
											});
										} else if (item.type === "cool-button") {
											$$renderer.push("<!--[5-->");
											CoolButton($$renderer, {
												props,
												rowIndex: index,
												editMode,
												get coolButton() {
													return row.columns[i];
												},
												set coolButton($$value) {
													row.columns[i] = $$value;
													$$settled = false;
												}
											});
										} else if (item.type === "video") {
											$$renderer.push("<!--[6-->");
											Video($$renderer, {
												props,
												rowIndex: index,
												editMode,
												get video() {
													return row.columns[i];
												},
												set video($$value) {
													row.columns[i] = $$value;
													$$settled = false;
												}
											});
										} else $$renderer.push("<!--[-1-->");
										$$renderer.push(`<!--]-->`);
									} else {
										$$renderer.push("<!--[-1-->");
										if (item.type === "row") $$renderer.push(`<!--[0-->Error Cant have row in row`);
										else if (item.type === "bio") {
											$$renderer.push("<!--[1-->");
											Bio($$renderer, {
												props,
												rowIndex: index,
												editMode,
												bio: row.columns[i]
											});
										} else if (item.type === "card") {
											$$renderer.push("<!--[2-->");
											Card_1($$renderer, {
												props,
												rowIndex: index,
												editMode,
												card: row.columns[i]
											});
										} else if (item.type === "image") {
											$$renderer.push("<!--[3-->");
											ImageLink($$renderer, {
												props,
												rowIndex: index,
												editMode,
												img: row.columns[i]
											});
										} else if (item.type === "pdf") {
											$$renderer.push("<!--[4-->");
											Pdf($$renderer, {
												props,
												rowIndex: index,
												editMode,
												pdf: row.columns[i]
											});
										} else if (item.type === "cool-button") {
											$$renderer.push("<!--[5-->");
											CoolButton($$renderer, {
												props,
												rowIndex: index,
												editMode,
												coolButton: row.columns[i]
											});
										} else if (item.type === "video") {
											$$renderer.push("<!--[6-->");
											Video($$renderer, {
												props,
												rowIndex: index,
												editMode,
												get video() {
													return row.columns[i];
												},
												set video($$value) {
													row.columns[i] = $$value;
													$$settled = false;
												}
											});
										} else $$renderer.push("<!--[-1-->");
										$$renderer.push(`<!--]-->`);
									}
									$$renderer.push(`<!--]-->`);
								}
								if (Context_menu_trigger) {
									$$renderer.push("<!--[-->");
									Context_menu_trigger($$renderer, {
										disabled: !editMode,
										child,
										$$slots: { child: true }
									});
									$$renderer.push("<!--]-->");
								} else {
									$$renderer.push("<!--[!-->");
									$$renderer.push("<!--]-->");
								}
							}
							$$renderer.push(` `);
							if (Context_menu_content) {
								$$renderer.push("<!--[-->");
								Context_menu_content($$renderer, {
									children: ($$renderer) => {
										if (Context_menu_item) {
											$$renderer.push("<!--[-->");
											Context_menu_item($$renderer, {
												onclick: () => {
													navigator.clipboard.writeText(JSON.stringify(item));
												},
												children: ($$renderer) => {
													$$renderer.push(`<!---->Copy`);
												},
												$$slots: { default: true }
											});
											$$renderer.push("<!--]-->");
										} else {
											$$renderer.push("<!--[!-->");
											$$renderer.push("<!--]-->");
										}
										$$renderer.push(` `);
										if (Context_menu_item) {
											$$renderer.push("<!--[-->");
											Context_menu_item($$renderer, {
												onclick: async () => {
													const item = await navigator.clipboard.readText().then((text) => JSON.parse(text));
													if (![
														"card",
														"bio",
														"image",
														"pdf",
														"cool-button"
													].includes(item.type)) return;
													row.columns.splice(i, 0, item);
												},
												children: ($$renderer) => {
													$$renderer.push(`<!---->Paste Left`);
												},
												$$slots: { default: true }
											});
											$$renderer.push("<!--]-->");
										} else {
											$$renderer.push("<!--[!-->");
											$$renderer.push("<!--]-->");
										}
										$$renderer.push(` `);
										if (Context_menu_item) {
											$$renderer.push("<!--[-->");
											Context_menu_item($$renderer, {
												onclick: async () => {
													const item = await navigator.clipboard.readText().then((text) => JSON.parse(text));
													if (![
														"card",
														"bio",
														"image",
														"pdf",
														"cool-button"
													].includes(item.type)) return;
													row.columns.splice(i + 1, 0, item);
												},
												children: ($$renderer) => {
													$$renderer.push(`<!---->Paste Right`);
												},
												$$slots: { default: true }
											});
											$$renderer.push("<!--]-->");
										} else {
											$$renderer.push("<!--[!-->");
											$$renderer.push("<!--]-->");
										}
										$$renderer.push(` `);
										if (Context_menu_item) {
											$$renderer.push("<!--[-->");
											Context_menu_item($$renderer, {
												onclick: async () => {
													const item = await navigator.clipboard.readText().then((text) => JSON.parse(text));
													if (![
														"card",
														"bio",
														"image",
														"pdf",
														"cool-button"
													].includes(item.type)) return;
													page.splice(index, 0, {
														id: Math.random(),
														type: "row",
														columns: [item]
													});
												},
												children: ($$renderer) => {
													$$renderer.push(`<!---->Paste Above`);
												},
												$$slots: { default: true }
											});
											$$renderer.push("<!--]-->");
										} else {
											$$renderer.push("<!--[!-->");
											$$renderer.push("<!--]-->");
										}
										$$renderer.push(` `);
										if (Context_menu_item) {
											$$renderer.push("<!--[-->");
											Context_menu_item($$renderer, {
												onclick: async () => {
													const item = await navigator.clipboard.readText().then((text) => JSON.parse(text));
													if (![
														"card",
														"bio",
														"image",
														"pdf",
														"cool-button"
													].includes(item.type)) return;
													page.splice(index + 1, 0, {
														id: Math.random(),
														type: "row",
														columns: [item]
													});
												},
												children: ($$renderer) => {
													$$renderer.push(`<!---->Paste Below`);
												},
												$$slots: { default: true }
											});
											$$renderer.push("<!--]-->");
										} else {
											$$renderer.push("<!--[!-->");
											$$renderer.push("<!--]-->");
										}
										$$renderer.push(` `);
										if (Context_menu_item) {
											$$renderer.push("<!--[-->");
											Context_menu_item($$renderer, {
												onclick: async () => {
													if ((await Swal2.fire({
														icon: "warning",
														title: "Are you sure you want to delete this card?",
														showCloseButton: true,
														showCancelButton: true
													})).isConfirmed) {
														if (pageStuff.content[index].columns.length === 1) pageStuff.content.splice(index, 1);
														else {
															let column = row.columns.findIndex((e) => e.id === item.id);
															row.columns.splice(column, 1);
														}
													}
												},
												children: ($$renderer) => {
													$$renderer.push(`<!---->Delete`);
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
				if (editMode) {
					$$renderer.push("<!--[0-->");
					moveCol($$renderer, { i: i + 1 });
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]-->`);
			}
			$$renderer.push(`<!--]--></div>`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
		bind_props($$props, { row });
	});
}
//#endregion
//#region src/lib/components/page/Page.svelte
var optionsTab = [
	{
		value: "home",
		label: "Home"
	},
	{
		value: "activity",
		label: "Activities"
	},
	{
		value: "club",
		label: "Club"
	}
];
var optionsElements = [
	{
		value: "card",
		label: "Card"
	},
	{
		value: "image",
		label: "Image"
	},
	{
		value: "pdf",
		label: "PDF"
	},
	{
		value: "bio",
		label: "Bio"
	},
	{
		value: "video",
		label: "Video"
	}
];
function Page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { content = void 0, editMode = false, title = void 0, path = "", type = void 0, id = void 0 } = $$props;
		let pageStuff = {
			adding: false,
			creatingItem: null,
			content
		};
		let lastElement = "card";
		setPageStuff(pageStuff);
		function setCurrentElement(type) {
			pageStuff.adding = true;
			lastElement = type;
			if (type === "card") pageStuff.creatingItem = {
				type: "card",
				id: Math.random(),
				title: "",
				color: DEFAULT_CARD_COLOR,
				badge: "",
				content: "",
				shrink: false,
				minWidth: 0
			};
			else if (type === "image") pageStuff.creatingItem = {
				type: "image",
				id: Math.random(),
				url: "",
				href: ""
			};
			else if (type === "cool-button") pageStuff.creatingItem = {
				type: "cool-button",
				id: Math.random(),
				img: "",
				text: "",
				href: ""
			};
			else if (type === "pdf") pageStuff.creatingItem = {
				type: "pdf",
				id: Math.random(),
				url: "",
				title: ""
			};
			else if (type === "bio") pageStuff.creatingItem = {
				type: "bio",
				id: Math.random(),
				title: "",
				image: "",
				name: "",
				email: "",
				bio: ""
			};
			else if (type === "video") pageStuff.creatingItem = {
				type: "video",
				id: Math.random(),
				title: "",
				src: ""
			};
		}
		function moveRow($$renderer, { i }) {
			$$renderer.push(`<div${attr_class(clsx(cn("my-1 h-5 rounded", {
				draggingHappening: dndState.isDragging,
				"adding-row": pageStuff.adding
			})), "svelte-ju8k7f")}></div>`);
		}
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			head("ju8k7f", $$renderer, ($$renderer) => {
				$$renderer.title(($$renderer) => {
					$$renderer.push(`<title>${escape_html(title)}</title>`);
				});
			});
			if (editMode) {
				$$renderer.push(`<!--[0--><h1 class="flex flex-col items-center justify-center gap-1 text-2xl font-bold"><label>Title: <input class="rounded bg-card p-1 text-2xl" placeholder="title"${attr("value", title)}/></label> <label>Path: <input class="rounded bg-card p-1 text-2xl" placeholder="path"${attr("value", path)}/></label> <label class="flex gap-1">Category: `);
				if (Select) {
					$$renderer.push("<!--[-->");
					Select($$renderer, {
						type: "single",
						items: optionsTab,
						get value() {
							return type;
						},
						set value($$value) {
							type = $$value;
							$$settled = false;
						},
						children: ($$renderer) => {
							if (Select_trigger) {
								$$renderer.push("<!--[-->");
								Select_trigger($$renderer, {
									class: "w-45",
									children: ($$renderer) => {
										if (Select_value) {
											$$renderer.push("<!--[-->");
											Select_value($$renderer, { placeholder: "Select a type" });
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
										if (Select_group) {
											$$renderer.push("<!--[-->");
											Select_group($$renderer, {
												children: ($$renderer) => {
													if (Select_label) {
														$$renderer.push("<!--[-->");
														Select_label($$renderer, {
															children: ($$renderer) => {
																$$renderer.push(`<!---->Select a type`);
															},
															$$slots: { default: true }
														});
														$$renderer.push("<!--]-->");
													} else {
														$$renderer.push("<!--[!-->");
														$$renderer.push("<!--]-->");
													}
													$$renderer.push(` <!--[-->`);
													const each_array = ensure_array_like(optionsTab);
													for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
														let type = each_array[$$index];
														if (Select_item) {
															$$renderer.push("<!--[-->");
															Select_item($$renderer, {
																value: type.value,
																label: type.label,
																children: ($$renderer) => {
																	$$renderer.push(`<!---->${escape_html(type.label)}`);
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
						},
						$$slots: { default: true }
					});
					$$renderer.push("<!--]-->");
				} else {
					$$renderer.push("<!--[!-->");
					$$renderer.push("<!--]-->");
				}
				$$renderer.push(`</label> `);
				Button($$renderer, {
					onclick: async (e) => {
						if (e.shiftKey) setCurrentElement(lastElement);
						else {
							let res = await Swal2.fire({
								title: "Element Type",
								input: "select",
								confirmButtonText: "Add Element",
								showCancelButton: true,
								showCloseButton: true,
								inputOptions: { ...optionsElements?.reduce((acc, option) => ({
									...acc,
									[option.value]: option.label
								}), {}) }
							});
							if (res.isConfirmed) setCurrentElement(res.value);
						}
					},
					children: ($$renderer) => {
						$$renderer.push(`<!---->Add Element`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> `);
				{
					function children($$renderer, { props, spinnerIcon }) {
						Button($$renderer, spread_props([props, {
							children: ($$renderer) => {
								Save($$renderer, {});
								$$renderer.push(`<!----> Save `);
								spinnerIcon($$renderer);
								$$renderer.push(`<!---->`);
							},
							$$slots: { default: true }
						}]));
					}
					ActionWrapper($$renderer, {
						onclick: async () => {
							if (!id) return;
							await updatePage({
								content,
								title,
								path: path ?? "",
								type,
								id
							});
							await getPageById({ id }).refresh();
							await invalidate("app:paths");
						},
						children,
						$$slots: { default: true }
					});
				}
				$$renderer.push(`<!----></h1>`);
			} else $$renderer.push(`<!--[-1--><h1 class="flex items-center justify-center text-4xl font-light text-shadow-md">${escape_html(title)}</h1>`);
			$$renderer.push(`<!--]--> `);
			Separator($$renderer, {});
			$$renderer.push(`<!----> <div class="container svelte-ju8k7f">`);
			moveRow($$renderer, { i: 0 });
			$$renderer.push(`<!----> <!--[-->`);
			const each_array_1 = ensure_array_like(content);
			for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
				let item = each_array_1[i];
				if (item.type === "row") {
					$$renderer.push("<!--[0-->");
					if (editMode) {
						$$renderer.push("<!--[0-->");
						Row($$renderer, {
							index: i,
							page: content,
							editMode,
							get row() {
								return content[i];
							},
							set row($$value) {
								content[i] = $$value;
								$$settled = false;
							}
						});
					} else {
						$$renderer.push("<!--[-1-->");
						Row($$renderer, {
							index: i,
							editMode: false,
							page: content,
							row: content[i]
						});
					}
					$$renderer.push(`<!--]-->`);
				} else $$renderer.push(`<!--[-1-->ERROR: unknown type ${escape_html(item.type)}`);
				$$renderer.push(`<!--]--> `);
				moveRow($$renderer, { i: i + 1 });
				$$renderer.push(`<!---->`);
			}
			$$renderer.push(`<!--]--></div>`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
		bind_props($$props, {
			content,
			title,
			path,
			type,
			id
		});
	});
}
//#endregion
export { Page as t };

//# sourceMappingURL=Page.js.map