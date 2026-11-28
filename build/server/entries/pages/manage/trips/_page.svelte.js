import { Ut as escape_html, c as ensure_array_like, h as spread_props, o as derived, v as stringify } from "../../../../chunks/server2.js";
import { n as buttonVariants, t as Button } from "../../../../chunks/button.js";
import { t as Swal2 } from "../../../../chunks/utils.js";
import "../../../../chunks/button2.js";
import { S as updateTripStatus, d as getTripsLeader, n as createTrip, r as deleteTrip } from "../../../../chunks/trips.remote.js";
import { t as Editor } from "../../../../chunks/Editor.js";
import { c as Dropdown_menu_item, l as Dropdown_menu_group, n as Dropdown_menu_trigger, o as Dropdown_menu_separator, s as Dropdown_menu_label, t as Dropdown_menu, u as Dropdown_menu_content } from "../../../../chunks/dropdown-menu.js";
import { t as ActionWrapper } from "../../../../chunks/ActionWrapper.js";
import { a as Card_description, n as Card_title, o as Card_content, r as Card_header, s as Card_action, t as Card } from "../../../../chunks/card.js";
import { t as Badge } from "../../../../chunks/badge.js";
import { n as goto } from "../../../../chunks/navigation.js";
//#region src/routes/manage/trips/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const tripsPromise = getTripsLeader();
		const trips = derived(() => {
			let tripCats = {
				hidden: [],
				pending: [],
				done: []
			};
			if (!tripsPromise.current) return tripCats;
			for (const i of tripsPromise.current) if (i.status === "hidden") tripCats.hidden.push(i);
			else if (i.status === "pending") tripCats.pending.push(i);
			else tripCats.done.push(i);
			return tripCats;
		});
		$$renderer.push(`<div class="flex flex-col items-center justify-center gap-2"><img src="/logo.png" alt="logo"/> `);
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
											$$renderer.push(`<!---->Hidden Trips`);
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
								const each_array = ensure_array_like(trips().hidden);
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
															Badge($$renderer, {
																class: "bg-blue-600 text-white",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->${escape_html(trip.status)}`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----> `);
															if (Card_action) {
																$$renderer.push("<!--[-->");
																Card_action($$renderer, {
																	class: "hidden max-w-40 flex-row md:block",
																	children: ($$renderer) => {
																		Button($$renderer, {
																			variant: "link",
																			href: `/manage/trips/${stringify(trip.id)}`,
																			children: ($$renderer) => {
																				$$renderer.push(`<!---->Manage trip`);
																			},
																			$$slots: { default: true }
																		});
																		$$renderer.push(`<!----> `);
																		if (Dropdown_menu) {
																			$$renderer.push("<!--[-->");
																			Dropdown_menu($$renderer, {
																				children: ($$renderer) => {
																					if (Dropdown_menu_trigger) {
																						$$renderer.push("<!--[-->");
																						Dropdown_menu_trigger($$renderer, {
																							class: buttonVariants({ variant: "outline" }),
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
																														$$renderer.push(`<!---->Trip Actions`);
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
																											{
																												function children($$renderer, { props, spinnerIcon }) {
																													if (Dropdown_menu_item) {
																														$$renderer.push("<!--[-->");
																														Dropdown_menu_item($$renderer, spread_props([props, {
																															title: "Makes the trip public and visible to all users.",
																															children: ($$renderer) => {
																																spinnerIcon($$renderer);
																																$$renderer.push(`<!----> Publish`);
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
																														await updateTripStatus({
																															id: trip.id,
																															status: "pending"
																														});
																														await tripsPromise.refresh();
																													},
																													children,
																													$$slots: { default: true }
																												});
																											}
																											$$renderer.push(`<!----> `);
																											{
																												function children($$renderer, { props, spinnerIcon }) {
																													if (Dropdown_menu_item) {
																														$$renderer.push("<!--[-->");
																														Dropdown_menu_item($$renderer, spread_props([props, {
																															title: "Makes the trip hidden to all users.",
																															children: ($$renderer) => {
																																spinnerIcon($$renderer);
																																$$renderer.push(`<!----> Hide`);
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
																														await updateTripStatus({
																															id: trip.id,
																															status: "hidden"
																														});
																														await tripsPromise.refresh();
																													},
																													children,
																													$$slots: { default: true }
																												});
																											}
																											$$renderer.push(`<!----> `);
																											{
																												function children($$renderer, { props, spinnerIcon }) {
																													if (Dropdown_menu_item) {
																														$$renderer.push("<!--[-->");
																														Dropdown_menu_item($$renderer, spread_props([props, {
																															title: "Marks the trip as complete and removes it from the public view.",
																															children: ($$renderer) => {
																																spinnerIcon($$renderer);
																																$$renderer.push(`<!----> Mark Complete`);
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
																														await updateTripStatus({
																															id: trip.id,
																															status: "completed"
																														});
																														await tripsPromise.refresh();
																													},
																													children,
																													$$slots: { default: true }
																												});
																											}
																											$$renderer.push(`<!----> `);
																											{
																												function children($$renderer, { props, spinnerIcon }) {
																													if (Dropdown_menu_item) {
																														$$renderer.push("<!--[-->");
																														Dropdown_menu_item($$renderer, spread_props([props, {
																															title: "Marks the trip as cancelled and removes it from the public view.",
																															children: ($$renderer) => {
																																spinnerIcon($$renderer);
																																$$renderer.push(`<!----> Mark Cancelled`);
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
																														await updateTripStatus({
																															id: trip.id,
																															status: "cancelled"
																														});
																														await tripsPromise.refresh();
																													},
																													children,
																													$$slots: { default: true }
																												});
																											}
																											$$renderer.push(`<!----> `);
																											{
																												function children($$renderer, { props, spinnerIcon }) {
																													if (Dropdown_menu_item) {
																														$$renderer.push("<!--[-->");
																														Dropdown_menu_item($$renderer, spread_props([props, {
																															title: "Deletes the trip permanently.",
																															children: ($$renderer) => {
																																spinnerIcon($$renderer);
																																$$renderer.push(`<!----> Delete`);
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
																														if ((await Swal2.fire({
																															title: "Delete Trip",
																															text: "Are you sure you want to delete this trip?",
																															icon: "warning",
																															showCancelButton: true,
																															confirmButtonText: "Delete",
																															cancelButtonText: "Cancel"
																														})).isConfirmed) {
																															await deleteTrip({ id: trip.id });
																															tripsPromise.refresh();
																														}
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
																		Editor($$renderer, { content: trip.description });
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
								if (trips()?.hidden.length === 0) {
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
															$$renderer.push(`<p>No trips have been created yet.</p>`);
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
																	$$renderer.push(`<!---->Create Trip`);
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
														{
															function children($$renderer, { props, spinnerIcon }) {
																Button($$renderer, spread_props([props, {
																	children: ($$renderer) => {
																		spinnerIcon($$renderer);
																		$$renderer.push(`<!---->Create trip`);
																	},
																	$$slots: { default: true }
																}]));
															}
															ActionWrapper($$renderer, {
																onclick: async () => {
																	let res = await createTrip();
																	tripsPromise.refresh();
																	if (res) goto(`/manage/trips/${res}`);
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
											$$renderer.push(`<!---->Pending Trips`);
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
								const each_array_2 = ensure_array_like(trips().pending);
								for (let $$index_3 = 0, $$length = each_array_2.length; $$index_3 < $$length; $$index_3++) {
									let trip = each_array_2[$$index_3];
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
															Badge($$renderer, {
																class: "bg-blue-600 text-white",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->${escape_html(trip.status)}`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----> `);
															if (Card_action) {
																$$renderer.push("<!--[-->");
																Card_action($$renderer, {
																	class: "hidden max-w-40 flex-row md:block",
																	children: ($$renderer) => {
																		Button($$renderer, {
																			variant: "link",
																			href: `/manage/trips/${stringify(trip.id)}`,
																			children: ($$renderer) => {
																				$$renderer.push(`<!---->Manage trip`);
																			},
																			$$slots: { default: true }
																		});
																		$$renderer.push(`<!----> `);
																		if (Dropdown_menu) {
																			$$renderer.push("<!--[-->");
																			Dropdown_menu($$renderer, {
																				children: ($$renderer) => {
																					if (Dropdown_menu_trigger) {
																						$$renderer.push("<!--[-->");
																						Dropdown_menu_trigger($$renderer, {
																							class: buttonVariants({ variant: "outline" }),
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
																														$$renderer.push(`<!---->Trip Actions`);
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
																											{
																												function children($$renderer, { props, spinnerIcon }) {
																													if (Dropdown_menu_item) {
																														$$renderer.push("<!--[-->");
																														Dropdown_menu_item($$renderer, spread_props([props, {
																															title: "Makes the trip public and visible to all users.",
																															children: ($$renderer) => {
																																spinnerIcon($$renderer);
																																$$renderer.push(`<!----> Publish`);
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
																														await updateTripStatus({
																															id: trip.id,
																															status: "pending"
																														});
																														await tripsPromise.refresh();
																													},
																													children,
																													$$slots: { default: true }
																												});
																											}
																											$$renderer.push(`<!----> `);
																											{
																												function children($$renderer, { props, spinnerIcon }) {
																													if (Dropdown_menu_item) {
																														$$renderer.push("<!--[-->");
																														Dropdown_menu_item($$renderer, spread_props([props, {
																															title: "Makes the trip hidden to all users.",
																															children: ($$renderer) => {
																																spinnerIcon($$renderer);
																																$$renderer.push(`<!----> Hide`);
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
																														await updateTripStatus({
																															id: trip.id,
																															status: "hidden"
																														});
																														await tripsPromise.refresh();
																													},
																													children,
																													$$slots: { default: true }
																												});
																											}
																											$$renderer.push(`<!----> `);
																											{
																												function children($$renderer, { props, spinnerIcon }) {
																													if (Dropdown_menu_item) {
																														$$renderer.push("<!--[-->");
																														Dropdown_menu_item($$renderer, spread_props([props, {
																															title: "Marks the trip as complete and removes it from the public view.",
																															children: ($$renderer) => {
																																spinnerIcon($$renderer);
																																$$renderer.push(`<!----> Mark Complete`);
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
																														await updateTripStatus({
																															id: trip.id,
																															status: "completed"
																														});
																														await tripsPromise.refresh();
																													},
																													children,
																													$$slots: { default: true }
																												});
																											}
																											$$renderer.push(`<!----> `);
																											{
																												function children($$renderer, { props, spinnerIcon }) {
																													if (Dropdown_menu_item) {
																														$$renderer.push("<!--[-->");
																														Dropdown_menu_item($$renderer, spread_props([props, {
																															title: "Marks the trip as cancelled and removes it from the public view.",
																															children: ($$renderer) => {
																																spinnerIcon($$renderer);
																																$$renderer.push(`<!----> Mark Cancelled`);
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
																														await updateTripStatus({
																															id: trip.id,
																															status: "cancelled"
																														});
																														await tripsPromise.refresh();
																													},
																													children,
																													$$slots: { default: true }
																												});
																											}
																											$$renderer.push(`<!----> `);
																											{
																												function children($$renderer, { props, spinnerIcon }) {
																													if (Dropdown_menu_item) {
																														$$renderer.push("<!--[-->");
																														Dropdown_menu_item($$renderer, spread_props([props, {
																															title: "Deletes the trip permanently.",
																															children: ($$renderer) => {
																																spinnerIcon($$renderer);
																																$$renderer.push(`<!----> Delete`);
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
																														if ((await Swal2.fire({
																															title: "Delete Trip",
																															text: "Are you sure you want to delete this trip?",
																															icon: "warning",
																															showCancelButton: true,
																															confirmButtonText: "Delete",
																															cancelButtonText: "Cancel"
																														})).isConfirmed) {
																															await deleteTrip({ id: trip.id });
																															tripsPromise.refresh();
																														}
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
																		$$renderer.push(`<p class="text-3xl">Password: ${escape_html(trip.password ?? "No Password")}</p> <div><p class="pr-1 font-bold">Leaders:</p> <!--[-->`);
																		const each_array_3 = ensure_array_like(trip.leaders);
																		for (let index = 0, $$length = each_array_3.length; index < $$length; index++) {
																			let leader = each_array_3[index];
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
								if (trips().pending?.length === 0) {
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
															$$renderer.push(`<p>No trips have been created yet.</p>`);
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
		$$renderer.push(` `);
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
											$$renderer.push(`<!---->Finished Trips`);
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
								const each_array_4 = ensure_array_like(trips().done);
								for (let $$index_5 = 0, $$length = each_array_4.length; $$index_5 < $$length; $$index_5++) {
									let trip = each_array_4[$$index_5];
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
															Badge($$renderer, {
																class: "bg-blue-600 text-white",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->${escape_html(trip.status)}`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----> `);
															if (Card_action) {
																$$renderer.push("<!--[-->");
																Card_action($$renderer, {
																	class: "hidden max-w-40 flex-row md:block",
																	children: ($$renderer) => {
																		Button($$renderer, {
																			variant: "link",
																			href: `/manage/trips/${stringify(trip.id)}`,
																			children: ($$renderer) => {
																				$$renderer.push(`<!---->Manage trip`);
																			},
																			$$slots: { default: true }
																		});
																		$$renderer.push(`<!----> `);
																		if (Dropdown_menu) {
																			$$renderer.push("<!--[-->");
																			Dropdown_menu($$renderer, {
																				children: ($$renderer) => {
																					if (Dropdown_menu_trigger) {
																						$$renderer.push("<!--[-->");
																						Dropdown_menu_trigger($$renderer, {
																							class: buttonVariants({ variant: "outline" }),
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
																														$$renderer.push(`<!---->Trip Actions`);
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
																											{
																												function children($$renderer, { props, spinnerIcon }) {
																													if (Dropdown_menu_item) {
																														$$renderer.push("<!--[-->");
																														Dropdown_menu_item($$renderer, spread_props([props, {
																															title: "Makes the trip public and visible to all users.",
																															children: ($$renderer) => {
																																spinnerIcon($$renderer);
																																$$renderer.push(`<!----> Publish`);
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
																														await updateTripStatus({
																															id: trip.id,
																															status: "pending"
																														});
																														await tripsPromise.refresh();
																													},
																													children,
																													$$slots: { default: true }
																												});
																											}
																											$$renderer.push(`<!----> `);
																											{
																												function children($$renderer, { props, spinnerIcon }) {
																													if (Dropdown_menu_item) {
																														$$renderer.push("<!--[-->");
																														Dropdown_menu_item($$renderer, spread_props([props, {
																															title: "Makes the trip hidden to all users.",
																															children: ($$renderer) => {
																																spinnerIcon($$renderer);
																																$$renderer.push(`<!----> Hide`);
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
																														await updateTripStatus({
																															id: trip.id,
																															status: "hidden"
																														});
																														await tripsPromise.refresh();
																													},
																													children,
																													$$slots: { default: true }
																												});
																											}
																											$$renderer.push(`<!----> `);
																											{
																												function children($$renderer, { props, spinnerIcon }) {
																													if (Dropdown_menu_item) {
																														$$renderer.push("<!--[-->");
																														Dropdown_menu_item($$renderer, spread_props([props, {
																															title: "Marks the trip as complete and removes it from the public view.",
																															children: ($$renderer) => {
																																spinnerIcon($$renderer);
																																$$renderer.push(`<!----> Mark Complete`);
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
																														await updateTripStatus({
																															id: trip.id,
																															status: "completed"
																														});
																														await tripsPromise.refresh();
																													},
																													children,
																													$$slots: { default: true }
																												});
																											}
																											$$renderer.push(`<!----> `);
																											{
																												function children($$renderer, { props, spinnerIcon }) {
																													if (Dropdown_menu_item) {
																														$$renderer.push("<!--[-->");
																														Dropdown_menu_item($$renderer, spread_props([props, {
																															title: "Marks the trip as cancelled and removes it from the public view.",
																															children: ($$renderer) => {
																																spinnerIcon($$renderer);
																																$$renderer.push(`<!----> Mark Cancelled`);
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
																														await updateTripStatus({
																															id: trip.id,
																															status: "cancelled"
																														});
																														await tripsPromise.refresh();
																													},
																													children,
																													$$slots: { default: true }
																												});
																											}
																											$$renderer.push(`<!----> `);
																											{
																												function children($$renderer, { props, spinnerIcon }) {
																													if (Dropdown_menu_item) {
																														$$renderer.push("<!--[-->");
																														Dropdown_menu_item($$renderer, spread_props([props, {
																															title: "Deletes the trip permanently.",
																															children: ($$renderer) => {
																																spinnerIcon($$renderer);
																																$$renderer.push(`<!----> Delete`);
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
																														if ((await Swal2.fire({
																															title: "Delete Trip",
																															text: "Are you sure you want to delete this trip?",
																															icon: "warning",
																															showCancelButton: true,
																															confirmButtonText: "Delete",
																															cancelButtonText: "Cancel"
																														})).isConfirmed) {
																															await deleteTrip({ id: trip.id });
																															tripsPromise.refresh();
																														}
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
																		Editor($$renderer, { content: trip.description });
																		$$renderer.push(`<!----> <div><p class="pr-1 font-bold">Leaders:</p> <!--[-->`);
																		const each_array_5 = ensure_array_like(trip.leaders);
																		for (let index = 0, $$length = each_array_5.length; index < $$length; index++) {
																			let leader = each_array_5[index];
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
								if (trips().done?.length === 0) {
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
															$$renderer.push(`<p>No trips have been created yet.</p>`);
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