import { Ut as escape_html, a as bind_props, h as spread_props, o as derived, r as attributes, u as props_id } from "../../../chunks/server2.js";
import { n as SvelteMap } from "../../../chunks/index-server.js";
import { A as createBitsAttrs, B as mergeProps, D as boolToStr, E as boolToEmptyStrOrUndef, F as attachRef, R as watch, i as noop, k as boolToTrueOrUndef, n as Input, q as boxWith, r as createId, t as Label, z as Context } from "../../../chunks/label.js";
import { i as tv, t as Button } from "../../../chunks/button.js";
import { n as cn, t as Swal2 } from "../../../chunks/utils.js";
import "../../../chunks/forms.js";
import { t as page } from "../../../chunks/state.js";
import { a as Select_item, r as Select_trigger, s as Select_content, t as Select } from "../../../chunks/select.js";
import { t as RovingFocusGroup } from "../../../chunks/roving-focus-group.js";
import { i as Card_footer, o as Card_content, r as Card_header, t as Card } from "../../../chunks/card.js";
import { t as PhoneNumberInput } from "../../../chunks/PhoneNumberInput.js";
//#region node_modules/bits-ui/dist/bits/tabs/tabs.svelte.js
var tabsAttrs = createBitsAttrs({
	component: "tabs",
	parts: [
		"root",
		"list",
		"trigger",
		"content"
	]
});
var TabsRootContext = new Context("Tabs.Root");
var TabsRootState = class TabsRootState {
	static create(opts) {
		return TabsRootContext.set(new TabsRootState(opts));
	}
	opts;
	attachment;
	rovingFocusGroup;
	triggerIds = [];
	valueToTriggerId = new SvelteMap();
	valueToContentId = new SvelteMap();
	constructor(opts) {
		this.opts = opts;
		this.attachment = attachRef(opts.ref);
		this.rovingFocusGroup = new RovingFocusGroup({
			candidateAttr: tabsAttrs.trigger,
			rootNode: this.opts.ref,
			loop: this.opts.loop,
			orientation: this.opts.orientation
		});
	}
	registerTrigger(id, value) {
		this.triggerIds.push(id);
		this.valueToTriggerId.set(value, id);
		return () => {
			this.triggerIds = this.triggerIds.filter((triggerId) => triggerId !== id);
			this.valueToTriggerId.delete(value);
		};
	}
	registerContent(id, value) {
		this.valueToContentId.set(value, id);
		return () => {
			this.valueToContentId.delete(value);
		};
	}
	setValue(v) {
		this.opts.value.current = v;
	}
	#props = derived(() => ({
		id: this.opts.id.current,
		"data-orientation": this.opts.orientation.current,
		[tabsAttrs.root]: "",
		...this.attachment
	}));
	get props() {
		return this.#props();
	}
	set props($$value) {
		return this.#props($$value);
	}
};
var TabsListState = class TabsListState {
	static create(opts) {
		return new TabsListState(opts, TabsRootContext.get());
	}
	opts;
	root;
	attachment;
	#isDisabled = derived(() => this.root.opts.disabled.current);
	constructor(opts, root) {
		this.opts = opts;
		this.root = root;
		this.attachment = attachRef(opts.ref);
	}
	#props = derived(() => ({
		id: this.opts.id.current,
		role: "tablist",
		"aria-orientation": this.root.opts.orientation.current,
		"data-orientation": this.root.opts.orientation.current,
		[tabsAttrs.list]: "",
		"data-disabled": boolToEmptyStrOrUndef(this.#isDisabled()),
		...this.attachment
	}));
	get props() {
		return this.#props();
	}
	set props($$value) {
		return this.#props($$value);
	}
};
var TabsTriggerState = class TabsTriggerState {
	static create(opts) {
		return new TabsTriggerState(opts, TabsRootContext.get());
	}
	opts;
	root;
	attachment;
	#tabIndex = 0;
	#isActive = derived(() => this.root.opts.value.current === this.opts.value.current);
	#isDisabled = derived(() => this.opts.disabled.current || this.root.opts.disabled.current);
	#ariaControls = derived(() => this.root.valueToContentId.get(this.opts.value.current));
	constructor(opts, root) {
		this.opts = opts;
		this.root = root;
		this.attachment = attachRef(opts.ref);
		watch([() => this.opts.id.current, () => this.opts.value.current], ([id, value]) => {
			return this.root.registerTrigger(id, value);
		});
		this.onfocus = this.onfocus.bind(this);
		this.onclick = this.onclick.bind(this);
		this.onkeydown = this.onkeydown.bind(this);
	}
	#activate() {
		if (this.root.opts.value.current === this.opts.value.current) return;
		this.root.setValue(this.opts.value.current);
	}
	onfocus(_) {
		if (this.root.opts.activationMode.current !== "automatic" || this.#isDisabled()) return;
		this.#activate();
	}
	onclick(_) {
		if (this.#isDisabled()) return;
		this.#activate();
	}
	onkeydown(e) {
		if (this.#isDisabled()) return;
		if (e.key === " " || e.key === "Enter") {
			e.preventDefault();
			this.#activate();
			return;
		}
		this.root.rovingFocusGroup.handleKeydown(this.opts.ref.current, e);
	}
	#props = derived(() => ({
		id: this.opts.id.current,
		role: "tab",
		"data-state": getTabDataState(this.#isActive()),
		"data-value": this.opts.value.current,
		"data-orientation": this.root.opts.orientation.current,
		"data-disabled": boolToEmptyStrOrUndef(this.#isDisabled()),
		"aria-selected": boolToStr(this.#isActive()),
		"aria-controls": this.#ariaControls(),
		[tabsAttrs.trigger]: "",
		disabled: boolToTrueOrUndef(this.#isDisabled()),
		tabindex: this.#tabIndex,
		onclick: this.onclick,
		onfocus: this.onfocus,
		onkeydown: this.onkeydown,
		...this.attachment
	}));
	get props() {
		return this.#props();
	}
	set props($$value) {
		return this.#props($$value);
	}
};
var TabsContentState = class TabsContentState {
	static create(opts) {
		return new TabsContentState(opts, TabsRootContext.get());
	}
	opts;
	root;
	attachment;
	#isActive = derived(() => this.root.opts.value.current === this.opts.value.current);
	#ariaLabelledBy = derived(() => this.root.valueToTriggerId.get(this.opts.value.current));
	constructor(opts, root) {
		this.opts = opts;
		this.root = root;
		this.attachment = attachRef(opts.ref);
		watch([() => this.opts.id.current, () => this.opts.value.current], ([id, value]) => {
			return this.root.registerContent(id, value);
		});
	}
	#props = derived(() => ({
		id: this.opts.id.current,
		role: "tabpanel",
		hidden: boolToTrueOrUndef(!this.#isActive()),
		tabindex: this.opts.tabindex.current,
		"data-value": this.opts.value.current,
		"data-state": getTabDataState(this.#isActive()),
		"aria-labelledby": this.#ariaLabelledBy(),
		"data-orientation": this.root.opts.orientation.current,
		[tabsAttrs.content]: "",
		...this.attachment
	}));
	get props() {
		return this.#props();
	}
	set props($$value) {
		return this.#props($$value);
	}
};
function getTabDataState(condition) {
	return condition ? "active" : "inactive";
}
//#endregion
//#region node_modules/bits-ui/dist/bits/tabs/components/tabs.svelte
function Tabs$1($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const uid = props_id($$renderer);
		let { id = createId(uid), ref = null, value = "", onValueChange = noop, orientation = "horizontal", loop = true, activationMode = "automatic", disabled = false, children, child, $$slots, $$events, ...restProps } = $$props;
		const rootState = TabsRootState.create({
			id: boxWith(() => id),
			value: boxWith(() => value, (v) => {
				value = v;
				onValueChange(v);
			}),
			orientation: boxWith(() => orientation),
			loop: boxWith(() => loop),
			activationMode: boxWith(() => activationMode),
			disabled: boxWith(() => disabled),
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
		bind_props($$props, {
			ref,
			value
		});
	});
}
//#endregion
//#region node_modules/bits-ui/dist/bits/tabs/components/tabs-content.svelte
function Tabs_content$1($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const uid = props_id($$renderer);
		let { children, child, id = createId(uid), ref = null, value, tabindex = 0, $$slots, $$events, ...restProps } = $$props;
		const contentState = TabsContentState.create({
			value: boxWith(() => value),
			tabindex: boxWith(() => tabindex ?? 0),
			id: boxWith(() => id),
			ref: boxWith(() => ref, (v) => ref = v)
		});
		const mergedProps = derived(() => mergeProps(restProps, contentState.props));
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
//#region node_modules/bits-ui/dist/bits/tabs/components/tabs-list.svelte
function Tabs_list$1($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const uid = props_id($$renderer);
		let { child, children, id = createId(uid), ref = null, $$slots, $$events, ...restProps } = $$props;
		const listState = TabsListState.create({
			id: boxWith(() => id),
			ref: boxWith(() => ref, (v) => ref = v)
		});
		const mergedProps = derived(() => mergeProps(restProps, listState.props));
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
//#region node_modules/bits-ui/dist/bits/tabs/components/tabs-trigger.svelte
function Tabs_trigger$1($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const uid = props_id($$renderer);
		let { child, children, disabled = false, id = createId(uid), type = "button", value, ref = null, $$slots, $$events, ...restProps } = $$props;
		const triggerState = TabsTriggerState.create({
			id: boxWith(() => id),
			disabled: boxWith(() => disabled ?? false),
			value: boxWith(() => value),
			ref: boxWith(() => ref, (v) => ref = v)
		});
		const mergedProps = derived(() => mergeProps(restProps, triggerState.props, { type }));
		if (child) {
			$$renderer.push("<!--[0-->");
			child($$renderer, { props: mergedProps() });
			$$renderer.push(`<!---->`);
		} else {
			$$renderer.push(`<!--[-1--><button${attributes({ ...mergedProps() })}>`);
			children?.($$renderer);
			$$renderer.push(`<!----></button>`);
		}
		$$renderer.push(`<!--]-->`);
		bind_props($$props, { ref });
	});
}
//#endregion
//#region src/lib/components/ui/tabs/tabs-content.svelte
function Tabs_content($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { ref = null, class: className, $$slots, $$events, ...restProps } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (Tabs_content$1) {
				$$renderer.push("<!--[-->");
				Tabs_content$1($$renderer, spread_props([
					{
						"data-slot": "tabs-content",
						class: cn("text-sm flex-1 outline-none", className)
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
//#region src/lib/components/ui/tabs/tabs-trigger.svelte
function Tabs_trigger($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { ref = null, class: className, $$slots, $$events, ...restProps } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (Tabs_trigger$1) {
				$$renderer.push("<!--[-->");
				Tabs_trigger$1($$renderer, spread_props([
					{
						"data-slot": "tabs-trigger",
						class: cn("gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg:not([class*='size-'])]:size-4 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 relative inline-flex h-[calc(100%_-_1px)] flex-1 items-center justify-center whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0", "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent", "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground", "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100", className)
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
//#region src/lib/components/ui/tabs/tabs.svelte
function Tabs($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { ref = null, value = "", class: className, $$slots, $$events, ...restProps } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (Tabs$1) {
				$$renderer.push("<!--[-->");
				Tabs$1($$renderer, spread_props([
					{
						"data-slot": "tabs",
						class: cn("gap-2 group/tabs flex data-horizontal:flex-col", className)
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
						get value() {
							return value;
						},
						set value($$value) {
							value = $$value;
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
		bind_props($$props, {
			ref,
			value
		});
	});
}
//#endregion
//#region src/lib/components/ui/tabs/tabs-list.svelte
var tabsListVariants = tv({
	base: "rounded-lg p-[3px] group-data-horizontal/tabs:h-9 data-[variant=line]:rounded-none group/tabs-list inline-flex w-fit items-center justify-center text-muted-foreground group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col",
	variants: { variant: {
		default: "bg-muted",
		line: "gap-1 bg-transparent"
	} },
	defaultVariants: { variant: "default" }
});
function Tabs_list($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { ref = null, variant = "default", class: className, $$slots, $$events, ...restProps } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (Tabs_list$1) {
				$$renderer.push("<!--[-->");
				Tabs_list$1($$renderer, spread_props([
					{
						"data-slot": "tabs-list",
						"data-variant": variant,
						class: cn(tabsListVariants({ variant }), className)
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
//#region src/routes/login/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { form } = $$props;
		if (page?.url.searchParams.get("reason") === "not_logged_in") Swal2.fire({
			title: "Not logged in",
			text: "You need to be logged to sign up for trips.",
			icon: "warning"
		});
		let currentSchoolYear = (/* @__PURE__ */ new Date()).getMonth() >= 6 ? (/* @__PURE__ */ new Date()).getFullYear() : (/* @__PURE__ */ new Date()).getFullYear() - 1;
		let year = currentSchoolYear;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<form method="post" action="?/signInEmail"><div class="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12"><div class="w-full max-w-md"><div class="mb-8 text-center"><div class="mx-auto flex items-center justify-center"><img src="/logo.png" alt="Korok" class="w-40 rounded object-contain"/></div> <h1 class="text-5xl font-black tracking-tight text-foreground">Welcome</h1> <p class="mt-3 text-muted-foreground">Sign in to signup for trips.</p></div> `);
			if (Card) {
				$$renderer.push("<!--[-->");
				Card($$renderer, {
					class: "overflow-hidden border-2 border-border bg-card pt-0 shadow-xl",
					children: ($$renderer) => {
						if (Tabs) {
							$$renderer.push("<!--[-->");
							Tabs($$renderer, {
								value: "login",
								children: ($$renderer) => {
									if (Card_header) {
										$$renderer.push("<!--[-->");
										Card_header($$renderer, {
											class: "-m-px border-b-2 border-border bg-secondary/40 px-6 pt-6",
											children: ($$renderer) => {
												if (Tabs_list) {
													$$renderer.push("<!--[-->");
													Tabs_list($$renderer, {
														class: "grid w-full grid-cols-2",
														children: ($$renderer) => {
															if (Tabs_trigger) {
																$$renderer.push("<!--[-->");
																Tabs_trigger($$renderer, {
																	value: "login",
																	class: "font-bold",
																	children: ($$renderer) => {
																		$$renderer.push(`<!---->Login`);
																	},
																	$$slots: { default: true }
																});
																$$renderer.push("<!--]-->");
															} else {
																$$renderer.push("<!--[!-->");
																$$renderer.push("<!--]-->");
															}
															$$renderer.push(` `);
															if (Tabs_trigger) {
																$$renderer.push("<!--[-->");
																Tabs_trigger($$renderer, {
																	value: "register",
																	class: "font-bold",
																	children: ($$renderer) => {
																		$$renderer.push(`<!---->Register`);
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
									if (Card_content) {
										$$renderer.push("<!--[-->");
										Card_content($$renderer, {
											class: "px-6 py-6",
											children: ($$renderer) => {
												if (Tabs_content) {
													$$renderer.push("<!--[-->");
													Tabs_content($$renderer, {
														value: "login",
														children: ($$renderer) => {
															$$renderer.push(`<div class="flex flex-col gap-5"><div>`);
															Label($$renderer, {
																for: "login-email",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Rpi Email`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----> `);
															Input($$renderer, {
																id: "login-email",
																type: "email",
																name: "email",
																autocomplete: "email",
																placeholder: "you@rpi.edu",
																class: "mt-2 h-11"
															});
															$$renderer.push(`<!----></div> <div><div class="flex items-center justify-between">`);
															Label($$renderer, {
																for: "login-password",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Password`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----></div> `);
															Input($$renderer, {
																id: "login-password",
																type: "password",
																name: "password",
																autocomplete: "current-password",
																class: "mt-2 h-11"
															});
															$$renderer.push(`<!----></div> `);
															if (form?.message) $$renderer.push(`<!--[0--><div class="rounded-lg border-2 border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">${escape_html(form.message)}</div>`);
															else $$renderer.push("<!--[-1-->");
															$$renderer.push(`<!--]--> `);
															Button($$renderer, {
																type: "submit",
																class: "h-11 w-full text-base font-bold",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Login`);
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
												if (Tabs_content) {
													$$renderer.push("<!--[-->");
													Tabs_content($$renderer, {
														value: "register",
														children: ($$renderer) => {
															var bind_get = () => year?.toString();
															var bind_set = (v) => year = Number(v);
															$$renderer.push(`<div class="flex flex-col gap-5"><div>`);
															Label($$renderer, {
																for: "register-name",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->First Name`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----> `);
															Input($$renderer, {
																id: "register-name",
																name: "first-name-reg",
																autocomplete: "given-name",
																placeholder: "first name",
																class: "mt-2 h-11"
															});
															$$renderer.push(`<!----></div> <div>`);
															Label($$renderer, {
																for: "register-name",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Last Name`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----> `);
															Input($$renderer, {
																id: "register-name",
																name: "last-name-reg",
																autocomplete: "family-name",
																placeholder: "last name",
																class: "mt-2 h-11"
															});
															$$renderer.push(`<!----></div> <div>`);
															Label($$renderer, {
																for: "register-email",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Rpi Email`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----> `);
															Input($$renderer, {
																id: "register-email",
																type: "email",
																name: "email-reg",
																autocomplete: "email",
																placeholder: "you@rpi.edu",
																class: "mt-2 h-11"
															});
															$$renderer.push(`<!----></div> <div>`);
															Label($$renderer, {
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Class Year`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----> `);
															if (Select) {
																$$renderer.push("<!--[-->");
																Select($$renderer, {
																	get value() {
																		return bind_get();
																	},
																	set value($$value) {
																		bind_set($$value);
																	},
																	type: "single",
																	children: ($$renderer) => {
																		if (Select_trigger) {
																			$$renderer.push("<!--[-->");
																			Select_trigger($$renderer, {
																				class: "mt-2 w-full",
																				children: ($$renderer) => {
																					if (year < 0) $$renderer.push(`<!--[0-->Grad Student`);
																					else if (currentSchoolYear - year === 0) $$renderer.push(`<!--[1-->Freshman`);
																					else if (currentSchoolYear - year === 1) $$renderer.push(`<!--[2-->Sophomore`);
																					else if (currentSchoolYear - year === 2) $$renderer.push(`<!--[3-->Junior`);
																					else if (currentSchoolYear - year === 3) $$renderer.push(`<!--[4-->Senior`);
																					else $$renderer.push(`<!--[-1-->Senior+`);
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
																		if (Select_content) {
																			$$renderer.push("<!--[-->");
																			Select_content($$renderer, {
																				children: ($$renderer) => {
																					if (Select_item) {
																						$$renderer.push("<!--[-->");
																						Select_item($$renderer, {
																							value: currentSchoolYear.toString(),
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->Freshman`);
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
																							value: (currentSchoolYear - 1).toString(),
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->Sophomore`);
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
																							value: (currentSchoolYear - 2).toString(),
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->Junior`);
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
																							value: (currentSchoolYear - 3).toString(),
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->Senior`);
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
																							value: (currentSchoolYear - 4).toString(),
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->Senior+`);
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
																							value: "-1",
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->Grad Student`);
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
															Input($$renderer, {
																id: "register-year-joined",
																type: "number",
																value: year,
																name: "year-joined-reg",
																class: "mt-2 hidden h-11"
															});
															$$renderer.push(`<!----></div> <div>`);
															Label($$renderer, {
																for: "register-phone",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Phone Number`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----> `);
															PhoneNumberInput($$renderer, {
																id: "register-phone",
																type: "tel",
																name: "phone-reg",
																autocomplete: "email",
																placeholder: "123-456-7890",
																class: "mt-2 h-11"
															});
															$$renderer.push(`<!----></div> <div>`);
															Label($$renderer, {
																for: "emergency-register-name",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Emergency Contact Name`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----> `);
															Input($$renderer, {
																id: "emergency-register-name",
																type: "text",
																name: "name-reg-emergency",
																placeholder: "Example Name",
																class: "mt-2 h-11"
															});
															$$renderer.push(`<!----></div> <div>`);
															Label($$renderer, {
																for: "emergency-register-phone",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Emergency Contact Phone Number`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----> `);
															PhoneNumberInput($$renderer, {
																id: "emergency-register-phone",
																type: "tel",
																name: "phone-reg-emergency",
																placeholder: "123-456-7890",
																class: "mt-2 h-11"
															});
															$$renderer.push(`<!----></div> <div>`);
															Label($$renderer, {
																for: "register-password",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Password`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----> `);
															Input($$renderer, {
																id: "register-password",
																type: "password",
																name: "password-reg",
																autocomplete: "new-password",
																class: "mt-2 h-11"
															});
															$$renderer.push(`<!----></div> <div>`);
															Label($$renderer, {
																for: "register-confirm-password",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Confirm Password`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----> `);
															Input($$renderer, {
																id: "register-confirm-password",
																type: "password",
																name: "confirm-password-reg",
																autocomplete: "new-password",
																class: "mt-2 h-11"
															});
															$$renderer.push(`<!----></div> `);
															if (form?.message) $$renderer.push(`<!--[0--><div class="rounded-lg border-2 border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">${escape_html(form.message)}</div>`);
															else $$renderer.push("<!--[-1-->");
															$$renderer.push(`<!--]--> `);
															Button($$renderer, {
																type: "submit",
																formaction: "?/signUpEmail",
																class: "h-11 w-full text-base font-bold",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Create Account`);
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
											},
											$$slots: { default: true }
										});
										$$renderer.push("<!--]-->");
									} else {
										$$renderer.push("<!--[!-->");
										$$renderer.push("<!--]-->");
									}
									$$renderer.push(` `);
									if (Card_footer) {
										$$renderer.push("<!--[-->");
										Card_footer($$renderer, {
											class: "-mb-6.5 border-t-2 border-border bg-background/40 px-6 py-4",
											children: ($$renderer) => {
												$$renderer.push(`<p class="w-full text-center text-xs leading-5 text-muted-foreground">Sign up to register for trips</p>`);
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
			$$renderer.push(` <div class="mt-6 flex items-center justify-center gap-3 text-sm font-bold text-muted-foreground"><span>Find them all</span> <span>•</span> <span>Climb the leaderboard</span></div></div></div></form>`);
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