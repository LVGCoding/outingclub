import { h as spread_props, l as head } from "../../../chunks/server2.js";
import { n as Input, t as Label } from "../../../chunks/label.js";
import { t as Button } from "../../../chunks/button.js";
import "../../../chunks/button2.js";
import { a as Select_item, r as Select_trigger, s as Select_content, t as Select } from "../../../chunks/select.js";
import { _ as updateCurrentUser, a as getCurrentUserQuery } from "../../../chunks/trips.remote.js";
import { t as Separator } from "../../../chunks/separator.js";
import "../../../chunks/input.js";
import { t as ActionWrapper } from "../../../chunks/ActionWrapper.js";
import { t as Card } from "../../../chunks/card.js";
import { t as PhoneNumberInput } from "../../../chunks/PhoneNumberInput.js";
//#region src/routes/profile/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var user, currentSchoolYear;
		var $$promises = $$renderer.run([async () => user = await getCurrentUserQuery(), () => currentSchoolYear = (/* @__PURE__ */ new Date()).getMonth() >= 6 ? (/* @__PURE__ */ new Date()).getFullYear() : (/* @__PURE__ */ new Date()).getFullYear() - 1]);
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			head("maq4gq", $$renderer, ($$renderer) => {
				$$renderer.title(($$renderer) => {
					$$renderer.push(`<title>Profile</title>`);
				});
			});
			$$renderer.push(`<h1 class="flex items-center justify-center text-6xl font-light text-shadow-md">Profile</h1> `);
			Separator($$renderer, {});
			$$renderer.push(`<!----> <div class="mt-8 flex flex-col items-center justify-center gap-2">`);
			if (Card) {
				$$renderer.push("<!--[-->");
				Card($$renderer, {
					class: "w-[98%] p-4 lg:w-[80%]",
					children: ($$renderer) => {
						$$renderer.push(`<div class="flex flex-col gap-5">`);
						$$renderer.async_block([$$promises[0]], ($$renderer) => {
							if (user) {
								$$renderer.push("<!--[0-->");
								var bind_get = () => user.yearJoined.toString();
								var bind_set = (v) => user.yearJoined = Number(v);
								$$renderer.push(`<div>`);
								Label($$renderer, {
									for: "register-name",
									children: ($$renderer) => {
										$$renderer.push(`<!---->Name`);
									},
									$$slots: { default: true }
								});
								$$renderer.push(`<!----> `);
								$$renderer.async_block([$$promises[0]], ($$renderer) => {
									Input($$renderer, {
										id: "register-name",
										name: "name-reg",
										autocomplete: "name",
										placeholder: "name",
										class: "mt-2 h-11",
										get value() {
											return user.name;
										},
										set value($$value) {
											user.name = $$value;
											$$settled = false;
										}
									});
								});
								$$renderer.push(`</div> <div>`);
								Label($$renderer, {
									for: "register-email",
									children: ($$renderer) => {
										$$renderer.push(`<!---->Rpi Email`);
									},
									$$slots: { default: true }
								});
								$$renderer.push(`<!----> `);
								$$renderer.async_block([$$promises[0]], ($$renderer) => {
									Input($$renderer, {
										id: "register-email",
										type: "email",
										name: "email-reg",
										autocomplete: "email",
										placeholder: "you@rpi.edu",
										class: "mt-2 h-11",
										get value() {
											return user.email;
										},
										set value($$value) {
											user.email = $$value;
											$$settled = false;
										}
									});
								});
								$$renderer.push(`</div> <div>`);
								Label($$renderer, {
									children: ($$renderer) => {
										$$renderer.push(`<!---->Class Year`);
									},
									$$slots: { default: true }
								});
								$$renderer.push(`<!----> `);
								$$renderer.async_block([$$promises[0]], ($$renderer) => {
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
															$$renderer.async_block([$$promises[0]], ($$renderer) => {
																if (user.yearJoined < 0) $$renderer.push(`<!--[0-->Grad Student`);
																else {
																	$$renderer.push("<!--[-1-->");
																	$$renderer.async_block([$$promises[1], $$promises[0]], ($$renderer) => {
																		if (currentSchoolYear - user.yearJoined === 0) $$renderer.push(`<!--[0-->Freshman`);
																		else if (currentSchoolYear - user.yearJoined === 1) $$renderer.push(`<!--[1-->Sophomore`);
																		else if (currentSchoolYear - user.yearJoined === 2) $$renderer.push(`<!--[2-->Junior`);
																		else if (currentSchoolYear - user.yearJoined === 3) $$renderer.push(`<!--[3-->Senior`);
																		else $$renderer.push(`<!--[-1-->Senior+`);
																	});
																	$$renderer.push(`<!--]-->`);
																}
															});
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
															$$renderer.async_block([$$promises[1]], ($$renderer) => {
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
															});
															$$renderer.push(` `);
															$$renderer.async_block([$$promises[1]], ($$renderer) => {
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
															});
															$$renderer.push(` `);
															$$renderer.async_block([$$promises[1]], ($$renderer) => {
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
															});
															$$renderer.push(` `);
															$$renderer.async_block([$$promises[1]], ($$renderer) => {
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
															});
															$$renderer.push(` `);
															$$renderer.async_block([$$promises[1]], ($$renderer) => {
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
															});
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
								});
								$$renderer.push(`</div> <div>`);
								Label($$renderer, {
									for: "register-phone",
									children: ($$renderer) => {
										$$renderer.push(`<!---->Phone Number`);
									},
									$$slots: { default: true }
								});
								$$renderer.push(`<!----> `);
								$$renderer.async_block([$$promises[0]], ($$renderer) => {
									PhoneNumberInput($$renderer, {
										id: "register-phone",
										type: "tel",
										name: "phone-reg",
										autocomplete: "billing home tel-local",
										placeholder: "123-456-7890",
										class: "mt-2 h-11",
										get value() {
											return user.phoneNumber;
										},
										set value($$value) {
											user.phoneNumber = $$value;
											$$settled = false;
										}
									});
								});
								$$renderer.push(`</div> <div>`);
								Label($$renderer, {
									for: "register-phone",
									children: ($$renderer) => {
										$$renderer.push(`<!---->Emergency Contact Name`);
									},
									$$slots: { default: true }
								});
								$$renderer.push(`<!----> `);
								$$renderer.async_block([$$promises[0]], ($$renderer) => {
									Input($$renderer, {
										id: "emergency-register-name",
										type: "text",
										name: "name-reg-emergency",
										placeholder: "Example Name",
										class: "mt-2 h-11",
										get value() {
											return user.emergencyContact;
										},
										set value($$value) {
											user.emergencyContact = $$value;
											$$settled = false;
										}
									});
								});
								$$renderer.push(`</div> <div>`);
								Label($$renderer, {
									for: "register-phone",
									children: ($$renderer) => {
										$$renderer.push(`<!---->Emergency Contact Phone Number`);
									},
									$$slots: { default: true }
								});
								$$renderer.push(`<!----> `);
								$$renderer.async_block([$$promises[0]], ($$renderer) => {
									PhoneNumberInput($$renderer, {
										id: "emergency-register-phone",
										type: "tel",
										name: "phone-reg-emergency",
										placeholder: "123-456-7890",
										class: "mt-2 h-11",
										get value() {
											return user.emergencyContactNumber;
										},
										set value($$value) {
											user.emergencyContactNumber = $$value;
											$$settled = false;
										}
									});
								});
								$$renderer.push(`</div> `);
								$$renderer.async_block([$$promises[0]], ($$renderer) => {
									{
										function children($$renderer, { props, spinnerIcon }) {
											Button($$renderer, spread_props([props, {
												formaction: "?/signUpEmail",
												class: "h-11 w-full text-base font-bold",
												children: ($$renderer) => {
													spinnerIcon($$renderer);
													$$renderer.push(`<!----> Update Account`);
												},
												$$slots: { default: true }
											}]));
										}
										ActionWrapper($$renderer, {
											onclick: async () => {
												await updateCurrentUser({
													name: user.name,
													email: user.email,
													yearJoined: user.yearJoined,
													phoneNumber: user.phoneNumber,
													emergencyContact: user.emergencyContact,
													emergencyContactNumber: user.emergencyContactNumber
												});
											},
											children,
											$$slots: { default: true }
										});
									}
								});
							} else $$renderer.push("<!--[-1-->");
						});
						$$renderer.push(`<!--]--></div>`);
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