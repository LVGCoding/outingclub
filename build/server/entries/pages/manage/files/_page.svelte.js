import { Nt as attr, Ut as escape_html, c as ensure_array_like, h as spread_props } from "../../../../chunks/server2.js";
import { n as Input, t as Label } from "../../../../chunks/label.js";
import { n as buttonVariants, t as Button } from "../../../../chunks/button.js";
import "../../../../chunks/button2.js";
import { t as getFileContext } from "../../../../chunks/fileState.js";
import { a as Dialog_footer, c as Dialog_close, i as Dialog_header, o as Dialog_description, r as Dialog_title, s as Dialog_content, t as Dialog } from "../../../../chunks/dialog.js";
import { c as Dropdown_menu_item, l as Dropdown_menu_group, n as Dropdown_menu_trigger, o as Dropdown_menu_separator, s as Dropdown_menu_label, t as Dropdown_menu, u as Dropdown_menu_content } from "../../../../chunks/dropdown-menu.js";
import "../../../../chunks/input.js";
import { r as Field_group, t as Field } from "../../../../chunks/field.js";
import { n as Card_title, o as Card_content, r as Card_header, s as Card_action, t as Card } from "../../../../chunks/card.js";
//#region src/lib/components/fileManager/FileManager.svelte
function FileManager($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { type } = $$props;
		let files = getFileContext();
		let open = false;
		let currentFile = null;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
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
												$$renderer.push(`<!---->Manage Files (${escape_html(type)})`);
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
													variant: "link",
													onclick: () => {
														open = true;
														currentFile = null;
													},
													children: ($$renderer) => {
														$$renderer.push(`<!---->Add File`);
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
									$$renderer.push(`<!--[-->`);
									const each_array = ensure_array_like(files[type]);
									for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
										let file = each_array[$$index];
										$$renderer.push(`<div class="flex gap-2">${escape_html(file.name)}: ${escape_html(file.url)} <div class="grow"></div> `);
										if (Dropdown_menu) {
											$$renderer.push("<!--[-->");
											Dropdown_menu($$renderer, {
												children: ($$renderer) => {
													if (Dropdown_menu_trigger) {
														$$renderer.push("<!--[-->");
														Dropdown_menu_trigger($$renderer, {
															class: buttonVariants({
																variant: "outline",
																size: "sm"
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
																						$$renderer.push(`<!---->User Actions`);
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
																						open = true;
																						currentFile = { ...file };
																					},
																					children: ($$renderer) => {
																						$$renderer.push(`<!---->Change File`);
																					},
																					$$slots: { default: true }
																				});
																				$$renderer.push("<!--]-->");
																			} else {
																				$$renderer.push("<!--[!-->");
																				$$renderer.push("<!--]-->");
																			}
																			$$renderer.push(` <form method="POST" action="/manage/files/?/delete"><input type="hidden" name="id"${attr("value", file.id)}/> `);
																			{
																				function child($$renderer, { props }) {
																					Button($$renderer, spread_props([
																						{
																							type: "submit",
																							variant: "destructive"
																						},
																						props,
																						{
																							children: ($$renderer) => {
																								$$renderer.push(`<!---->Delete File`);
																							},
																							$$slots: { default: true }
																						}
																					]));
																				}
																				if (Dropdown_menu_item) {
																					$$renderer.push("<!--[-->");
																					Dropdown_menu_item($$renderer, {
																						child,
																						$$slots: { child: true }
																					});
																					$$renderer.push("<!--]-->");
																				} else {
																					$$renderer.push("<!--[!-->");
																					$$renderer.push("<!--]-->");
																				}
																			}
																			$$renderer.push(`</form>`);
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
										$$renderer.push(`</div>`);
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
			if (Dialog) {
				$$renderer.push("<!--[-->");
				Dialog($$renderer, {
					get open() {
						return open;
					},
					set open($$value) {
						open = $$value;
						$$settled = false;
					},
					children: ($$renderer) => {
						if (Dialog_content) {
							$$renderer.push("<!--[-->");
							Dialog_content($$renderer, {
								class: "sm:max-w-sm",
								children: ($$renderer) => {
									$$renderer.push(`<form method="POST"${attr("action", currentFile === null ? "/manage/files/?/create" : "/manage/files/?/swap")} enctype="multipart/form-data">`);
									if (Dialog_header) {
										$$renderer.push("<!--[-->");
										Dialog_header($$renderer, {
											children: ($$renderer) => {
												if (Dialog_title) {
													$$renderer.push("<!--[-->");
													Dialog_title($$renderer, {
														children: ($$renderer) => {
															$$renderer.push(`<!---->${escape_html(currentFile !== null ? "Edit File" : "Create File")}`);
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
															$$renderer.push(`<!---->Upload a file to the server.`);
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
									if (Field_group) {
										$$renderer.push("<!--[-->");
										Field_group($$renderer, {
											children: ($$renderer) => {
												if (currentFile !== null) $$renderer.push(`<!--[0--><input type="hidden" name="id"${attr("value", currentFile.id)}/>`);
												else {
													$$renderer.push(`<!--[-1--><input type="hidden" name="type"${attr("value", type)}/> `);
													if (Field) {
														$$renderer.push("<!--[-->");
														Field($$renderer, {
															children: ($$renderer) => {
																Label($$renderer, {
																	for: "name",
																	children: ($$renderer) => {
																		$$renderer.push(`<!---->Name`);
																	},
																	$$slots: { default: true }
																});
																$$renderer.push(`<!----> `);
																Input($$renderer, {
																	id: "name",
																	name: "name",
																	placeholder: "name"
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
												$$renderer.push(`<!--]--> `);
												if (Field) {
													$$renderer.push("<!--[-->");
													Field($$renderer, {
														children: ($$renderer) => {
															Label($$renderer, {
																for: "file",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->File`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----> `);
															Input($$renderer, {
																type: "file",
																id: "file",
																name: "file",
																required: true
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
												Button($$renderer, {
													type: "submit",
													children: ($$renderer) => {
														$$renderer.push(`<!---->Save changes`);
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
									$$renderer.push(`</form>`);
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
//#region src/routes/manage/files/+page.svelte
function _page($$renderer) {
	$$renderer.push(`<div class="flex flex-col items-center justify-center gap-2">`);
	FileManager($$renderer, { type: "backgrounds" });
	$$renderer.push(`<!----> `);
	FileManager($$renderer, { type: "images" });
	$$renderer.push(`<!----> `);
	FileManager($$renderer, { type: "pdfs" });
	$$renderer.push(`<!----> `);
	FileManager($$renderer, { type: "goofyImages" });
	$$renderer.push(`<!----></div>`);
}
//#endregion
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map