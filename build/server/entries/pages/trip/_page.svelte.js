import { Ut as escape_html, c as ensure_array_like, v as stringify } from "../../../chunks/server2.js";
import { t as Button } from "../../../chunks/button.js";
import "../../../chunks/button2.js";
import { a as Card_description, n as Card_title, o as Card_content, r as Card_header, s as Card_action, t as Card } from "../../../chunks/card.js";
import { t as LexicalRenderer } from "../../../chunks/LexicalRenderer.js";
//#region src/routes/trip/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data } = $$props;
		$$renderer.push(`<div class="flex flex-col items-center justify-center"><img src="/logo.png" alt="logo"/> `);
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
											$$renderer.push(`<!---->Trips`);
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
								const each_array = ensure_array_like(data.trips);
								for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
									let trip = each_array[$$index_1];
									if (Card) {
										$$renderer.push("<!--[-->");
										Card($$renderer, {
											class: "gap-1 rounded-md p-2",
											children: ($$renderer) => {
												if (Card_header) {
													$$renderer.push("<!--[-->");
													Card_header($$renderer, {
														class: "p-0",
														children: ($$renderer) => {
															if (Card_title) {
																$$renderer.push("<!--[-->");
																Card_title($$renderer, {
																	children: ($$renderer) => {
																		$$renderer.push(`<!---->${escape_html(trip.title)}: ${escape_html(trip.activity)}`);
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
																	class: "hidden max-w-40 md:block",
																	children: ($$renderer) => {
																		Button($$renderer, {
																			class: "bg-[#199619bf] text-white hover:bg-[#199619bb]",
																			href: `/trip/${stringify(trip.id)}`,
																			children: ($$renderer) => {
																				$$renderer.push(`<!---->Sign Up`);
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
														class: "p-0 pl-2",
														children: ($$renderer) => {
															if (Card_description) {
																$$renderer.push("<!--[-->");
																Card_description($$renderer, {
																	children: ($$renderer) => {
																		LexicalRenderer($$renderer, { content: trip.description });
																		$$renderer.push(`<!----> <div><p class="pr-1 font-bold">Leaders:</p> <!--[-->`);
																		const each_array_1 = ensure_array_like(trip.leaders);
																		for (let index = 0, $$length = each_array_1.length; index < $$length; index++) {
																			let leader = each_array_1[index];
																			if (index) $$renderer.push(`<!--[0-->,`);
																			else $$renderer.push("<!--[-1-->");
																			$$renderer.push(`<!--]--> ${escape_html(leader.users.name)}`);
																		}
																		$$renderer.push(`<!--]--></div> ${escape_html(trip.time.toLocaleString("default", { weekday: "long" }))},
							${escape_html(trip.time.toLocaleString("default", { month: "short" }))}
							${escape_html(trip.time.getDate())} at
							${escape_html(trip.time.toLocaleString("default", {
																			hour: "numeric",
																			minute: "numeric"
																		}))}`);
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
								$$renderer.push(`<!--]--> `);
								if (data.trips.length === 0) {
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
															$$renderer.push(`<p>No trips are released yet. They will be released during the meeting.</p>`);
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