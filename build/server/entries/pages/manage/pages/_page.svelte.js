import { Ut as escape_html, c as ensure_array_like, h as spread_props } from "../../../../chunks/server2.js";
import { n as Input, t as Label } from "../../../../chunks/label.js";
import { n as buttonVariants, t as Button } from "../../../../chunks/button.js";
import { n as cn, t as Swal2 } from "../../../../chunks/utils.js";
import { t as Icon } from "../../../../chunks/Icon.js";
import { i as duplicatePage, n as createInternalPage, r as deletePage, t as createExternalPage, u as updatePageOrder } from "../../../../chunks/page.remote.js";
import { a as Dialog_footer, c as Dialog_close, i as Dialog_header, r as Dialog_title, s as Dialog_content, t as Dialog } from "../../../../chunks/dialog.js";
import "../../../../chunks/input.js";
import { t as ActionWrapper } from "../../../../chunks/ActionWrapper.js";
import { a as Card_description, n as Card_title, o as Card_content, r as Card_header, s as Card_action, t as Card } from "../../../../chunks/card.js";
import { n as goto, r as invalidate } from "../../../../chunks/navigation.js";
import { t as DraggableList } from "../../../../chunks/DraggableList.js";
//#region node_modules/@lucide/svelte/dist/icons/grip-vertical.svelte
function Grip_vertical($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "grip-vertical",
		"size": 24,
		"node": [
			["circle", {
				"cx": "9",
				"cy": "12",
				"r": "1"
			}],
			["circle", {
				"cx": "9",
				"cy": "5",
				"r": "1"
			}],
			["circle", {
				"cx": "9",
				"cy": "19",
				"r": "1"
			}],
			["circle", {
				"cx": "15",
				"cy": "12",
				"r": "1"
			}],
			["circle", {
				"cx": "15",
				"cy": "5",
				"r": "1"
			}],
			["circle", {
				"cx": "15",
				"cy": "19",
				"r": "1"
			}]
		]
	} }]));
}
//#endregion
//#region src/routes/manage/pages/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let openExternalDialog = false;
		let socialValue = {
			title: "",
			link: "",
			category: "social"
		};
		let { data } = $$props;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<div class="flex flex-col items-center justify-center gap-2"><!--[-->`);
			const each_array = ensure_array_like(Object.entries(data.paths));
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let [type, pages] = each_array[$$index];
				if (Card) {
					$$renderer.push("<!--[-->");
					Card($$renderer, {
						class: "w-[98%] lg:w-[80%]",
						children: ($$renderer) => {
							if (Card_header) {
								$$renderer.push("<!--[-->");
								Card_header($$renderer, {
									children: ($$renderer) => {
										if (Card_title) {
											$$renderer.push("<!--[-->");
											Card_title($$renderer, {
												children: ($$renderer) => {
													$$renderer.push(`<!---->${escape_html(type[0].toUpperCase())}${escape_html(type.slice(1))}`);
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
														function children($$renderer, { spinnerIcon, props }) {
															Button($$renderer, spread_props([props, {
																variant: "link",
																children: ($$renderer) => {
																	spinnerIcon($$renderer);
																	$$renderer.push(`<!----> Create Page`);
																},
																$$slots: { default: true }
															}]));
														}
														ActionWrapper($$renderer, {
															onclick: async () => {
																if (type === "social") {
																	socialValue = {
																		title: "",
																		link: "",
																		category: "social"
																	};
																	openExternalDialog = true;
																	return;
																}
																let res = await Swal2.fire({
																	title: "What type of page do you want",
																	input: "radio",
																	inputOptions: {
																		internal: "Create a new page",
																		external: "Link to a page"
																	}
																});
																if (!res.isConfirmed) return;
																if (res.value === "external") {
																	socialValue = {
																		title: "",
																		link: "",
																		category: type
																	};
																	openExternalDialog = true;
																} else {
																	let res = await createInternalPage({ category: type });
																	await invalidate("app:paths");
																	goto(`/manage/pages/${res}`);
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
										{
											function card($$renderer, { cardProps, handelProps, item: page }) {
												if (Card) {
													$$renderer.push("<!--[-->");
													Card($$renderer, spread_props([cardProps, {
														class: cn("p-2", cardProps.class),
														children: ($$renderer) => {
															if (Card_header) {
																$$renderer.push("<!--[-->");
																Card_header($$renderer, {
																	children: ($$renderer) => {
																		if (Card_title) {
																			$$renderer.push("<!--[-->");
																			Card_title($$renderer, {
																				children: ($$renderer) => {
																					Grip_vertical($$renderer, spread_props([handelProps, { class: cn("inline", cardProps.class) }]));
																					$$renderer.push(`<!----> ${escape_html(page.title)}`);
																				},
																				$$slots: { default: true }
																			});
																			$$renderer.push("<!--]-->");
																		} else {
																			$$renderer.push("<!--[!-->");
																			$$renderer.push("<!--]-->");
																		}
																		$$renderer.push(` `);
																		if (Card_description) {
																			$$renderer.push("<!--[-->");
																			Card_description($$renderer, {
																				children: ($$renderer) => {
																					$$renderer.push(`<!---->Link:
									${escape_html(page.path)}`);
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
																					if (!page.link) {
																						$$renderer.push("<!--[0-->");
																						Button($$renderer, {
																							onclick: async () => {
																								await duplicatePage({ id: page.id });
																								await invalidate("app:paths");
																							},
																							variant: "link",
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->Duplicate Page`);
																							},
																							$$slots: { default: true }
																						});
																					} else $$renderer.push("<!--[-1-->");
																					$$renderer.push(`<!--]--> `);
																					if (!page.link) {
																						$$renderer.push("<!--[0-->");
																						Button($$renderer, {
																							href: `/manage/pages/${page.id}`,
																							variant: "link",
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->Edit Page`);
																							},
																							$$slots: { default: true }
																						});
																					} else $$renderer.push("<!--[-1-->");
																					$$renderer.push(`<!--]--> `);
																					{
																						function children($$renderer, { spinnerIcon, props }) {
																							Button($$renderer, spread_props([props, {
																								variant: "link",
																								children: ($$renderer) => {
																									spinnerIcon($$renderer);
																									$$renderer.push(`<!----> Delete Page`);
																								},
																								$$slots: { default: true }
																							}]));
																						}
																						ActionWrapper($$renderer, {
																							onclick: async () => {
																								if (!(await Swal2.fire({
																									title: "Are you sure?",
																									text: "This action cannot be undone.",
																									icon: "warning",
																									showCancelButton: true,
																									confirmButtonText: "Delete",
																									cancelButtonText: "Cancel"
																								})).isConfirmed) return;
																								await deletePage({ id: page.id });
																								await invalidate("app:paths");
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
												updated: (items) => {
													updatePageOrder(items).catch(() => {
														Swal2.fire("Failed", "Reorder failed on server", "error");
													});
												},
												items: pages,
												card,
												$$slots: { card: true }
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
			}
			$$renderer.push(`<!--]--></div> `);
			if (Dialog) {
				$$renderer.push("<!--[-->");
				Dialog($$renderer, {
					get open() {
						return openExternalDialog;
					},
					set open($$value) {
						openExternalDialog = $$value;
						$$settled = false;
					},
					children: ($$renderer) => {
						if (Dialog_content) {
							$$renderer.push("<!--[-->");
							Dialog_content($$renderer, {
								class: "sm:max-w-106",
								children: ($$renderer) => {
									if (Dialog_header) {
										$$renderer.push("<!--[-->");
										Dialog_header($$renderer, {
											children: ($$renderer) => {
												if (Dialog_title) {
													$$renderer.push("<!--[-->");
													Dialog_title($$renderer, {
														children: ($$renderer) => {
															$$renderer.push(`<!---->Create External Link Page`);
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
										for: "title-1",
										children: ($$renderer) => {
											$$renderer.push(`<!---->Title`);
										},
										$$slots: { default: true }
									});
									$$renderer.push(`<!----> `);
									Input($$renderer, {
										id: "title-1",
										name: "title",
										defaultValue: "Youtube",
										get value() {
											return socialValue.title;
										},
										set value($$value) {
											socialValue.title = $$value;
											$$settled = false;
										}
									});
									$$renderer.push(`<!----></div> <div class="grid gap-3">`);
									Label($$renderer, {
										for: "link-1",
										children: ($$renderer) => {
											$$renderer.push(`<!---->Link (Make sure you have https://)`);
										},
										$$slots: { default: true }
									});
									$$renderer.push(`<!----> `);
									Input($$renderer, {
										id: "link-1",
										name: "link",
										defaultValue: "https://youtube.com",
										get value() {
											return socialValue.link;
										},
										set value($$value) {
											socialValue.link = $$value;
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
												{
													function children($$renderer, { spinnerIcon, props }) {
														Button($$renderer, spread_props([props, {
															type: "submit",
															children: ($$renderer) => {
																spinnerIcon($$renderer);
																$$renderer.push(`<!---->Save changes`);
															},
															$$slots: { default: true }
														}]));
													}
													ActionWrapper($$renderer, {
														onclick: async () => {
															await createExternalPage(socialValue);
															await invalidate("app:paths");
															openExternalDialog = false;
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
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map