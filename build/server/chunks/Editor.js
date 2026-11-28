import { C as getContext, Pt as clsx, T as setContext, _ as store_set, a as bind_props, c as ensure_array_like, g as store_get, h as spread_props, m as slot, n as attr_style, o as derived, p as sanitize_props, r as attributes, t as attr_class, v as stringify, y as unsubscribe_stores } from "./server2.js";
import "./index-server.js";
import { n as onDestroy } from "./index-server2.js";
import { et as writable, n as Input, t as Label } from "./label.js";
import { n as buttonVariants, t as Button } from "./button.js";
import { n as cn } from "./utils.js";
import "./button2.js";
import { t as Chevron_down$1 } from "./chevron-down.js";
import { $ as ListPlugin, B as St, C as Divider, D as TablePlugin, E as OnChangePlugin, F as N, G as it, H as Ye, I as w, J as ot, K as kt, L as Ae, M as AutoLinkPlugin, N as insertTable, O as ColumnLayoutPlugin, P as LayoutItemNode, Q as HorizontalRuleNode, R as Ee, S as ItalicButton, T as BlockFormatDropDown, U as Ze, V as We, W as at, X as ContentEditable, Y as vt, Z as HorizontalRulePlugin, _ as InsertDropDown, a as Composer, at as getActiveEditor, b as StrikethroughButton, c as InsertLink_1, d as NumberDropDrownItem, dt as Nr, et as le, f as BulletDropDrownItem, g as FontFamilyDropDown, h as FontSizeDropDown, ht as jr, i as ButtonLinkNode, it as Pt, j as LinkPlugin, k as LayoutContainerNode, l as InsertHRDropDownItem, lt as U, m as ParagraphDropDownItem, mt as Xr, n as ColumnLayoutNode, nt as HistoryPlugin, o as InsertColumnsDialog, ot as getEditor, p as HeadingDropDownItem, pt as Rn, q as mn, r as ImageNode, rt as RichTextPlugin, s as InsertColumnLayoutDropDownItem, t as $createColumnLayoutNode, tt as ne, u as StateStoreRichTextUpdator, ut as Lo, v as DropDownAlign, w as BoldButton, x as UnderlineButton, y as FormatCodeButton, z as Lt } from "./ColumnLayoutNode.js";
import { a as Dialog_footer, c as Dialog_close, i as Dialog_header, n as Dialog_trigger, o as Dialog_description, r as Dialog_title, s as Dialog_content, t as Dialog } from "./dialog.js";
import { a as Dropdown_menu_sub_content, c as Dropdown_menu_item, i as Dropdown_menu_sub_trigger, l as Dropdown_menu_group, n as Dropdown_menu_trigger, o as Dropdown_menu_separator, r as Dropdown_menu_sub, s as Dropdown_menu_label, t as Dropdown_menu, u as Dropdown_menu_content } from "./dropdown-menu.js";
import { n as Popover_trigger, r as Popover_content, t as Popover } from "./popover.js";
import "./input.js";
import { t as Icon } from "./Icon2.js";
//#region node_modules/svelte-lexical/dist/themes/default/editor/DefaultEditorTheme.js
var theme = {
	autocomplete: "SL_Theme__autocomplete",
	blockCursor: "SL_Theme__blockCursor",
	characterLimit: "SL_Theme__characterLimit",
	code: "SL_Theme__code",
	codeHighlight: {
		atrule: "SL_Theme__tokenAttr",
		attr: "SL_Theme__tokenAttr",
		boolean: "SL_Theme__tokenProperty",
		builtin: "SL_Theme__tokenSelector",
		cdata: "SL_Theme__tokenComment",
		char: "SL_Theme__tokenSelector",
		class: "SL_Theme__tokenFunction",
		"class-name": "SL_Theme__tokenFunction",
		comment: "SL_Theme__tokenComment",
		constant: "SL_Theme__tokenProperty",
		deleted: "SL_Theme__tokenDeleted",
		doctype: "SL_Theme__tokenComment",
		entity: "SL_Theme__tokenOperator",
		function: "SL_Theme__tokenFunction",
		important: "SL_Theme__tokenVariable",
		inserted: "SL_Theme__tokenInserted",
		keyword: "SL_Theme__tokenAttr",
		namespace: "SL_Theme__tokenVariable",
		number: "SL_Theme__tokenProperty",
		operator: "SL_Theme__tokenOperator",
		prolog: "SL_Theme__tokenComment",
		property: "SL_Theme__tokenProperty",
		punctuation: "SL_Theme__tokenPunctuation",
		regex: "SL_Theme__tokenVariable",
		selector: "SL_Theme__tokenSelector",
		string: "SL_Theme__tokenSelector",
		symbol: "SL_Theme__tokenProperty",
		tag: "SL_Theme__tokenProperty",
		unchanged: "SL_Theme__tokenUnchanged",
		url: "SL_Theme__tokenOperator",
		variable: "SL_Theme__tokenVariable"
	},
	embedBlock: {
		base: "SL_Theme__embedBlock",
		focus: "SL_Theme__embedBlockFocus"
	},
	hashtag: "SL_Theme__hashtag",
	heading: {
		h1: "SL_Theme__h1",
		h2: "SL_Theme__h2",
		h3: "SL_Theme__h3",
		h4: "SL_Theme__h4",
		h5: "SL_Theme__h5",
		h6: "SL_Theme__h6"
	},
	hr: "SL_Theme__hr",
	hrSelected: "SL_Theme__hrSelected",
	image: "editor-image",
	indent: "SL_Theme__indent",
	inlineImage: "inline-editor-image",
	layoutContainer: "SL_Theme__layoutContainer",
	layoutItem: "SL_Theme__layoutItem",
	link: "SL_Theme__link",
	list: {
		checklist: "SL_Theme__checklist",
		listitem: "SL_Theme__listItem",
		listitemChecked: "SL_Theme__listItemChecked",
		listitemUnchecked: "SL_Theme__listItemUnchecked",
		nested: { listitem: "SL_Theme__nestedListItem" },
		olDepth: [
			"SL_Theme__ol1",
			"SL_Theme__ol2",
			"SL_Theme__ol3",
			"SL_Theme__ol4",
			"SL_Theme__ol5"
		],
		ul: "SL_Theme__ul"
	},
	ltr: "SL_Theme__ltr",
	mark: "SL_Theme__mark",
	markOverlap: "SL_Theme__markOverlap",
	paragraph: "SL_Theme__paragraph",
	quote: "SL_Theme__quote",
	rtl: "SL_Theme__rtl",
	specialText: "SL_Theme__specialText",
	tab: "SL_Theme__tabNode",
	table: "SL_Theme__table",
	tableAddColumns: "SL_Theme__tableAddColumns",
	tableAddRows: "SL_Theme__tableAddRows",
	tableAlignment: {
		center: "SL_Theme__tableAlignmentCenter",
		right: "SL_Theme__tableAlignmentRight"
	},
	tableCell: "SL_Theme__tableCell",
	tableCellActionButton: "SL_Theme__tableCellActionButton",
	tableCellActionButtonContainer: "SL_Theme__tableCellActionButtonContainer",
	tableCellHeader: "SL_Theme__tableCellHeader",
	tableCellResizer: "SL_Theme__tableCellResizer",
	tableCellSelected: "SL_Theme__tableCellSelected",
	tableFrozenColumn: "SL_Theme__tableFrozenColumn",
	tableFrozenRow: "SL_Theme__tableFrozenRow",
	tableRowStriping: "SL_Theme__tableRowStriping",
	tableScrollableWrapper: "SL_Theme__tableScrollableWrapper",
	tableSelected: "SL_Theme__tableSelected",
	tableSelection: "SL_Theme__tableSelection",
	text: {
		bold: "SL_Theme__textBold",
		capitalize: "SL_Theme__textCapitalize",
		code: "SL_Theme__textCode",
		highlight: "SL_Theme__textHighlight",
		italic: "SL_Theme__textItalic",
		lowercase: "SL_Theme__textLowercase",
		strikethrough: "SL_Theme__textStrikethrough",
		subscript: "SL_Theme__textSubscript",
		superscript: "SL_Theme__textSuperscript",
		underline: "SL_Theme__textUnderline",
		underlineStrikethrough: "SL_Theme__textUnderlineStrikethrough",
		uppercase: "SL_Theme__textUppercase"
	}
};
//#endregion
//#region src/lib/components/textEditor/colorpicker/helpers.ts
var basicColors = [
	"#d0021b",
	"#f5a623",
	"#f8e71c",
	"#8b572a",
	"#7ed321",
	"#417505",
	"#bd10e0",
	"#9013fe",
	"#4a90e2",
	"#50e3c2",
	"#b8e986",
	"#000000",
	"#4a4a4a",
	"#9b9b9b",
	"#ffffff"
];
function toHex(value) {
	if (!value.startsWith("#")) {
		const ctx = document.createElement("canvas").getContext("2d");
		if (!ctx) throw new Error("2d context not supported or canvas already initialized");
		ctx.fillStyle = value;
		return ctx.fillStyle;
	} else if (value.length === 4 || value.length === 5) {
		value = value.split("").map((v, i) => i ? v + v : "#").join("");
		return value;
	} else if (value.length === 7 || value.length === 9) return value;
	return "#000000";
}
function hex2rgb(hex) {
	const rbgArr = (hex.replace(/^#?([a-f\d])([a-f\d])([a-f\d])$/i, (m, r, g, b) => "#" + r + r + g + g + b + b).substring(1).match(/.{2}/g) || []).map((x) => parseInt(x, 16));
	return {
		b: rbgArr[2],
		g: rbgArr[1],
		r: rbgArr[0]
	};
}
function rgb2hsv({ r, g, b }) {
	r /= 255;
	g /= 255;
	b /= 255;
	const max = Math.max(r, g, b);
	const d = max - Math.min(r, g, b);
	return {
		h: d ? (max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? 2 + (b - r) / d : 4 + (r - g) / d) * 60 : 0,
		s: max ? d / max * 100 : 0,
		v: max * 100
	};
}
function hsv2rgb({ h, s, v }) {
	s /= 100;
	v /= 100;
	const i = ~~(h / 60);
	const f = h / 60 - i;
	const p = v * (1 - s);
	const q = v * (1 - s * f);
	const t = v * (1 - s * (1 - f));
	const index = i % 6;
	const r = Math.round([
		v,
		q,
		p,
		p,
		t,
		v
	][index] * 255);
	const g = Math.round([
		t,
		v,
		v,
		q,
		p,
		p
	][index] * 255);
	return {
		b: Math.round([
			p,
			p,
			t,
			v,
			v,
			q
		][index] * 255),
		g,
		r
	};
}
function rgb2hex({ b, g, r }) {
	return "#" + [
		r,
		g,
		b
	].map((x) => x.toString(16).padStart(2, "0")).join("");
}
function transformColor(format, color) {
	let hex = toHex("#121212");
	let rgb = hex2rgb(hex);
	let hsv = rgb2hsv(rgb);
	if (format === "hex") {
		hex = toHex(color);
		rgb = hex2rgb(hex);
		hsv = rgb2hsv(rgb);
	} else if (format === "rgb") {
		rgb = color;
		hex = rgb2hex(rgb);
		hsv = rgb2hsv(rgb);
	} else if (format === "hsv") {
		hsv = color;
		rgb = hsv2rgb(hsv);
		hex = rgb2hex(rgb);
	}
	return {
		hex,
		hsv,
		rgb
	};
}
var skipAddingToHistoryStack = writable(false);
//#endregion
//#region src/lib/components/textEditor/colorpicker/MoveWrapper.svelte
function MoveWrapper($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		let { className = void 0, style = void 0, onChange, children } = $$props;
		$$renderer.push(`<div${attr_class(clsx(className), "svelte-7rcaop")}${attr_style(style)}>`);
		children?.($$renderer);
		$$renderer.push(`<!----></div>`);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region src/lib/components/textEditor/colorpicker/ColorPicker.svelte
function ColorPicker($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		const WIDTH = 214;
		const HEIGHT = 214;
		let { color, onChange } = $$props;
		let selfColor = color === "" ? {
			hex: "",
			rgb: {
				b: 0,
				g: 0,
				r: 0
			},
			hsv: {
				h: 0,
				s: 0,
				v: 0
			}
		} : transformColor("hex", color);
		let inputColor = color;
		let saturationPosition = derived(() => ({
			x: selfColor.hsv.s / 100 * WIDTH,
			y: (100 - selfColor.hsv.v) / 100 * HEIGHT
		}));
		let huePosition = derived(() => ({ x: selfColor.hsv.h / 360 * WIDTH }));
		const onSetHex = (hex) => {
			inputColor = hex;
			if (/^#[0-9A-Fa-f]{6}$/i.test(hex)) selfColor = transformColor("hex", hex);
			if (onChange) onChange(selfColor.hex, store_get($$store_subs ??= {}, "$skipAddingToHistoryStack", skipAddingToHistoryStack));
		};
		const onMoveSaturation = ({ x, y }) => {
			const newColor = transformColor("hsv", {
				...selfColor.hsv,
				s: x / WIDTH * 100,
				v: 100 - y / HEIGHT * 100
			});
			selfColor = newColor;
			inputColor = newColor.hex;
			if (onChange) onChange(selfColor.hex, store_get($$store_subs ??= {}, "$skipAddingToHistoryStack", skipAddingToHistoryStack));
		};
		const onMoveHue = ({ x }) => {
			const newColor = transformColor("hsv", {
				...selfColor.hsv,
				h: x / WIDTH * 360
			});
			selfColor = newColor;
			inputColor = newColor.hex;
			if (onChange) onChange(selfColor.hex, store_get($$store_subs ??= {}, "$skipAddingToHistoryStack", skipAddingToHistoryStack));
		};
		$$renderer.push(`<div class="color-picker-wrapper" style="width: 214px">`);
		Label($$renderer, {
			children: ($$renderer) => {
				$$renderer.push(`<!---->Hex`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Input($$renderer, {
			onchange: (e) => onSetHex(e.currentTarget.value),
			value: inputColor,
			width: "160px"
		});
		$$renderer.push(`<!----> <div class="color-picker-basic-color svelte-3v9286"><!--[-->`);
		const each_array = ensure_array_like(basicColors);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let basicColor = each_array[$$index];
			$$renderer.push(`<button type="button"${attr_class(clsx(basicColor === selfColor.hex ? " active" : ""), "svelte-3v9286")}${attr_style(`background-color: ${stringify(basicColor)}`)}></button>`);
		}
		$$renderer.push(`<!--]--> <button type="button"${attr_class("none" + ("" === selfColor.hex ? " active" : ""), "svelte-3v9286")} style="background-color: none;"></button></div> `);
		MoveWrapper($$renderer, {
			className: "color-picker-saturation",
			style: `background-color: hsl(${stringify(selfColor.hsv.h)}, 100%, 50%)`,
			onChange: onMoveSaturation,
			children: ($$renderer) => {
				$$renderer.push(`<div class="color-picker-saturation_cursor svelte-3v9286"${attr_style(`background-color: ${stringify(selfColor.hex)}; left: ${stringify(saturationPosition().x)}px; top: ${stringify(saturationPosition().y)}px`)}></div>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		MoveWrapper($$renderer, {
			className: "color-picker-hue",
			onChange: onMoveHue,
			children: ($$renderer) => {
				$$renderer.push(`<div class="color-picker-hue_cursor svelte-3v9286"${attr_style(`background-color: hsl(${stringify(selfColor.hsv.h)}, 100%, 50%); left: ${stringify(huePosition().x)}px`)}></div>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> <div class="color-picker-color svelte-3v9286"${attr_style(`background-color: ${stringify(selfColor.hex)}`)}></div></div>`);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region src/lib/components/textEditor/colorpicker/ColorpickerText.svelte
function ColorpickerText($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		const activeEditor = getActiveEditor();
		const fontColor = getContext("fontColor");
		if (Popover) {
			$$renderer.push("<!--[-->");
			Popover($$renderer, {
				children: ($$renderer) => {
					{
						function child($$renderer, { props: cProps }) {
							$$renderer.push(`<button${attributes({
								...cProps,
								type: "button",
								"aria-label": "text color picker",
								class: "toolbar-item color-picker"
							})}><p class="font-bold"${attr_style("", { color: store_get($$store_subs ??= {}, "$fontColor", fontColor) === "#000" ? "var(--color-forground)" : store_get($$store_subs ??= {}, "$fontColor", fontColor) })}>A</p> `);
							Chevron_down$1($$renderer, { size: 15 });
							$$renderer.push(`<!----></button>`);
						}
						if (Popover_trigger) {
							$$renderer.push("<!--[-->");
							Popover_trigger($$renderer, {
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
					if (Popover_content) {
						$$renderer.push("<!--[-->");
						Popover_content($$renderer, {
							class: "flex flex-row justify-center",
							children: ($$renderer) => {
								ColorPicker($$renderer, {
									color: store_get($$store_subs ??= {}, "$fontColor", fontColor) === "#000" ? "" : store_get($$store_subs ??= {}, "$fontColor", fontColor),
									onChange: (value, skipHistoryStack) => {
										store_get($$store_subs ??= {}, "$activeEditor", activeEditor).update(() => {
											const selection = jr();
											if (selection !== null) U(selection, { color: value });
										}, skipHistoryStack ? { tag: Rn } : {});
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
				},
				$$slots: { default: true }
			});
			$$renderer.push("<!--]-->");
		} else {
			$$renderer.push("<!--[!-->");
			$$renderer.push("<!--]-->");
		}
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/lucide-svelte/dist/icons/align-vertical-justify-center.svelte
function Align_vertical_justify_center($$renderer, $$props) {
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
		{ name: "align-vertical-justify-center" },
		$$sanitized_props,
		{
			/**
			* @component @name AlignVerticalJustifyCenter
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cmVjdCB3aWR0aD0iMTQiIGhlaWdodD0iNiIgeD0iNSIgeT0iMTYiIHJ4PSIyIiAvPgogIDxyZWN0IHdpZHRoPSIxMCIgaGVpZ2h0PSI2IiB4PSI3IiB5PSIyIiByeD0iMiIgLz4KICA8cGF0aCBkPSJNMiAxMmgyMCIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/align-vertical-justify-center
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [
				["rect", {
					"width": "14",
					"height": "6",
					"x": "5",
					"y": "16",
					"rx": "2"
				}],
				["rect", {
					"width": "10",
					"height": "6",
					"x": "7",
					"y": "2",
					"rx": "2"
				}],
				["path", { "d": "M2 12h20" }]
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
//#region node_modules/lucide-svelte/dist/icons/align-vertical-justify-end.svelte
function Align_vertical_justify_end($$renderer, $$props) {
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
		{ name: "align-vertical-justify-end" },
		$$sanitized_props,
		{
			/**
			* @component @name AlignVerticalJustifyEnd
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cmVjdCB3aWR0aD0iMTQiIGhlaWdodD0iNiIgeD0iNSIgeT0iMTIiIHJ4PSIyIiAvPgogIDxyZWN0IHdpZHRoPSIxMCIgaGVpZ2h0PSI2IiB4PSI3IiB5PSIyIiByeD0iMiIgLz4KICA8cGF0aCBkPSJNMiAyMmgyMCIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/align-vertical-justify-end
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [
				["rect", {
					"width": "14",
					"height": "6",
					"x": "5",
					"y": "12",
					"rx": "2"
				}],
				["rect", {
					"width": "10",
					"height": "6",
					"x": "7",
					"y": "2",
					"rx": "2"
				}],
				["path", { "d": "M2 22h20" }]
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
//#region node_modules/lucide-svelte/dist/icons/align-vertical-justify-start.svelte
function Align_vertical_justify_start($$renderer, $$props) {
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
		{ name: "align-vertical-justify-start" },
		$$sanitized_props,
		{
			/**
			* @component @name AlignVerticalJustifyStart
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cmVjdCB3aWR0aD0iMTQiIGhlaWdodD0iNiIgeD0iNSIgeT0iMTYiIHJ4PSIyIiAvPgogIDxyZWN0IHdpZHRoPSIxMCIgaGVpZ2h0PSI2IiB4PSI3IiB5PSI2IiByeD0iMiIgLz4KICA8cGF0aCBkPSJNMiAyaDIwIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/align-vertical-justify-start
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [
				["rect", {
					"width": "14",
					"height": "6",
					"x": "5",
					"y": "16",
					"rx": "2"
				}],
				["rect", {
					"width": "10",
					"height": "6",
					"x": "7",
					"y": "6",
					"rx": "2"
				}],
				["path", { "d": "M2 2h20" }]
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
//#region node_modules/lucide-svelte/dist/icons/chevron-down.svelte
function Chevron_down($$renderer, $$props) {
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
		{ name: "chevron-down" },
		$$sanitized_props,
		{
			/**
			* @component @name ChevronDown
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtNiA5IDYgNiA2LTYiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/chevron-down
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [["path", { "d": "m6 9 6 6 6-6" }]],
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
//#region node_modules/lucide-svelte/dist/icons/columns-3-cog.svelte
function Columns_3_cog($$renderer, $$props) {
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
		{ name: "columns-3-cog" },
		$$sanitized_props,
		{
			/**
			* @component @name Columns3Cog
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTAuNSAyMUg1YTIgMiAwIDAgMS0yLTJWNWEyIDIgMCAwIDEgMi0yaDE0YTIgMiAwIDAgMSAyIDJ2NS41IiAvPgogIDxwYXRoIGQ9Im0xNC4zIDE5LjYgMS0uNCIgLz4KICA8cGF0aCBkPSJNMTUgM3Y3LjUiIC8+CiAgPHBhdGggZD0ibTE1LjIgMTYuOS0uOS0uMyIgLz4KICA8cGF0aCBkPSJtMTYuNiAyMS43LjMtLjkiIC8+CiAgPHBhdGggZD0ibTE2LjggMTUuMy0uNC0xIiAvPgogIDxwYXRoIGQ9Im0xOS4xIDE1LjIuMy0uOSIgLz4KICA8cGF0aCBkPSJtMTkuNiAyMS43LS40LTEiIC8+CiAgPHBhdGggZD0ibTIwLjcgMTYuOCAxLS40IiAvPgogIDxwYXRoIGQ9Im0yMS43IDE5LjQtLjktLjMiIC8+CiAgPHBhdGggZD0iTTkgM3YxOCIgLz4KICA8Y2lyY2xlIGN4PSIxOCIgY3k9IjE4IiByPSIzIiAvPgo8L3N2Zz4=) - https://lucide.dev/icons/columns-3-cog
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [
				["path", { "d": "M10.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.5" }],
				["path", { "d": "m14.3 19.6 1-.4" }],
				["path", { "d": "M15 3v7.5" }],
				["path", { "d": "m15.2 16.9-.9-.3" }],
				["path", { "d": "m16.6 21.7.3-.9" }],
				["path", { "d": "m16.8 15.3-.4-1" }],
				["path", { "d": "m19.1 15.2.3-.9" }],
				["path", { "d": "m19.6 21.7-.4-1" }],
				["path", { "d": "m20.7 16.8 1-.4" }],
				["path", { "d": "m21.7 19.4-.9-.3" }],
				["path", { "d": "M9 3v18" }],
				["circle", {
					"cx": "18",
					"cy": "18",
					"r": "3"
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
//#region node_modules/lucide-svelte/dist/icons/image.svelte
function Image($$renderer, $$props) {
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
		{ name: "image" },
		$$sanitized_props,
		{
			/**
			* @component @name Image
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cmVjdCB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHg9IjMiIHk9IjMiIHJ4PSIyIiByeT0iMiIgLz4KICA8Y2lyY2xlIGN4PSI5IiBjeT0iOSIgcj0iMiIgLz4KICA8cGF0aCBkPSJtMjEgMTUtMy4wODYtMy4wODZhMiAyIDAgMCAwLTIuODI4IDBMNiAyMSIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/image
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [
				["rect", {
					"width": "18",
					"height": "18",
					"x": "3",
					"y": "3",
					"rx": "2",
					"ry": "2"
				}],
				["circle", {
					"cx": "9",
					"cy": "9",
					"r": "2"
				}],
				["path", { "d": "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" }]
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
//#region node_modules/lucide-svelte/dist/icons/link.svelte
function Link($$renderer, $$props) {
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
		{ name: "link" },
		$$sanitized_props,
		{
			/**
			* @component @name Link
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTAgMTNhNSA1IDAgMCAwIDcuNTQuNTRsMy0zYTUgNSAwIDAgMC03LjA3LTcuMDdsLTEuNzIgMS43MSIgLz4KICA8cGF0aCBkPSJNMTQgMTFhNSA1IDAgMCAwLTcuNTQtLjU0bC0zIDNhNSA1IDAgMCAwIDcuMDcgNy4wN2wxLjcxLTEuNzEiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/link
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [["path", { "d": "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }], ["path", { "d": "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" }]],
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
//#region node_modules/lucide-svelte/dist/icons/paint-bucket.svelte
function Paint_bucket($$renderer, $$props) {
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
		{ name: "paint-bucket" },
		$$sanitized_props,
		{
			/**
			* @component @name PaintBucket
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTEgNyA2IDIiIC8+CiAgPHBhdGggZD0iTTE4Ljk5MiAxMkgyLjA0MSIgLz4KICA8cGF0aCBkPSJNMjEuMTQ1IDE4LjM4QTMuMzQgMy4zNCAwIDAgMSAyMCAxNi41YTMuMyAzLjMgMCAwIDEtMS4xNDUgMS44OGMtLjU3NS40Ni0uODU1IDEuMDItLjg1NSAxLjU5NUEyIDIgMCAwIDAgMjAgMjJhMiAyIDAgMCAwIDItMi4wMjVjMC0uNTgtLjI4NS0xLjEzLS44NTUtMS41OTUiIC8+CiAgPHBhdGggZD0ibTguNSA0LjUgMi4xNDgtMi4xNDhhMS4yMDUgMS4yMDUgMCAwIDEgMS43MDQgMGw3LjI5NiA3LjI5NmExLjIwNSAxLjIwNSAwIDAgMSAwIDEuNzA0bC03LjU5MiA3LjU5MmEzLjYxNSAzLjYxNSAwIDAgMS01LjExMiAwbC0zLjg4OC0zLjg4OGEzLjYxNSAzLjYxNSAwIDAgMSAwLTUuMTEyTDUuNjcgNy4zMyIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/paint-bucket
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [
				["path", { "d": "M11 7 6 2" }],
				["path", { "d": "M18.992 12H2.041" }],
				["path", { "d": "M21.145 18.38A3.34 3.34 0 0 1 20 16.5a3.3 3.3 0 0 1-1.145 1.88c-.575.46-.855 1.02-.855 1.595A2 2 0 0 0 20 22a2 2 0 0 0 2-2.025c0-.58-.285-1.13-.855-1.595" }],
				["path", { "d": "m8.5 4.5 2.148-2.148a1.205 1.205 0 0 1 1.704 0l7.296 7.296a1.205 1.205 0 0 1 0 1.704l-7.592 7.592a3.615 3.615 0 0 1-5.112 0l-3.888-3.888a3.615 3.615 0 0 1 0-5.112L5.67 7.33" }]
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
//#region node_modules/lucide-svelte/dist/icons/table.svelte
function Table($$renderer, $$props) {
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
		{ name: "table" },
		$$sanitized_props,
		{
			/**
			* @component @name Table
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIgM3YxOCIgLz4KICA8cmVjdCB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHg9IjMiIHk9IjMiIHJ4PSIyIiAvPgogIDxwYXRoIGQ9Ik0zIDloMTgiIC8+CiAgPHBhdGggZD0iTTMgMTVoMTgiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/table
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [
				["path", { "d": "M12 3v18" }],
				["rect", {
					"width": "18",
					"height": "18",
					"x": "3",
					"y": "3",
					"rx": "2"
				}],
				["path", { "d": "M3 9h18" }],
				["path", { "d": "M3 15h18" }]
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
//#region src/lib/components/textEditor/colorpicker/ColorPickerBack.svelte
function ColorPickerBack($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		const activeEditor = getActiveEditor();
		const fontColor = getContext("bgColor");
		if (Popover) {
			$$renderer.push("<!--[-->");
			Popover($$renderer, {
				children: ($$renderer) => {
					{
						function child($$renderer, { props: cProps }) {
							$$renderer.push(`<button${attributes({
								...cProps,
								type: "button",
								"aria-label": "text color picker",
								class: "toolbar-item color-picker"
							})}>`);
							Paint_bucket($$renderer, {
								color: store_get($$store_subs ??= {}, "$fontColor", fontColor) === "#fff" ? "black" : store_get($$store_subs ??= {}, "$fontColor", fontColor),
								size: 15
							});
							$$renderer.push(`<!----> `);
							Chevron_down($$renderer, { size: 15 });
							$$renderer.push(`<!----></button>`);
						}
						if (Popover_trigger) {
							$$renderer.push("<!--[-->");
							Popover_trigger($$renderer, {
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
					if (Popover_content) {
						$$renderer.push("<!--[-->");
						Popover_content($$renderer, {
							class: "flex flex-row justify-center",
							children: ($$renderer) => {
								ColorPicker($$renderer, {
									color: store_get($$store_subs ??= {}, "$fontColor", fontColor) === "#fff" ? "" : store_get($$store_subs ??= {}, "$fontColor", fontColor),
									onChange: (value, skipHistoryStack) => {
										store_get($$store_subs ??= {}, "$activeEditor", activeEditor).update(() => {
											const selection = jr();
											if (selection !== null) U(selection, { "background-color": value });
										}, skipHistoryStack ? { tag: Rn } : {});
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
				},
				$$slots: { default: true }
			});
			$$renderer.push("<!--]-->");
		} else {
			$$renderer.push("<!--[!-->");
			$$renderer.push("<!--]-->");
		}
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region src/lib/components/textEditor/linkButton/ButtonLinkButton.svelte
function ButtonLinkButton($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		getEditor();
		$$renderer.push(`<button type="button" aria-label="button link" class="toolbar-item mx-1">`);
		Link($$renderer, { size: 15 });
		$$renderer.push(`<!----></button>`);
	});
}
//#endregion
//#region src/lib/components/textEditor/image/ImageButton.svelte
function ImageButton($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		getEditor();
		$$renderer.push(`<button type="button" aria-label="Image" class="toolbar-item mx-1">`);
		Image($$renderer, { size: 15 });
		$$renderer.push(`<!----></button>`);
	});
}
//#endregion
//#region src/lib/components/textEditor/table/TableButton.svelte
function TableButton($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		const activeEditor = getActiveEditor();
		let row = 2;
		let column = 2;
		const onClick = () => {
			insertTable(store_get($$store_subs ??= {}, "$activeEditor", activeEditor), (column || 2).toString(), (row || 2).toString(), false);
			close();
		};
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (Dialog) {
				$$renderer.push("<!--[-->");
				Dialog($$renderer, {
					children: ($$renderer) => {
						{
							function child($$renderer, { props }) {
								$$renderer.push(`<button${attributes({
									...props,
									type: "button",
									"aria-label": "button link",
									class: "toolbar-item mx-1"
								})}>`);
								Table($$renderer, { size: 15 });
								$$renderer.push(`<!----></button>`);
							}
							if (Dialog_trigger) {
								$$renderer.push("<!--[-->");
								Dialog_trigger($$renderer, {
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
						if (Dialog_content) {
							$$renderer.push("<!--[-->");
							Dialog_content($$renderer, {
								class: "sm:max-w-106.25",
								children: ($$renderer) => {
									if (Dialog_header) {
										$$renderer.push("<!--[-->");
										Dialog_header($$renderer, {
											children: ($$renderer) => {
												if (Dialog_title) {
													$$renderer.push("<!--[-->");
													Dialog_title($$renderer, {
														children: ($$renderer) => {
															$$renderer.push(`<!---->Create Table`);
														},
														$$slots: { default: true }
													});
													$$renderer.push("<!--]-->");
												} else {
													$$renderer.push("<!--[!-->");
													$$renderer.push("<!--]-->");
												}
												$$renderer.push(` `);
												if (Dialog_description) {
													$$renderer.push("<!--[-->");
													Dialog_description($$renderer, {
														children: ($$renderer) => {
															$$renderer.push(`<!---->Select the dimensions of your table`);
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
									$$renderer.push(` <div class="grid gap-4"><div class="grid gap-3">`);
									Label($$renderer, {
										for: "row",
										children: ($$renderer) => {
											$$renderer.push(`<!---->Rows`);
										},
										$$slots: { default: true }
									});
									$$renderer.push(`<!----> `);
									Input($$renderer, {
										id: "row",
										type: "number",
										name: "row",
										get value() {
											return row;
										},
										set value($$value) {
											row = $$value;
											$$settled = false;
										}
									});
									$$renderer.push(`<!----></div> <div class="grid gap-3">`);
									Label($$renderer, {
										for: "column",
										children: ($$renderer) => {
											$$renderer.push(`<!---->Columns`);
										},
										$$slots: { default: true }
									});
									$$renderer.push(`<!----> `);
									Input($$renderer, {
										id: "column",
										type: "number",
										name: "column",
										get value() {
											return column;
										},
										set value($$value) {
											column = $$value;
											$$settled = false;
										}
									});
									$$renderer.push(`<!----></div></div> `);
									if (Dialog_footer) {
										$$renderer.push("<!--[-->");
										Dialog_footer($$renderer, {
											children: ($$renderer) => {
												if (Dialog_close) {
													$$renderer.push("<!--[-->");
													Dialog_close($$renderer, {
														type: "button",
														class: buttonVariants({ variant: "outline" }),
														children: ($$renderer) => {
															$$renderer.push(`<!---->Cancel`);
														},
														$$slots: { default: true }
													});
													$$renderer.push("<!--]-->");
												} else {
													$$renderer.push("<!--[!-->");
													$$renderer.push("<!--]-->");
												}
												$$renderer.push(` `);
												if (Dialog_close) {
													$$renderer.push("<!--[-->");
													Dialog_close($$renderer, {
														type: "button",
														onclick: onClick,
														class: buttonVariants({ variant: "default" }),
														children: ($$renderer) => {
															$$renderer.push(`<!---->Save changes`);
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
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region src/lib/components/textEditor/table/TableActionPlugin.svelte
function TableActionPlugin($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		function getEditor() {
			return getContext("editor");
		}
		function getIsEditable() {
			return getContext("isEditable");
		}
		let { anchorElem } = $$props;
		const editor = getEditor();
		const isEditable = getIsEditable();
		writable(false);
		let tableCellNode = null;
		let openColor = false;
		const clearTableSelection = () => {
			editor.update(() => {
				if (tableCellNode?.isAttached()) {
					const tableNode = Ye(tableCellNode);
					const tableElement = kt(tableNode, editor.getElementByKey(tableNode.getKey()));
					if (!tableElement) throw new Error("Expected to find tableElement in DOM");
					const tableObserver = Lt(tableElement);
					if (tableObserver !== null) tableObserver.$clearHighlight();
					tableNode.markDirty();
					tableCellNode = tableCellNode.getLatest();
				}
				Lo(null);
			});
		};
		const insertTableRowAtSelection = (shouldInsertAfter) => {
			editor.update(() => {
				Ze(shouldInsertAfter);
			});
		};
		const insertTableColumnAtSelection = (shouldInsertAfter) => {
			editor.update(() => {
				ot(shouldInsertAfter);
			});
		};
		const deleteTableRowAtSelection = () => {
			editor.update(() => {
				if (!tableCellNode) return;
				const tableNode = Ye(tableCellNode);
				if (tableNode.__size === 1) {
					tableNode.remove();
					clearTableSelection();
				} else it();
			});
		};
		const deleteTableAtSelection = () => {
			editor.update(() => {
				if (!tableCellNode) return;
				Ye(tableCellNode).remove();
				clearTableSelection();
			});
		};
		const deleteTableColumnAtSelection = () => {
			editor.update(() => {
				if (!tableCellNode) return;
				const tableNode = Ye(tableCellNode);
				if (tableNode.__colWidths?.length === 1) {
					tableNode.remove();
					clearTableSelection();
				} else at();
			});
		};
		const toggleFirstRowFreeze = () => {
			editor.update(() => {
				if (tableCellNode?.isAttached()) {
					const tableNode = Ye(tableCellNode);
					if (tableNode) tableNode.setFrozenRows(tableNode.getFrozenRows() === 0 ? 1 : 0);
				}
				clearTableSelection();
			});
		};
		const toggleFirstColumnFreeze = () => {
			editor.update(() => {
				if (tableCellNode?.isAttached()) {
					const tableNode = Ye(tableCellNode);
					if (tableNode) tableNode.setFrozenColumns(tableNode.getFrozenColumns() === 0 ? 1 : 0);
				}
				clearTableSelection();
			});
		};
		const formatVerticalAlign = (value) => {
			editor.update(() => {
				const selection = jr();
				if (Nr(selection) || vt(selection)) {
					const [cell] = St(selection.anchor);
					if (Ee(cell)) cell.setVerticalAlign(value);
					if (vt(selection)) {
						const nodes = selection.getNodes();
						for (let i = 0; i < nodes.length; i++) {
							const node = nodes[i];
							if (Ee(node)) node.setVerticalAlign(value);
						}
					}
				}
			});
		};
		const handleCellBackgroundColor = (value) => {
			editor.update(() => {
				const selection = jr();
				if (Nr(selection) || vt(selection)) {
					const [cell] = St(selection.anchor);
					if (Ee(cell)) cell.setBackgroundColor(value);
					if (vt(selection)) {
						const nodes = selection.getNodes();
						for (let i = 0; i < nodes.length; i++) {
							const node = nodes[i];
							if (Ee(node)) node.setBackgroundColor(value);
						}
					}
				}
			});
		};
		function currentCellBackgroundColor(editor) {
			return editor.getEditorState().read(() => {
				const selection = jr();
				if (Nr(selection) || vt(selection)) {
					const [cell] = St(selection.anchor);
					if (Ee(cell)) return cell.getBackgroundColor();
				}
				return null;
			});
		}
		let backgroundColor = writable(currentCellBackgroundColor(editor) || "");
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (store_get($$store_subs ??= {}, "$isEditable", isEditable)) {
				$$renderer.push(`<!--[0--><div class="table-cell-action-button-container">`);
				if (tableCellNode != null) {
					$$renderer.push("<!--[0-->");
					if (Dropdown_menu) {
						$$renderer.push("<!--[-->");
						Dropdown_menu($$renderer, {
							children: ($$renderer) => {
								if (Dropdown_menu_trigger) {
									$$renderer.push("<!--[-->");
									Dropdown_menu_trigger($$renderer, {
										type: "button",
										class: buttonVariants({
											size: "xs",
											variant: "ghost"
										}),
										style: "justify-content: center;\n    align-items: center;\n    border: 0;\n    position: absolute;\n    top: 6px;\n    right: 0px;\n    display: inline-block;",
										children: ($$renderer) => {
											Chevron_down($$renderer, {});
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
										class: "w-56",
										children: ($$renderer) => {
											if (Dropdown_menu_group) {
												$$renderer.push("<!--[-->");
												Dropdown_menu_group($$renderer, {
													children: ($$renderer) => {
														if (Dropdown_menu_label) {
															$$renderer.push("<!--[-->");
															Dropdown_menu_label($$renderer, {
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Table`);
																},
																$$slots: { default: true }
															});
															$$renderer.push("<!--]-->");
														} else {
															$$renderer.push("<!--[!-->");
															$$renderer.push("<!--]-->");
														}
														$$renderer.push(` `);
														if (Dropdown_menu_separator) {
															$$renderer.push("<!--[-->");
															Dropdown_menu_separator($$renderer, {});
															$$renderer.push("<!--]-->");
														} else {
															$$renderer.push("<!--[!-->");
															$$renderer.push("<!--]-->");
														}
														$$renderer.push(` `);
														if (Dropdown_menu_item) {
															$$renderer.push("<!--[-->");
															Dropdown_menu_item($$renderer, {
																onclick: () => toggleFirstRowFreeze(),
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Toggle First Row Freeze`);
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
																onclick: () => toggleFirstColumnFreeze(),
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Toggle First Col Freeze`);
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
																onclick: () => {},
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Make Border Transparent`);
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
																onclick: () => deleteTableAtSelection(),
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Delete Table`);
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
											if (Dropdown_menu_group) {
												$$renderer.push("<!--[-->");
												Dropdown_menu_group($$renderer, {
													children: ($$renderer) => {
														if (Dropdown_menu_label) {
															$$renderer.push("<!--[-->");
															Dropdown_menu_label($$renderer, {
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Row/Col`);
																},
																$$slots: { default: true }
															});
															$$renderer.push("<!--]-->");
														} else {
															$$renderer.push("<!--[!-->");
															$$renderer.push("<!--]-->");
														}
														$$renderer.push(` `);
														if (Dropdown_menu_separator) {
															$$renderer.push("<!--[-->");
															Dropdown_menu_separator($$renderer, {});
															$$renderer.push("<!--]-->");
														} else {
															$$renderer.push("<!--[!-->");
															$$renderer.push("<!--]-->");
														}
														$$renderer.push(` `);
														if (Dropdown_menu_item) {
															$$renderer.push("<!--[-->");
															Dropdown_menu_item($$renderer, {
																onclick: () => insertTableRowAtSelection(false),
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Insert Row Above`);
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
																onclick: () => insertTableRowAtSelection(true),
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Insert Row Below`);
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
																onclick: () => insertTableColumnAtSelection(true),
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Insert Col Right`);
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
																onclick: () => insertTableColumnAtSelection(false),
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Insert Col Left`);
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
																onclick: () => deleteTableRowAtSelection(),
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Delete Row`);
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
																onclick: () => deleteTableColumnAtSelection(),
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Delete Col`);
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
											if (Dropdown_menu_group) {
												$$renderer.push("<!--[-->");
												Dropdown_menu_group($$renderer, {
													children: ($$renderer) => {
														if (Dropdown_menu_label) {
															$$renderer.push("<!--[-->");
															Dropdown_menu_label($$renderer, {
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Cell`);
																},
																$$slots: { default: true }
															});
															$$renderer.push("<!--]-->");
														} else {
															$$renderer.push("<!--[!-->");
															$$renderer.push("<!--]-->");
														}
														$$renderer.push(` `);
														if (Dropdown_menu_separator) {
															$$renderer.push("<!--[-->");
															Dropdown_menu_separator($$renderer, {});
															$$renderer.push("<!--]-->");
														} else {
															$$renderer.push("<!--[!-->");
															$$renderer.push("<!--]-->");
														}
														$$renderer.push(` `);
														if (Dropdown_menu_item) {
															$$renderer.push("<!--[-->");
															Dropdown_menu_item($$renderer, {
																onclick: () => {
																	store_set(backgroundColor, currentCellBackgroundColor(editor) || "");
																	openColor = true;
																},
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Set Background color`);
																},
																$$slots: { default: true }
															});
															$$renderer.push("<!--]-->");
														} else {
															$$renderer.push("<!--[!-->");
															$$renderer.push("<!--]-->");
														}
														$$renderer.push(` `);
														if (Dropdown_menu_sub) {
															$$renderer.push("<!--[-->");
															Dropdown_menu_sub($$renderer, {
																children: ($$renderer) => {
																	if (Dropdown_menu_sub_trigger) {
																		$$renderer.push("<!--[-->");
																		Dropdown_menu_sub_trigger($$renderer, {
																			children: ($$renderer) => {
																				$$renderer.push(`<!---->Vertical Align`);
																			},
																			$$slots: { default: true }
																		});
																		$$renderer.push("<!--]-->");
																	} else {
																		$$renderer.push("<!--[!-->");
																		$$renderer.push("<!--]-->");
																	}
																	$$renderer.push(` `);
																	if (Dropdown_menu_sub_content) {
																		$$renderer.push("<!--[-->");
																		Dropdown_menu_sub_content($$renderer, {
																			children: ($$renderer) => {
																				if (Dropdown_menu_item) {
																					$$renderer.push("<!--[-->");
																					Dropdown_menu_item($$renderer, {
																						onclick: () => {
																							formatVerticalAlign("top");
																						},
																						children: ($$renderer) => {
																							Align_vertical_justify_start($$renderer, { size: 16 });
																							$$renderer.push(`<!----> Align Top`);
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
																						onclick: () => {
																							formatVerticalAlign("middle");
																						},
																						children: ($$renderer) => {
																							Align_vertical_justify_center($$renderer, { size: 16 });
																							$$renderer.push(`<!----> Align Middle`);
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
																						onclick: () => {
																							formatVerticalAlign("bottom");
																						},
																						children: ($$renderer) => {
																							Align_vertical_justify_end($$renderer, { size: 16 });
																							$$renderer.push(`<!---->Align Bottom`);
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
				$$renderer.push(`<!--]--></div> `);
				if (Dialog) {
					$$renderer.push("<!--[-->");
					Dialog($$renderer, {
						get open() {
							return openColor;
						},
						set open($$value) {
							openColor = $$value;
							$$settled = false;
						},
						children: ($$renderer) => {
							if (Dialog_content) {
								$$renderer.push("<!--[-->");
								Dialog_content($$renderer, {
									children: ($$renderer) => {
										if (Dialog_header) {
											$$renderer.push("<!--[-->");
											Dialog_header($$renderer, {
												children: ($$renderer) => {
													if (Dialog_title) {
														$$renderer.push("<!--[-->");
														Dialog_title($$renderer, {
															children: ($$renderer) => {
																$$renderer.push(`<!---->Set Color`);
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
										ColorPicker($$renderer, {
											color: store_get($$store_subs ??= {}, "$backgroundColor", backgroundColor) === "#fff" ? "" : store_get($$store_subs ??= {}, "$backgroundColor", backgroundColor),
											onChange: (value) => {
												handleCellBackgroundColor(value);
											}
										});
										$$renderer.push(`<!----> `);
										if (Dialog_footer) {
											$$renderer.push("<!--[-->");
											Dialog_footer($$renderer, {
												children: ($$renderer) => {
													if (Dialog_close) {
														$$renderer.push("<!--[-->");
														Dialog_close($$renderer, {
															type: "button",
															class: buttonVariants({ variant: "outline" }),
															children: ($$renderer) => {
																$$renderer.push(`<!---->Cancel`);
															},
															$$slots: { default: true }
														});
														$$renderer.push("<!--]-->");
													} else {
														$$renderer.push("<!--[!-->");
														$$renderer.push("<!--]-->");
													}
													$$renderer.push(` `);
													if (Dialog_close) {
														$$renderer.push("<!--[-->");
														Dialog_close($$renderer, {
															type: "button",
															class: buttonVariants({ variant: "default" }),
															children: ($$renderer) => {
																$$renderer.push(`<!---->Confirm`);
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
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region src/lib/components/textEditor/Toolbar.svelte
function Toolbar($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		let { children, class: className, $$slots, $$events, ...props } = $$props;
		const editor = getEditor();
		const activeEditor = writable(editor);
		setContext("activeEditor", activeEditor);
		setContext("isBold", writable(false));
		setContext("isItalic", writable(false));
		setContext("isUnderline", writable(false));
		setContext("isStrikethrough", writable(false));
		setContext("isSubscript", writable(false));
		setContext("isSuperscript", writable(false));
		setContext("isCode", writable(false));
		const blockType = writable("paragraph");
		setContext("blockType", blockType);
		setContext("selectedElementKey", writable(null));
		setContext("fontSize", writable("15px"));
		setContext("fontFamily", writable("Arial"));
		setContext("fontColor", writable("#000"));
		setContext("bgColor", writable("#fff"));
		setContext("isRTL", writable(false));
		setContext("codeLanguage", writable(""));
		setContext("codeTheme", writable("one-light"));
		setContext("isLink", writable(false));
		setContext("isImageCaption", writable(false));
		StateStoreRichTextUpdator($$renderer, {});
		$$renderer.push(`<!----> <div${attributes({
			class: clsx(cn("toolbar", className)),
			...props
		})}>`);
		children?.($$renderer, {
			editor,
			activeEditor: store_get($$store_subs ??= {}, "$activeEditor", activeEditor),
			blockType: store_get($$store_subs ??= {}, "$blockType", blockType)
		});
		$$renderer.push(`<!----></div>`);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region src/lib/components/textEditor/columnLayout/ColumnLayoutButton.svelte
function ColumnLayoutButton($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const editor = getEditor();
		let columns = 2;
		function insertButtonLink() {
			editor.update(() => {
				if (jr()) {
					const node = $createColumnLayoutNode(columns);
					Xr([node]);
				}
			});
		}
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (Popover) {
				$$renderer.push("<!--[-->");
				Popover($$renderer, {
					children: ($$renderer) => {
						{
							function child($$renderer, { props }) {
								$$renderer.push(`<button${attributes({
									...props,
									type: "button",
									"aria-label": "button link",
									class: "toolbar-item mx-1"
								})}>`);
								Columns_3_cog($$renderer, { size: "15" });
								$$renderer.push(`<!----></button>`);
							}
							if (Popover_trigger) {
								$$renderer.push("<!--[-->");
								Popover_trigger($$renderer, {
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
						Popover_content($$renderer, {
							children: ($$renderer) => {
								Label($$renderer, {
									children: ($$renderer) => {
										$$renderer.push(`<!---->Columns: `);
										Input($$renderer, {
											type: "number",
											get value() {
												return columns;
											},
											set value($$value) {
												columns = $$value;
												$$settled = false;
											}
										});
										$$renderer.push(`<!---->`);
									},
									$$slots: { default: true }
								});
								$$renderer.push(`<!----> `);
								Button($$renderer, {
									onclick: insertButtonLink,
									children: ($$renderer) => {
										$$renderer.push(`<!---->Create Column Layout`);
									},
									$$slots: { default: true }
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
//#region src/lib/components/textEditor/table/Portal.svelte
function Portal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { target = globalThis.document?.body, children, portalRef = void 0 } = $$props;
		onDestroy(() => {
			if (portalRef?.parentNode) portalRef.parentNode?.removeChild(portalRef);
		});
		$$renderer.push(`<div>`);
		children?.($$renderer);
		$$renderer.push(`<!----></div>`);
		bind_props($$props, { portalRef });
	});
}
//#endregion
//#region src/lib/components/textEditor/table/TableCellResizerPlugin.svelte
function TableCellResizerPlugin($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		getEditor();
		function cssStylesToString(styles) {
			return Object.entries(styles).map(([k, v]) => `${k}:${v}`).join(";");
		}
		derived(() => {
			return {
				bottom: null,
				left: null,
				right: null,
				top: null
			};
		});
		Portal($$renderer, {
			children: ($$renderer) => {
				$$renderer.push(`<div>`);
				$$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></div>`);
			},
			$$slots: { default: true }
		});
		bind_props($$props, { cssStylesToString });
	});
}
//#endregion
//#region src/lib/components/textEditor/Editor.svelte
var defaultText = "{\"root\":{\"children\":[{\"children\":[{\"detail\":0,\"format\":0,\"mode\":\"normal\",\"style\":\"\",\"text\":\"\",\"type\":\"text\",\"version\":1}],\"direction\":\"ltr\",\"format\":\"\",\"indent\":0,\"type\":\"paragraph\",\"version\":1,\"textFormat\":0,\"textStyle\":\"\"}],\"direction\":\"ltr\",\"format\":\"\",\"indent\":0,\"type\":\"root\",\"version\":1}}";
function Editor($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { content = void 0, onChange, editable } = $$props;
		const initialConfig = {
			theme,
			namespace: "my_demo",
			nodes: [
				le,
				ne,
				Pt,
				N,
				w,
				mn,
				We,
				Ae,
				HorizontalRuleNode,
				LayoutContainerNode,
				LayoutItemNode,
				ButtonLinkNode,
				ImageNode,
				ColumnLayoutNode
			],
			onError: (error) => {
				throw error;
			},
			editorState: (editor) => {
				if (!content) editor.setEditorState(editor.parseEditorState(defaultText));
				else editor.setEditorState(editor.parseEditorState(content));
			},
			editable
		};
		let editorContainer = void 0;
		$$renderer.push("<!--[0-->");
		Composer($$renderer, {
			initialConfig,
			children: ($$renderer) => {
				$$renderer.push(`<div${attr_class(clsx(cn("ul editorStyle editor-shell svelte-lexical m-0! rounded-4xl", {
					notEditable: !editable,
					editable
				})), "svelte-pp1pg6")}>`);
				$$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> `);
				if (editable) {
					$$renderer.push(`<!--[0--><div class="relative h-9">`);
					Toolbar($$renderer, {
						class: "absolute! top-0 left-0 w-full",
						children: ($$renderer) => {
							FontFamilyDropDown($$renderer, {});
							$$renderer.push(`<!----> `);
							FontSizeDropDown($$renderer, {});
							$$renderer.push(`<!----> `);
							Divider($$renderer, {});
							$$renderer.push(`<!----> `);
							BoldButton($$renderer, {});
							$$renderer.push(`<!----> `);
							ItalicButton($$renderer, {});
							$$renderer.push(`<!----> `);
							UnderlineButton($$renderer, {});
							$$renderer.push(`<!----> `);
							StrikethroughButton($$renderer, {});
							$$renderer.push(`<!----> `);
							FormatCodeButton($$renderer, {});
							$$renderer.push(`<!----> `);
							ColorpickerText($$renderer, {});
							$$renderer.push(`<!----> `);
							ColorPickerBack($$renderer, {});
							$$renderer.push(`<!----> `);
							InsertLink_1($$renderer, {});
							$$renderer.push(`<!----> `);
							DropDownAlign($$renderer, {});
							$$renderer.push(`<!----> `);
							ImageButton($$renderer, {});
							$$renderer.push(`<!----> `);
							InsertDropDown($$renderer, {
								children: ($$renderer) => {
									InsertHRDropDownItem($$renderer, {});
									$$renderer.push(`<!----> `);
									InsertColumnLayoutDropDownItem($$renderer, {});
									$$renderer.push(`<!---->`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----> `);
							TableButton($$renderer, {});
							$$renderer.push(`<!----> `);
							ButtonLinkButton($$renderer, {});
							$$renderer.push(`<!----> `);
							BlockFormatDropDown($$renderer, {
								children: ($$renderer) => {
									ParagraphDropDownItem($$renderer, {});
									$$renderer.push(`<!----> `);
									HeadingDropDownItem($$renderer, { headingSize: "h1" });
									$$renderer.push(`<!----> `);
									HeadingDropDownItem($$renderer, { headingSize: "h2" });
									$$renderer.push(`<!----> `);
									HeadingDropDownItem($$renderer, { headingSize: "h3" });
									$$renderer.push(`<!----> `);
									BulletDropDrownItem($$renderer, {});
									$$renderer.push(`<!----> `);
									NumberDropDrownItem($$renderer, {});
									$$renderer.push(`<!---->`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----> `);
							InsertColumnsDialog($$renderer, {});
							$$renderer.push(`<!----> `);
							ColumnLayoutButton($$renderer, {});
							$$renderer.push(`<!---->`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----></div>`);
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> <div class="editor-container border-border! bg-transparent! text-card-foreground"><div class="editor-scroller"><div class="editor" role="textbox" tabindex="-1">`);
				ContentEditable($$renderer, {});
				$$renderer.push(`<!----></div></div> `);
				RichTextPlugin($$renderer, {});
				$$renderer.push(`<!----> `);
				ListPlugin($$renderer, {});
				$$renderer.push(`<!----> `);
				LinkPlugin($$renderer, {});
				$$renderer.push(`<!----> `);
				AutoLinkPlugin($$renderer, {});
				$$renderer.push(`<!----> `);
				HistoryPlugin($$renderer, {});
				$$renderer.push(`<!----> `);
				ColumnLayoutPlugin($$renderer, {});
				$$renderer.push(`<!----> `);
				TablePlugin($$renderer, {});
				$$renderer.push(`<!----> `);
				HorizontalRulePlugin($$renderer, {});
				$$renderer.push(`<!----> `);
				TableActionPlugin($$renderer, { anchorElem: editorContainer });
				$$renderer.push(`<!----> `);
				TableCellResizerPlugin($$renderer, {});
				$$renderer.push(`<!----> `);
				OnChangePlugin($$renderer, {
					ignoreHistoryMergeTagChange: false,
					ignoreSelectionChange: true,
					onChange: (e) => {
						let string = JSON.stringify(e.toJSON());
						content = string.replace(/’/g, "'");
						if (onChange) onChange(string);
					}
				});
				$$renderer.push(`<!----></div></div>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!--]-->`);
		bind_props($$props, { content });
	});
}
//#endregion
export { Editor as t };

//# sourceMappingURL=Editor.js.map