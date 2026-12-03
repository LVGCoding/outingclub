import { h as spread_props, o as derived } from "../../../../../../chunks/server2.js";
import { n as Input } from "../../../../../../chunks/label.js";
import { t as Button } from "../../../../../../chunks/button.js";
import { n as cn, t as Swal2 } from "../../../../../../chunks/utils.js";
import { t as page } from "../../../../../../chunks/state.js";
import { t as Icon } from "../../../../../../chunks/Icon.js";
import { a as Select_item, n as Select_value, r as Select_trigger, s as Select_content, t as Select } from "../../../../../../chunks/select.js";
import { D as FormElement, c as getTripLeader, r as deleteTrip, v as updateFormElements } from "../../../../../../chunks/trips.remote.js";
import { n as Save, t as guardUnsavedChanges } from "../../../../../../chunks/unsavedChanges.svelte.js";
import { n as Toggle_group, t as Toggle_group_item } from "../../../../../../chunks/toggle-group.js";
import { t as Grip_horizontal } from "../../../../../../chunks/grip-horizontal.js";
import { t as ActionWrapper } from "../../../../../../chunks/ActionWrapper.js";
import { n as Card_title, o as Card_content, r as Card_header, s as Card_action, t as Card } from "../../../../../../chunks/card.js";
import { r as goto } from "../../../../../../chunks/navigation.js";
import { t as DraggableList } from "../../../../../../chunks/DraggableList.js";
//#region node_modules/@lucide/svelte/dist/icons/form.svelte
function Form($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "form",
		"size": 24,
		"node": [
			["path", { "d": "M4 14h6" }],
			["path", { "d": "M4 2h10" }],
			["rect", {
				"x": "4",
				"y": "18",
				"width": "16",
				"height": "4",
				"rx": "1"
			}],
			["rect", {
				"x": "4",
				"y": "6",
				"width": "16",
				"height": "4",
				"rx": "1"
			}]
		]
	} }]));
}
//#endregion
//#region src/routes/manage/trips/[id]/form/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let tripPromise = derived(() => getTripLeader({ id: page.params.id ?? "" }));
		let trip = derived(() => {
			return tripPromise().current;
		});
		let formElements = derived(() => {
			return trip()?.formElements ?? [];
		});
		let rect = null;
		let savedSnapshot = derived(() => JSON.stringify(tripPromise().current?.formElements ?? []));
		const unsaved = guardUnsavedChanges(() => !!trip() && JSON.stringify(formElements()) !== savedSnapshot());
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<div class="flex flex-col items-center justify-center">`);
			if (trip()) {
				$$renderer.push("<!--[0-->");
				if (Card) {
					$$renderer.push("<!--[-->");
					Card($$renderer, {
						class: "w-[98%] p-4 lg:w-[80%]",
						get ref() {
							return rect;
						},
						set ref($$value) {
							rect = $$value;
							$$settled = false;
						},
						children: ($$renderer) => {
							$$renderer.push(`<div class="flex items-center justify-center">`);
							if (Toggle_group) {
								$$renderer.push("<!--[-->");
								Toggle_group($$renderer, {
									class: "w-80",
									type: "single",
									value: "b",
									children: ($$renderer) => {
										if (Toggle_group_item) {
											$$renderer.push("<!--[-->");
											Toggle_group_item($$renderer, {
												onclick: () => goto("/manage/trips/" + trip().id),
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
												onclick: () => goto("/manage/trips/" + trip().id + "/participants"),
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
							$$renderer.push(`</div> `);
							if (Card_header) {
								$$renderer.push("<!--[-->");
								Card_header($$renderer, {
									children: ($$renderer) => {
										if (Card_title) {
											$$renderer.push("<!--[-->");
											Card_title($$renderer, {
												children: ($$renderer) => {
													$$renderer.push(`<!---->Title `);
													Input($$renderer, {
														get value() {
															return trip().title;
														},
														set value($$value) {
															trip().title = $$value;
															$$settled = false;
														}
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
										$$renderer.push(` `);
										if (Card_action) {
											$$renderer.push("<!--[-->");
											Card_action($$renderer, {
												children: ($$renderer) => {
													{
														function children($$renderer, { props, spinnerIcon }) {
															Button($$renderer, spread_props([props, {
																variant: "destructive",
																children: ($$renderer) => {
																	spinnerIcon($$renderer);
																	$$renderer.push(`<!---->Delete Trip`);
																},
																$$slots: { default: true }
															}]));
														}
														ActionWrapper($$renderer, {
															onclick: async () => {
																if (!(await Swal2.fire({
																	title: "Delete Trip",
																	text: "Are you sure you want to delete this trip?",
																	icon: "warning",
																	showCancelButton: true,
																	confirmButtonText: "Delete",
																	cancelButtonText: "Cancel"
																})).isConfirmed) return;
																if (await deleteTrip({ id: trip().id ?? "" })) {
																	Swal2.fire("Success", "Trip deleted successfully", "success");
																	unsaved.skip();
																	goto("/manage/trips");
																}
															},
															children,
															$$slots: { default: true }
														});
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
									children: ($$renderer) => {
										$$renderer.push(`<h2 class="text-2xl">Sign Up Form</h2> `);
										{
											function card($$renderer, { cardProps, handelProps, index }) {
												if (Card) {
													$$renderer.push("<!--[-->");
													Card($$renderer, spread_props([cardProps, {
														class: cn("relative flex pt-4", cardProps.class),
														children: ($$renderer) => {
															Grip_horizontal($$renderer, spread_props([handelProps, { class: cn("absolute top-0 left-[50%] mr-1 translate-x-[-50%]", handelProps.class) }]));
															$$renderer.push(`<!----> `);
															if (Card_header) {
																$$renderer.push("<!--[-->");
																Card_header($$renderer, {
																	children: ($$renderer) => {
																		FormElement($$renderer, {
																			response: null,
																			editMode: true,
																			get element() {
																				return formElements()[index];
																			},
																			set element($$value) {
																				formElements()[index] = $$value;
																				$$settled = false;
																			}
																		});
																		$$renderer.push(`<!----> `);
																		if (Card_action) {
																			$$renderer.push("<!--[-->");
																			Card_action($$renderer, {
																				children: ($$renderer) => {
																					if (Select) {
																						$$renderer.push("<!--[-->");
																						Select($$renderer, {
																							value: formElements()[index].type,
																							onValueChange: (type) => {
																								if (type === "radio" || type === "checkbox") formElements()[index] = {
																									id: formElements()[index].id,
																									order: formElements()[index].order,
																									label: formElements()[index].label,
																									required: formElements()[index].required,
																									type,
																									options: formElements()[index]?.options ?? []
																								};
																								else formElements()[index] = {
																									type,
																									id: formElements()[index].id,
																									order: formElements()[index].order,
																									label: formElements()[index].label,
																									required: formElements()[index].required
																								};
																							},
																							type: "single",
																							children: ($$renderer) => {
																								if (Select_trigger) {
																									$$renderer.push("<!--[-->");
																									Select_trigger($$renderer, {
																										class: "w-45",
																										children: ($$renderer) => {
																											if (Select_value) {
																												$$renderer.push("<!--[-->");
																												Select_value($$renderer, { placeholder: "Select type" });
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
																													value: "text",
																													children: ($$renderer) => {
																														$$renderer.push(`<!---->Text`);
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
																													value: "number",
																													children: ($$renderer) => {
																														$$renderer.push(`<!---->Number`);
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
																													value: "date",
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
																											if (Select_item) {
																												$$renderer.push("<!--[-->");
																												Select_item($$renderer, {
																													value: "textarea",
																													children: ($$renderer) => {
																														$$renderer.push(`<!---->Paragraph`);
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
																													value: "radio",
																													children: ($$renderer) => {
																														$$renderer.push(`<!---->Radio Buttons`);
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
																													value: "checkbox",
																													children: ($$renderer) => {
																														$$renderer.push(`<!---->Checkboxes`);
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
																					Button($$renderer, {
																						class: "mt-2 w-full",
																						variant: "destructive",
																						onclick: () => formElements().splice(index, 1),
																						children: ($$renderer) => {
																							$$renderer.push(`<!---->Delete`);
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
																});
																$$renderer.push("<!--]-->");
															} else {
																$$renderer.push("<!--[!-->");
																$$renderer.push("<!--]-->");
															}
															$$renderer.push(` `);
															if (Card_content) {
																$$renderer.push("<!--[-->");
																Card_content($$renderer, {});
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
											}
											DraggableList($$renderer, {
												items: formElements(),
												width: (rect?.getBoundingClientRect().width || 100) * .96,
												card,
												$$slots: { card: true }
											});
										}
										$$renderer.push(`<!----> `);
										if (formElements().length === 0) {
											$$renderer.push("<!--[0-->");
											if (Card) {
												$$renderer.push("<!--[-->");
												Card($$renderer, {
													class: "w-full border border-dashed! ring-0",
													children: ($$renderer) => {
														if (Card_content) {
															$$renderer.push("<!--[-->");
															Card_content($$renderer, {
																children: ($$renderer) => {
																	$$renderer.push(`<p>No form elements have been created.</p>`);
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
										if (Card) {
											$$renderer.push("<!--[-->");
											Card($$renderer, {
												class: cn("relative flex"),
												children: ($$renderer) => {
													if (Card_header) {
														$$renderer.push("<!--[-->");
														Card_header($$renderer, {
															children: ($$renderer) => {
																if (Card_title) {
																	$$renderer.push("<!--[-->");
																	Card_title($$renderer, {
																		children: ($$renderer) => {
																			$$renderer.push(`<!---->Add a new form element`);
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
																Button($$renderer, {
																	variant: "secondary",
																	onclick: () => formElements().push({
																		id: Math.random(),
																		order: formElements().length,
																		type: "text",
																		label: "",
																		required: false
																	}),
																	children: ($$renderer) => {
																		Form($$renderer, {});
																		$$renderer.push(`<!----> New Element`);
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
										{
											function children($$renderer, { props, spinnerIcon }) {
												Button($$renderer, spread_props([props, {
													children: ($$renderer) => {
														spinnerIcon($$renderer);
														$$renderer.push(`<!---->`);
														Save($$renderer, {});
														$$renderer.push(`<!----> Save Form`);
													},
													$$slots: { default: true }
												}]));
											}
											ActionWrapper($$renderer, {
												onclick: async () => {
													if (new Set(formElements().map((obj) => obj.label)).size < formElements().length) {
														Swal2.fire("Warning", "You can't have multiple form elements with the same label.", "warning");
														return;
													}
													if (await updateFormElements({
														id: trip().id ?? "",
														formElements: formElements()
													})) {
														Swal2.fire("Success", "Form elements updated successfully", "success");
														tripPromise().refresh();
													} else Swal2.fire("Error", "Failed to update form elements", "error");
												},
												children,
												$$slots: { default: true }
											});
										}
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
					});
					$$renderer.push("<!--]-->");
				} else {
					$$renderer.push("<!--[!-->");
					$$renderer.push("<!--]-->");
				}
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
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