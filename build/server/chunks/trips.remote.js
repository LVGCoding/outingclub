import { _ as __exportAll, a as db, d as tripParticipants, f as tripStatusValid, i as hasPermission, l as participantStatusValid, m as user, n as getCurrentSession, p as trips, r as getCurrentUser, t as auth, u as tripLeaders } from "./auth.js";
import { c as getRequestEvent } from "./error.js";
import { t as init_remote_functions } from "./remote-functions.js";
import { a as command, n as query } from "./remote.js";
import { Nt as attr, Pt as clsx, Ut as escape_html, a as bind_props, c as ensure_array_like, h as spread_props, mt as snapshot, o as derived, r as attributes, t as attr_class, u as props_id } from "./server2.js";
import { A as createBitsAttrs, B as mergeProps, D as boolToStr, E as boolToEmptyStrOrUndef, F as attachRef, R as watch, c as isHTMLElement, j as getAriaChecked, n as Input, q as boxWith, r as createId, t as Label, z as Context } from "./label.js";
import { t as Button } from "./button.js";
import { n as cn, r as includes } from "./utils.js";
import "./button2.js";
import { t as Icon } from "./Icon.js";
import { t as Check } from "./check.js";
import { n as Radio_group_item, t as Radio_group } from "./radio-group.js";
import { t as Hidden_input } from "./hidden-input.js";
import { n as Grip_vertical, t as Switch } from "./switch.js";
import { t as DraggableList } from "./DraggableList.js";
import { and, eq, inArray, lt, or } from "drizzle-orm";
import * as v from "valibot";
//#region node_modules/@lucide/svelte/dist/icons/minus.svelte
function Minus($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "minus",
		"size": 24,
		"node": [["path", { "d": "M5 12h14" }]]
	} }]));
}
//#endregion
//#region node_modules/bits-ui/dist/bits/checkbox/checkbox.svelte.js
var checkboxAttrs = createBitsAttrs({
	component: "checkbox",
	parts: [
		"root",
		"group",
		"group-label",
		"input"
	]
});
var CheckboxGroupContext = new Context("Checkbox.Group");
var CheckboxRootContext = new Context("Checkbox.Root");
var CheckboxRootState = class CheckboxRootState {
	static create(opts, group = null) {
		return CheckboxRootContext.set(new CheckboxRootState(opts, group));
	}
	opts;
	group;
	#trueName = derived(() => {
		if (this.group && this.group.opts.name.current) return this.group.opts.name.current;
		return this.opts.name.current;
	});
	get trueName() {
		return this.#trueName();
	}
	set trueName($$value) {
		return this.#trueName($$value);
	}
	#trueRequired = derived(() => {
		if (this.group && this.group.opts.required.current) return true;
		return this.opts.required.current;
	});
	get trueRequired() {
		return this.#trueRequired();
	}
	set trueRequired($$value) {
		return this.#trueRequired($$value);
	}
	#trueDisabled = derived(() => {
		if (this.group && this.group.opts.disabled.current) return true;
		return this.opts.disabled.current;
	});
	get trueDisabled() {
		return this.#trueDisabled();
	}
	set trueDisabled($$value) {
		return this.#trueDisabled($$value);
	}
	#trueReadonly = derived(() => {
		if (this.group && this.group.opts.readonly.current) return true;
		return this.opts.readonly.current;
	});
	get trueReadonly() {
		return this.#trueReadonly();
	}
	set trueReadonly($$value) {
		return this.#trueReadonly($$value);
	}
	attachment;
	constructor(opts, group) {
		this.opts = opts;
		this.group = group;
		this.attachment = attachRef(this.opts.ref);
		this.onkeydown = this.onkeydown.bind(this);
		this.onclick = this.onclick.bind(this);
		watch.pre([() => snapshot(this.group?.opts.value.current), () => this.opts.value.current], ([groupValue, value]) => {
			if (!groupValue || !value) return;
			this.opts.checked.current = groupValue.includes(value);
		});
		watch.pre(() => this.opts.checked.current, (checked) => {
			if (!this.group) return;
			if (checked) this.group?.addValue(this.opts.value.current);
			else this.group?.removeValue(this.opts.value.current);
		});
	}
	onkeydown(e) {
		if (this.trueDisabled || this.trueReadonly) return;
		if (e.key === "Enter") {
			e.preventDefault();
			if (this.opts.type.current === "submit") e.currentTarget.closest("form")?.requestSubmit();
			return;
		}
		if (e.key === " ") {
			e.preventDefault();
			this.#toggle();
		}
	}
	#toggle() {
		if (this.opts.indeterminate.current) {
			this.opts.indeterminate.current = false;
			this.opts.checked.current = true;
		} else this.opts.checked.current = !this.opts.checked.current;
	}
	onclick(e) {
		if (this.trueDisabled || this.trueReadonly) return;
		if (this.opts.type.current === "submit") {
			this.#toggle();
			return;
		}
		e.preventDefault();
		this.#toggle();
	}
	#snippetProps = derived(() => ({
		checked: this.opts.checked.current,
		indeterminate: this.opts.indeterminate.current
	}));
	get snippetProps() {
		return this.#snippetProps();
	}
	set snippetProps($$value) {
		return this.#snippetProps($$value);
	}
	#props = derived(() => ({
		id: this.opts.id.current,
		role: "checkbox",
		type: this.opts.type.current,
		disabled: this.trueDisabled,
		"aria-checked": getAriaChecked(this.opts.checked.current, this.opts.indeterminate.current),
		"aria-required": boolToStr(this.trueRequired),
		"aria-readonly": boolToStr(this.trueReadonly),
		"data-disabled": boolToEmptyStrOrUndef(this.trueDisabled),
		"data-readonly": boolToEmptyStrOrUndef(this.trueReadonly),
		"data-state": getCheckboxDataState(this.opts.checked.current, this.opts.indeterminate.current),
		[checkboxAttrs.root]: "",
		onclick: this.onclick,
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
var CheckboxInputState = class CheckboxInputState {
	static create() {
		return new CheckboxInputState(CheckboxRootContext.get());
	}
	root;
	#trueChecked = derived(() => {
		if (!this.root.group) return this.root.opts.checked.current;
		if (this.root.opts.value.current !== void 0 && this.root.group.opts.value.current.includes(this.root.opts.value.current)) return true;
		return false;
	});
	get trueChecked() {
		return this.#trueChecked();
	}
	set trueChecked($$value) {
		return this.#trueChecked($$value);
	}
	#shouldRender = derived(() => Boolean(this.root.trueName));
	get shouldRender() {
		return this.#shouldRender();
	}
	set shouldRender($$value) {
		return this.#shouldRender($$value);
	}
	constructor(root) {
		this.root = root;
		this.onfocus = this.onfocus.bind(this);
	}
	onfocus(_) {
		if (!isHTMLElement(this.root.opts.ref.current)) return;
		this.root.opts.ref.current.focus();
	}
	#props = derived(() => ({
		type: "checkbox",
		checked: this.root.opts.checked.current === true,
		disabled: this.root.trueDisabled,
		required: this.root.trueRequired,
		name: this.root.trueName,
		form: this.root.opts.form.current,
		value: this.root.opts.value.current,
		readonly: this.root.trueReadonly,
		onfocus: this.onfocus
	}));
	get props() {
		return this.#props();
	}
	set props($$value) {
		return this.#props($$value);
	}
};
function getCheckboxDataState(checked, indeterminate) {
	if (indeterminate) return "indeterminate";
	return checked ? "checked" : "unchecked";
}
//#endregion
//#region node_modules/bits-ui/dist/bits/checkbox/components/checkbox-input.svelte
function Checkbox_input($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const inputState = CheckboxInputState.create();
		if (inputState.shouldRender) {
			$$renderer.push("<!--[0-->");
			Hidden_input($$renderer, spread_props([inputState.props]));
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
//#endregion
//#region node_modules/bits-ui/dist/bits/checkbox/components/checkbox.svelte
function Checkbox$1($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const uid = props_id($$renderer);
		let { checked = false, ref = null, onCheckedChange, children, disabled = false, required = false, name = void 0, form = void 0, value = "on", id = createId(uid), indeterminate = false, onIndeterminateChange, child, type = "button", readonly, $$slots, $$events, ...restProps } = $$props;
		const group = CheckboxGroupContext.getOr(null);
		if (group && value) {
			if (group.opts.value.current.includes(value)) checked = true;
			else checked = false;
		}
		watch.pre(() => value, () => {
			if (group && value) {
				if (group.opts.value.current.includes(value)) checked = true;
				else checked = false;
			}
		});
		const rootState = CheckboxRootState.create({
			checked: boxWith(() => checked, (v) => {
				checked = v;
				onCheckedChange?.(v);
			}),
			disabled: boxWith(() => disabled ?? false),
			required: boxWith(() => required),
			name: boxWith(() => name),
			form: boxWith(() => form),
			value: boxWith(() => value),
			id: boxWith(() => id),
			ref: boxWith(() => ref, (v) => ref = v),
			indeterminate: boxWith(() => indeterminate, (v) => {
				indeterminate = v;
				onIndeterminateChange?.(v);
			}),
			type: boxWith(() => type),
			readonly: boxWith(() => Boolean(readonly))
		}, group);
		const mergedProps = derived(() => mergeProps({ ...restProps }, rootState.props));
		if (child) {
			$$renderer.push("<!--[0-->");
			child($$renderer, {
				props: mergedProps(),
				...rootState.snippetProps
			});
			$$renderer.push(`<!---->`);
		} else {
			$$renderer.push(`<!--[-1--><button${attributes({ ...mergedProps() })}>`);
			children?.($$renderer, rootState.snippetProps);
			$$renderer.push(`<!----></button>`);
		}
		$$renderer.push(`<!--]--> `);
		Checkbox_input($$renderer, {});
		$$renderer.push(`<!---->`);
		bind_props($$props, {
			checked,
			ref,
			indeterminate
		});
	});
}
//#endregion
//#region src/lib/components/ui/textarea/textarea.svelte
function Textarea($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { ref = null, value = void 0, class: className, "data-slot": dataSlot = "textarea", $$slots, $$events, ...restProps } = $$props;
		$$renderer.push(`<textarea${attributes({
			"data-slot": dataSlot,
			class: clsx(cn("border-input dark:bg-input/30 focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 rounded-md border bg-transparent px-2.5 py-2 text-base shadow-xs transition-[color,box-shadow] focus-visible:ring-3 aria-invalid:ring-3 md:text-sm flex field-sizing-content min-h-16 w-full outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50", className)),
			...restProps
		})}>`);
		const $$body = escape_html(value);
		if ($$body) $$renderer.push(`${$$body}`);
		$$renderer.push(`</textarea>`);
		bind_props($$props, {
			ref,
			value
		});
	});
}
//#endregion
//#region src/lib/components/ui/checkbox/checkbox.svelte
function Checkbox($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { ref = null, checked = false, indeterminate = false, class: className, $$slots, $$events, ...restProps } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			{
				function children($$renderer, { checked, indeterminate }) {
					$$renderer.push(`<div data-slot="checkbox-indicator" class="[&amp;>svg]:size-3.5 grid place-content-center text-current transition-none">`);
					if (checked) {
						$$renderer.push("<!--[0-->");
						Check($$renderer, {});
					} else if (indeterminate) {
						$$renderer.push("<!--[1-->");
						Minus($$renderer, {});
					} else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--></div>`);
				}
				if (Checkbox$1) {
					$$renderer.push("<!--[-->");
					Checkbox$1($$renderer, spread_props([
						{
							"data-slot": "checkbox",
							class: cn("border-input dark:bg-input/30 data-checked:bg-primary data-checked:text-primary-foreground dark:data-checked:bg-primary data-checked:border-primary aria-invalid:aria-checked:border-primary aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 flex size-4 items-center justify-center rounded-[4px] border shadow-xs transition-shadow group-has-disabled/field:opacity-50 focus-visible:ring-3 aria-invalid:ring-3 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input group-has-[:focus-visible]/field-label:data-checked:border-primary peer relative shrink-0 outline-none after:absolute after:-inset-x-3 after:-inset-y-2 disabled:cursor-not-allowed disabled:opacity-50", className)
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
							get checked() {
								return checked;
							},
							set checked($$value) {
								checked = $$value;
								$$settled = false;
							},
							get indeterminate() {
								return indeterminate;
							},
							set indeterminate($$value) {
								indeterminate = $$value;
								$$settled = false;
							},
							children,
							$$slots: { default: true }
						}
					]));
					$$renderer.push("<!--]-->");
				} else {
					$$renderer.push("<!--[!-->");
					$$renderer.push("<!--]-->");
				}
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
			checked,
			indeterminate
		});
	});
}
//#endregion
//#region src/lib/components/FormElement.svelte
function FormElement($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { editMode = false, element = void 0, response = void 0, validate = false, valid = false } = $$props;
		let touched = derived(() => false);
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			Label($$renderer, {
				class: "",
				children: ($$renderer) => {
					if (editMode) {
						$$renderer.push(`<!--[0--><input placeholder="title" class="rounded bg-card p-1"${attr("value", element.label)}/> `);
						Label($$renderer, {
							children: ($$renderer) => {
								Switch($$renderer, {
									get checked() {
										return element.required;
									},
									set checked($$value) {
										element.required = $$value;
										$$settled = false;
									}
								});
								$$renderer.push(`<!---->Required`);
							},
							$$slots: { default: true }
						});
						$$renderer.push(`<!---->`);
					} else {
						$$renderer.push(`<!--[-1-->${escape_html(element.label)} `);
						if (element.required) $$renderer.push(`<!--[0--><p class="text-red-700" title="required">*</p>`);
						else $$renderer.push("<!--[-1-->");
						$$renderer.push(`<!--]-->`);
					}
					$$renderer.push(`<!--]-->`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----> `);
			if (touched() && !valid && validate) $$renderer.push(`<!--[0--><p class="text-red-700">This field is required</p>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (element.type === "text" || element.type === "date" || element.type === "number") {
				$$renderer.push("<!--[0-->");
				Input($$renderer, {
					onblur: () => touched(true),
					disabled: editMode,
					onchange: (e) => {
						valid = e.currentTarget.value.trim().length > 0;
						if (!includes([
							"text",
							"date",
							"number"
						], element.type)) return;
						response = {
							label: element.label,
							type: element.type,
							value: e.currentTarget.value
						};
					},
					value: response?.value ?? "",
					type: element.type
				});
			} else if (element.type === "textarea") {
				$$renderer.push("<!--[1-->");
				Textarea($$renderer, {
					disabled: editMode,
					onblur: () => touched(true),
					onchange: (e) => {
						valid = e.currentTarget.value.trim().length > 0;
						if (element.type !== "textarea") return;
						response = {
							label: element.label,
							type: element.type,
							value: e.currentTarget.value
						};
					},
					value: response?.value ?? ""
				});
			} else if (element.type === "radio" && !Array.isArray(response?.value)) {
				$$renderer.push("<!--[2-->");
				if (Radio_group) {
					$$renderer.push("<!--[-->");
					Radio_group($$renderer, {
						onValueChange: (value) => {
							if (element.type !== "radio") return;
							valid = true;
							response = {
								label: element.label,
								type: element.type,
								value
							};
						},
						value: response?.value ?? "",
						children: ($$renderer) => {
							if (editMode) {
								$$renderer.push("<!--[0-->");
								{
									function card($$renderer, { cardProps, item, handelProps, index }) {
										$$renderer.push(`<div${attributes({
											...cardProps,
											class: clsx(cn("flex items-center space-x-2", cardProps.class))
										})}>`);
										Grip_vertical($$renderer, spread_props([handelProps, { class: cn("mr-1", handelProps.class) }]));
										$$renderer.push(`<!----> `);
										if (Radio_group_item) {
											$$renderer.push("<!--[-->");
											Radio_group_item($$renderer, {
												disabled: editMode,
												value: item.value,
												id: `r${cardProps.index}`
											});
											$$renderer.push("<!--]-->");
										} else {
											$$renderer.push("<!--[!-->");
											$$renderer.push("<!--]-->");
										}
										$$renderer.push(` `);
										Label($$renderer, {
											for: `r${cardProps.index}`,
											children: ($$renderer) => {
												$$renderer.push(`<input class="rounded bg-card p-1"${attr("value", item.value)}/>`);
											},
											$$slots: { default: true }
										});
										$$renderer.push(`<!----> `);
										Button($$renderer, {
											size: "xs",
											variant: "outline",
											onclick: () => {
												element.options.splice(index, 1);
											},
											children: ($$renderer) => {
												$$renderer.push(`<!---->-`);
											},
											$$slots: { default: true }
										});
										$$renderer.push(`<!----></div>`);
									}
									DraggableList($$renderer, {
										get items() {
											return element.options;
										},
										set items($$value) {
											element.options = $$value;
											$$settled = false;
										},
										card,
										$$slots: { card: true }
									});
								}
								$$renderer.push(`<!----> <div${attr_class(clsx(cn("flex items-center space-x-2")))}>`);
								Button($$renderer, {
									size: "xs",
									variant: "outline",
									onclick: () => {
										element.options.push({
											value: "",
											id: Math.random(),
											order: element.options.length
										});
									},
									children: ($$renderer) => {
										$$renderer.push(`<!---->+`);
									},
									$$slots: { default: true }
								});
								$$renderer.push(`<!----> `);
								Label($$renderer, {
									children: ($$renderer) => {
										$$renderer.push(`<!---->Add Option`);
									},
									$$slots: { default: true }
								});
								$$renderer.push(`<!----></div>`);
							} else {
								$$renderer.push(`<!--[-1--><!--[-->`);
								const each_array = ensure_array_like(element.options);
								for (let i = 0, $$length = each_array.length; i < $$length; i++) {
									let option = each_array[i];
									$$renderer.push(`<div class="flex items-center space-x-2">`);
									if (Radio_group_item) {
										$$renderer.push("<!--[-->");
										Radio_group_item($$renderer, {
											value: option.value,
											id: `r${i}`
										});
										$$renderer.push("<!--]-->");
									} else {
										$$renderer.push("<!--[!-->");
										$$renderer.push("<!--]-->");
									}
									$$renderer.push(` `);
									Label($$renderer, {
										for: `r${i}`,
										children: ($$renderer) => {
											$$renderer.push(`<!---->${escape_html(option.value)}`);
										},
										$$slots: { default: true }
									});
									$$renderer.push(`<!----></div>`);
								}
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
			} else if (element.type === "checkbox") {
				$$renderer.push(`<!--[3--><div>`);
				if (editMode) {
					$$renderer.push("<!--[0-->");
					{
						function card($$renderer, { cardProps, item, handelProps, index }) {
							$$renderer.push(`<div${attributes({
								...cardProps,
								class: clsx(cn("flex items-center space-x-2", cardProps.class))
							})}>`);
							Grip_vertical($$renderer, spread_props([handelProps, { class: cn("mr-1", handelProps.class) }]));
							$$renderer.push(`<!----> `);
							Checkbox($$renderer, {
								disabled: editMode,
								value: item.value,
								id: `r${cardProps.index}`
							});
							$$renderer.push(`<!----> `);
							Label($$renderer, {
								for: `r${cardProps.index}`,
								children: ($$renderer) => {
									$$renderer.push(`<input class="rounded bg-card p-1"${attr("value", item.value)}/>`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----> `);
							Button($$renderer, {
								size: "xs",
								variant: "outline",
								onclick: () => {
									element.options.splice(index, 1);
								},
								children: ($$renderer) => {
									$$renderer.push(`<!---->-`);
								},
								$$slots: { default: true }
							});
							$$renderer.push(`<!----></div>`);
						}
						DraggableList($$renderer, {
							get items() {
								return element.options;
							},
							set items($$value) {
								element.options = $$value;
								$$settled = false;
							},
							card,
							$$slots: { card: true }
						});
					}
					$$renderer.push(`<!----> <div${attr_class(clsx(cn("flex items-center space-x-2")))}>`);
					Button($$renderer, {
						size: "xs",
						variant: "outline",
						onclick: () => {
							element.options.push({
								value: "",
								id: Math.random(),
								order: element.options.length
							});
						},
						children: ($$renderer) => {
							$$renderer.push(`<!---->+`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----> `);
					Label($$renderer, {
						children: ($$renderer) => {
							$$renderer.push(`<!---->Add Option`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----></div>`);
				} else {
					$$renderer.push(`<!--[-1--><!--[-->`);
					const each_array_1 = ensure_array_like(element.options);
					for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
						let option = each_array_1[i];
						$$renderer.push(`<div class="flex items-center space-x-2">`);
						Checkbox($$renderer, {
							disabled: editMode,
							checked: response?.value?.includes(option.value),
							onCheckedChange: (e) => {
								touched(true);
								valid = true;
								if (!response) response = {
									label: element.label,
									type: "checkbox",
									value: []
								};
								if (element.type !== "checkbox" || !Array.isArray(response?.value)) return;
								response.value = e ? [...response.value, option.value] : response.value.filter((o) => o !== option.value);
							},
							id: `r${i}`
						});
						$$renderer.push(`<!----> `);
						Label($$renderer, {
							for: `r${i}`,
							children: ($$renderer) => {
								$$renderer.push(`<!---->${escape_html(option.value)}`);
							},
							$$slots: { default: true }
						});
						$$renderer.push(`<!----></div>`);
					}
					$$renderer.push(`<!--]-->`);
				}
				$$renderer.push(`<!--]--></div>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
		bind_props($$props, {
			element,
			response,
			valid
		});
	});
}
//#endregion
//#region src/routes/query/trips.remote.ts
var trips_remote_exports = /* @__PURE__ */ __exportAll({
	addLeader: () => addLeader,
	createTrip: () => createTrip,
	deleteTrip: () => deleteTrip,
	deleteUser: () => deleteUser,
	getCurrentUserQuery: () => getCurrentUserQuery,
	getLeaders: () => getLeaders,
	getTrip: () => getTrip,
	getTripLeader: () => getTripLeader,
	getTripParticipants: () => getTripParticipants,
	getTrips: () => getTrips,
	getTripsLeader: () => getTripsLeader,
	getUsers: () => getUsers,
	removeLeader: () => removeLeader,
	removeOldUsers: () => removeOldUsers,
	signUp: () => signUp,
	updateCurrentUser: () => updateCurrentUser,
	updateFormElements: () => updateFormElements,
	updateParticipantStatus: () => updateParticipantStatus,
	updateParticipantStatusBulk: () => updateParticipantStatusBulk,
	updateTrip: () => updateTrip,
	updateTripStatus: () => updateTripStatus,
	updateUser: () => updateUser,
	updateUserNotes: () => updateUserNotes,
	updateUserPaid: () => updateUserPaid,
	updateUserPassword: () => updateUserPassword
});
var getTrips = /* @__PURE__ */ query(async () => {
	return await db.query.trips.findMany({
		columns: {
			activity: true,
			description: true,
			time: true,
			title: true,
			id: true
		},
		with: { leaders: {
			columns: {},
			with: { users: true }
		} },
		where: eq(trips.status, "pending")
	});
});
var createTrip = /* @__PURE__ */ command(async () => {
	const u = await getCurrentUser();
	if (!u || !await hasPermission({ trip: ["create"] }, u?.id)) throw new Error("Permission Denied");
	const id = crypto.randomUUID();
	if ((await db.insert(trips).values({
		activity: "Backpacking",
		description: "",
		time: /* @__PURE__ */ new Date(),
		title: "Hike",
		status: "hidden",
		id,
		formElements: []
	})).lastInsertRowid) await db.insert(tripLeaders).values({
		tripId: id,
		userId: u.id
	});
	return id;
});
var getTrip = /* @__PURE__ */ query(v.object({ id: v.string() }), async ({ id }) => {
	const user = await getCurrentUser();
	if (!user) throw new Error("User not found");
	const test = await db.query.tripParticipants.findMany({});
	console.log(test);
	const tripFound = await db.query.trips.findFirst({
		where: eq(trips.id, id),
		columns: {
			activity: true,
			description: true,
			time: true,
			title: true,
			id: true,
			formElements: true,
			password: true
		},
		with: {
			leaders: {
				columns: {},
				with: { users: true }
			},
			tripParticipants: { where: eq(tripParticipants.userId, user.id) }
		}
	});
	return {
		...tripFound,
		hasPassword: !!tripFound?.password,
		password: "",
		formElements: tripFound?.formElements
	};
});
var signUp = /* @__PURE__ */ command(v.object({
	tripId: v.string(),
	formData: v.unknown(),
	password: v.union([v.string(), v.null()])
}), async ({ tripId, formData, password }) => {
	const trip = await db.query.trips.findFirst({
		where: eq(trips.id, tripId),
		columns: {
			status: true,
			password: true
		}
	});
	if (trip?.status !== "pending") return "This trip is not open for sign-up";
	if (trip?.password !== password) return "That is the wrong password my friend";
	const user = await getCurrentUser();
	if (!user) return "User not found";
	if (!inUserPayperiod(user.paidDuesEnd)) return "Pay your dues man";
	if (!await hasPermission({ trip: ["signup"] }, user?.id)) return "You do not have permission to signup";
	if (await db.query.tripParticipants.findFirst({ where: and(eq(tripParticipants.tripId, tripId), eq(tripParticipants.userId, user.id)) })) return "User is already signed up";
	await db.insert(tripParticipants).values({
		tripId,
		userId: user.id,
		formData
	});
	return true;
});
var getTripsLeader = /* @__PURE__ */ query(async () => {
	if (!await hasPermission({ trip: ["manage"] })) throw new Error("Permission Denied");
	return await db.query.trips.findMany({
		columns: {
			activity: true,
			description: true,
			time: true,
			title: true,
			id: true,
			status: true,
			password: true
		},
		with: { leaders: {
			columns: {},
			with: { users: true }
		} }
	});
});
var getTripLeader = /* @__PURE__ */ query(v.object({ id: v.string() }), async ({ id }) => {
	if (!await hasPermission({ trip: ["manage"] })) throw new Error("Permission Denied");
	const tripFound = await db.query.trips.findFirst({
		where: eq(trips.id, id),
		columns: {
			activity: true,
			description: true,
			time: true,
			title: true,
			id: true,
			formElements: true,
			status: true,
			password: true
		},
		with: { leaders: {
			columns: {},
			with: { users: true }
		} }
	});
	return {
		...tripFound,
		formElements: tripFound?.formElements
	};
});
var updateTrip = /* @__PURE__ */ command(v.object({
	id: v.string(),
	title: v.string(),
	activity: v.string(),
	description: v.string(),
	password: v.union([v.string(), v.null()]),
	time: v.date()
}), async ({ id, title, activity, description, time, password }) => {
	if (!await hasPermission({ trip: ["update"] })) throw new Error("Permission Denied");
	await db.update(trips).set({
		title,
		activity,
		description,
		time,
		password
	}).where(eq(trips.id, id));
	return true;
});
var updateFormElements = /* @__PURE__ */ command(v.object({
	id: v.string(),
	formElements: v.unknown()
}), async ({ id, formElements }) => {
	if (!await hasPermission({ trip: ["update"] })) throw new Error("Permission Denied");
	await db.update(trips).set({ formElements }).where(eq(trips.id, id));
	return true;
});
var deleteTrip = /* @__PURE__ */ command(v.object({ id: v.string() }), async ({ id }) => {
	if (!await hasPermission({ trip: ["delete"] })) throw new Error("Permission Denied");
	await db.delete(tripLeaders).where(eq(tripLeaders.tripId, id));
	await db.delete(tripParticipants).where(eq(tripParticipants.tripId, id));
	await db.delete(trips).where(eq(trips.id, id));
	return true;
});
var getLeaders = /* @__PURE__ */ query(async () => {
	if (!await hasPermission({ trip: ["manage"] })) throw new Error("Permission Denied");
	return await db.query.user.findMany({
		columns: {
			id: true,
			name: true,
			email: true,
			phoneNumber: true
		},
		where: or(eq(user.role, "leader"), eq(user.role, "admin"))
	});
});
var addLeader = /* @__PURE__ */ command(v.object({
	tripId: v.string(),
	userId: v.string()
}), async ({ tripId, userId }) => {
	if (!await hasPermission({ trip: ["create"] })) throw new Error("Permission Denied");
	if (!await db.query.user.findFirst({ where: and(eq(user.id, userId), eq(user.role, "leader")) })) return "Could not find leader";
	await db.insert(tripLeaders).values({
		tripId,
		userId
	});
	return true;
});
var removeLeader = /* @__PURE__ */ command(v.object({
	tripId: v.string(),
	userId: v.string()
}), async ({ tripId, userId }) => {
	const u = await getCurrentUser();
	if (!await hasPermission({ trip: ["create"] }, u?.id)) throw new Error("Permission Denied");
	await db.delete(tripLeaders).where(and(eq(tripLeaders.tripId, tripId), eq(tripLeaders.userId, userId)));
	return true;
});
var getTripParticipants = /* @__PURE__ */ query(v.object({ id: v.string() }), async ({ id }) => {
	if (!await hasPermission({ trip: ["manage"] })) throw new Error("Permission Denied");
	const trip = await db.query.trips.findFirst({
		where: eq(trips.id, id),
		columns: {
			id: true,
			title: true,
			activity: true,
			time: true,
			formElements: true
		},
		with: { leaders: { with: { users: { columns: {
			id: true,
			name: true,
			email: true,
			phoneNumber: true,
			emergencyContact: true,
			emergencyContactNumber: true
		} } } } }
	});
	if (!trip) throw new Error("Trip not found");
	const participants = await db.query.tripParticipants.findMany({
		where: eq(tripParticipants.tripId, id),
		columns: {
			id: true,
			userId: true,
			status: true,
			formData: true
		},
		with: { users: { columns: {
			id: true,
			name: true,
			email: true,
			phoneNumber: true,
			image: true,
			yearJoined: true,
			notes: true,
			emergencyContact: true,
			emergencyContactNumber: true
		} } }
	});
	const userIds = participants.map((p) => p.userId);
	if (userIds.length === 0) return {
		trip,
		participants: []
	};
	const history = await db.query.tripParticipants.findMany({
		where: inArray(tripParticipants.userId, userIds),
		columns: {
			userId: true,
			status: true
		},
		with: { trips: { columns: {
			id: true,
			title: true,
			activity: true,
			time: true,
			status: true
		} } }
	});
	return {
		trip,
		participants: participants.map((participant) => {
			const userHistory = history.filter((h) => h.userId === participant.userId);
			const attendedTrips = userHistory.filter((h) => h.status === "attended");
			const cancelledTrips = userHistory.filter((h) => h.status === "cancelled");
			const noShowTrips = userHistory.filter((h) => h.status === "no_show");
			const activityCounts = Object.entries(Object.groupBy(attendedTrips, (h) => h.trips.activity)).map(([activity, trips]) => ({
				activity,
				count: trips?.length ?? 0
			}));
			const currentActivityTrips = attendedTrips.filter((h) => h.trips.activity === trip.activity);
			const sortedTrips = [...attendedTrips].sort((a, b) => b.trips.time.getTime() - a.trips.time.getTime());
			return {
				id: participant.id,
				user: participant.users,
				signup: {
					status: participant.status,
					formData: participant.formData
				},
				history: {
					totalTrips: attendedTrips.length,
					activityCounts,
					currentActivityTrips: currentActivityTrips.length,
					cancelledTrips: cancelledTrips.length,
					noShowTrips: noShowTrips.length,
					firstTrip: sortedTrips.at(-1)?.trips.time ?? null,
					lastTrip: sortedTrips.at(0)?.trips.time ?? null
				},
				isNewToActivity: currentActivityTrips.length === 0
			};
		})
	};
});
var updateTripStatus = /* @__PURE__ */ command(v.object({
	id: v.string(),
	status: tripStatusValid
}), async ({ id, status }) => {
	if (!await hasPermission({ trip: ["update"] })) throw new Error("Permission Denied");
	if (!await db.query.trips.findFirst({ where: eq(trips.id, id) })) return;
	if (status === "completed") await db.update(tripParticipants).set({ status: "attended" }).where(and(eq(tripParticipants.tripId, id), eq(tripParticipants.status, "accepted")));
	await db.update(trips).set({ status }).where(eq(trips.id, id));
	return { success: true };
});
var updateParticipantStatus = /* @__PURE__ */ command(v.object({
	participantId: v.string(),
	status: participantStatusValid
}), async ({ participantId, status }) => {
	if (!await hasPermission({ trip: ["manage"] })) throw new Error("Permission Denied");
	if (!await db.query.tripParticipants.findFirst({
		where: eq(tripParticipants.id, participantId),
		columns: { id: true }
	})) throw new Error("Participant not found");
	await db.update(tripParticipants).set({ status }).where(eq(tripParticipants.id, participantId));
	return true;
});
var updateParticipantStatusBulk = /* @__PURE__ */ command(v.object({
	participantId: v.array(v.string()),
	status: participantStatusValid
}), async ({ participantId, status }) => {
	if (!await hasPermission({ trip: ["manage"] })) throw new Error("Permission Denied");
	await db.update(tripParticipants).set({ status }).where(inArray(tripParticipants.id, participantId));
	return true;
});
var updateUserPassword = /* @__PURE__ */ command(v.object({
	userId: v.string(),
	password: v.string()
}), async ({ userId, password }) => {
	const event = getRequestEvent();
	await auth.api.setUserPassword({
		body: {
			userId,
			newPassword: password
		},
		headers: event.request.headers
	});
});
var getUsers = /* @__PURE__ */ query(async () => {
	if (!await hasPermission({ user: ["view"] })) throw new Error("Permission Denied");
	return (await db.query.user.findMany({ columns: {
		createdAt: true,
		email: true,
		id: true,
		name: true,
		notes: true,
		phoneNumber: true,
		role: true,
		yearJoined: true,
		paidDuesEnd: true
	} })).map((el) => ({
		...el,
		paidDues: inUserPayperiod(el.paidDuesEnd)
	}));
});
var updateUser = /* @__PURE__ */ command(v.object({
	id: v.string(),
	name: v.string(),
	email: v.string(),
	phoneNumber: v.string(),
	notes: v.string(),
	role: v.picklist([
		"member",
		"admin",
		"leader",
		"viewer"
	]),
	yearJoined: v.number()
}), async ({ id, name, email, phoneNumber, notes, role, yearJoined }) => {
	if (!await hasPermission({ user: ["update"] })) throw new Error("You dont have permission to do that");
	if (!await db.query.user.findFirst({
		where: eq(user.id, id),
		columns: { id: true }
	})) throw new Error("User not found");
	await db.update(user).set({
		name,
		email,
		phoneNumber,
		notes,
		role,
		yearJoined
	}).where(eq(user.id, id));
});
var updateUserNotes = /* @__PURE__ */ command(v.object({
	id: v.string(),
	notes: v.string()
}), async ({ id, notes }) => {
	if (!await hasPermission({ user: ["updateNotes"] })) throw new Error("You dont have permission to do that");
	if (!await db.query.user.findFirst({
		where: eq(user.id, id),
		columns: { id: true }
	})) throw new Error("User not found");
	await db.update(user).set({ notes }).where(eq(user.id, id));
});
var updateUserPaid = /* @__PURE__ */ command(v.object({
	id: v.string(),
	paid: v.boolean(),
	semesters: v.union([v.literal(1), v.literal(2)])
}), async ({ id, paid, semesters }) => {
	if (!await hasPermission({ user: ["update"] })) throw new Error("You dont have permission to do that");
	if (!await db.query.user.findFirst({
		where: eq(user.id, id),
		columns: { id: true }
	})) throw new Error("User not found");
	const month = (/* @__PURE__ */ new Date()).getMonth();
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	let ending = "";
	if (!paid) ending = "1999/10";
	else if (month >= 7 && month <= 11) {
		if (semesters === 2) ending = year + 1 + "/4";
		else ending = year + "/11";
	} else if (semesters === 2) ending = "";
	else if (month >= 0 && month < 4) ending = year + "/4";
	else if (month >= 0 && month < 7) ending = year + "/7";
	if (ending === "") throw new Error("Invaild pay period");
	await db.update(user).set({ paidDuesEnd: ending }).where(eq(user.id, id));
});
var deleteUser = /* @__PURE__ */ command(v.object({ userId: v.string() }), async ({ userId }) => {
	if (!await hasPermission({ user: ["delete"] })) throw new Error("I can't let you do that dave");
	const event = getRequestEvent();
	await auth.api.removeUser({
		body: { userId },
		headers: event.request.headers
	});
});
function inUserPayperiod(paidEnd) {
	const split = paidEnd.split("/");
	const date = /* @__PURE__ */ new Date();
	if (split.length !== 2) return false;
	if (Number(split[0]) < date.getFullYear()) return false;
	if (Number(split[0]) === date.getFullYear() && Number(split[1]) < date.getMonth()) return false;
	return true;
}
var removeOldUsers = /* @__PURE__ */ command(async () => {
	if (!await hasPermission({ user: ["delete"] })) throw new Error("I can't let you do that dave");
	const oneYearAgoMs = /* @__PURE__ */ new Date(Date.now() - 63072e6);
	await db.delete(user).where(lt(user.lastLogin, oneYearAgoMs));
});
var getCurrentUserQuery = /* @__PURE__ */ query(async () => {
	return (await getCurrentSession())?.user;
});
var updateCurrentUser = /* @__PURE__ */ command(v.object({
	name: v.string(),
	email: v.string(),
	yearJoined: v.number(),
	phoneNumber: v.string(),
	emergencyContact: v.string(),
	emergencyContactNumber: v.string()
}), async ({ name, email, yearJoined, phoneNumber, emergencyContact, emergencyContactNumber }) => {
	const session = await getCurrentSession();
	if (!session) throw new Error("No session");
	await db.update(user).set({
		name,
		email,
		yearJoined,
		phoneNumber,
		emergencyContact,
		emergencyContactNumber
	}).where(eq(user.id, session.user.id));
	return session?.user;
});
init_remote_functions(trips_remote_exports, "src/routes/query/trips.remote.ts", "1elzlzb");
for (const [name, fn] of Object.entries(trips_remote_exports)) {
	fn.__.id = "1elzlzb/" + name;
	fn.__.name = name;
}
//#endregion
export { updateUser as C, FormElement as D, updateUserPassword as E, Textarea as O, updateTripStatus as S, updateUserPaid as T, updateCurrentUser as _, getCurrentUserQuery as a, updateParticipantStatusBulk as b, getTripLeader as c, getTripsLeader as d, getUsers as f, trips_remote_exports as g, signUp as h, deleteUser as i, getTripParticipants as l, removeOldUsers as m, createTrip as n, getLeaders as o, removeLeader as p, deleteTrip as r, getTrip as s, addLeader as t, getTrips as u, updateFormElements as v, updateUserNotes as w, updateTrip as x, updateParticipantStatus as y };

//# sourceMappingURL=trips.remote.js.map