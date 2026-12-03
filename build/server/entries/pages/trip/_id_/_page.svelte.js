import { Ut as escape_html, c as ensure_array_like, h as spread_props, o as derived } from "../../../../chunks/server2.js";
import { t as Button } from "../../../../chunks/button.js";
import { t as Swal2 } from "../../../../chunks/utils.js";
import { t as page } from "../../../../chunks/state.js";
import { D as FormElement, h as signUp } from "../../../../chunks/trips.remote.js";
import { t as Separator } from "../../../../chunks/separator.js";
import { t as ActionWrapper } from "../../../../chunks/ActionWrapper.js";
import { n as Card_title, o as Card_content, r as Card_header, t as Card } from "../../../../chunks/card.js";
import { t as LexicalRenderer } from "../../../../chunks/LexicalRenderer.js";
import { i as invalidate } from "../../../../chunks/navigation.js";
//#region src/routes/trip/[id]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data } = $$props;
		let trip = derived(() => data.trip);
		let valid = derived(() => trip().formElements?.map(() => false) ?? []);
		let responses = derived(() => trip().formElements?.map(() => null) ?? []);
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<div class="flex flex-col items-center justify-center">`);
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
												$$renderer.push(`<!---->${escape_html(trip().title)}: ${escape_html(trip().activity)}`);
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
									LexicalRenderer($$renderer, { content: trip().description });
									$$renderer.push(`<!----> <div><p class="pr-1 font-bold">Leaders:</p> <!--[-->`);
									const each_array = ensure_array_like(trip().leaders);
									for (let index = 0, $$length = each_array.length; index < $$length; index++) {
										let leader = each_array[index];
										if (index) $$renderer.push(`<!--[0-->,`);
										else $$renderer.push("<!--[-1-->");
										$$renderer.push(`<!--]--> ${escape_html(leader.users.name)}`);
									}
									$$renderer.push(`<!--]--></div> ${escape_html(trip().time?.toLocaleString("default", { weekday: "long" }))},
			${escape_html(trip().time?.toLocaleString("default", { month: "short" }))}
			${escape_html(trip().time?.getDate())} at
			${escape_html(trip().time?.toLocaleString("default", {
										hour: "numeric",
										minute: "numeric"
									}))} `);
									Separator($$renderer, {});
									$$renderer.push(`<!----> `);
									if (!trip().tripParticipants?.length) {
										$$renderer.push(`<!--[0--><h2 class="text-2xl">Sign Up Form</h2> <!--[-->`);
										const each_array_1 = ensure_array_like(trip()?.formElements);
										for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
											let formEl = each_array_1[i];
											FormElement($$renderer, {
												validate: true,
												element: formEl,
												get valid() {
													return valid()[i];
												},
												set valid($$value) {
													valid()[i] = $$value;
													$$settled = false;
												},
												get response() {
													return responses()[i];
												},
												set response($$value) {
													responses()[i] = $$value;
													$$settled = false;
												}
											});
										}
										$$renderer.push(`<!--]--> `);
										{
											function children($$renderer, { props, spinnerIcon }) {
												Button($$renderer, spread_props([props, {
													children: ($$renderer) => {
														spinnerIcon($$renderer);
														$$renderer.push(`<!---->Sign Up`);
													},
													$$slots: { default: true }
												}]));
											}
											ActionWrapper($$renderer, {
												onclick: async () => {
													if (!valid().every((v, i) => trip().formElements[i].required ? v : true)) {
														Swal2.fire({
															title: "Form is invalid",
															text: "Please fill out all required fields.",
															icon: "warning"
														});
														return;
													}
													let password = null;
													if (trip().hasPassword) {
														let res = await Swal2.fire({
															title: "What is the trip password",
															text: "Please input password",
															icon: "question",
															input: "text",
															inputLabel: "password"
														});
														if (res.isConfirmed) password = res.value ?? null;
														else return;
													}
													signUp({
														tripId: page.params.id ?? "",
														formData: responses(),
														password
													}).then((e) => {
														if (typeof e === "string") {
															Swal2.fire({
																title: "Error",
																text: e,
																icon: "error"
															});
															return;
														}
														Swal2.fire({
															title: "Success",
															text: "You have successfully signed up for this trip.",
															icon: "success"
														});
														invalidate("app:trip");
													});
												},
												children,
												$$slots: { default: true }
											});
										}
										$$renderer.push(`<!---->`);
									} else $$renderer.push(`<!--[-1--><p>You are already signed up for this trip.</p>`);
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