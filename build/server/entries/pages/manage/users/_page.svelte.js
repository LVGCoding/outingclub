import { Ut as escape_html, c as ensure_array_like, h as spread_props, n as attr_style, o as derived } from "../../../../chunks/server2.js";
import { n as Input, t as Label } from "../../../../chunks/label.js";
import { n as buttonVariants, t as Button } from "../../../../chunks/button.js";
import { t as Swal2 } from "../../../../chunks/utils.js";
import "../../../../chunks/button2.js";
import { n as renderSnippet, r as filterFn_includesString, t as DataTable, u as toast } from "../../../../chunks/DataTable.js";
import { a as Select_item, r as Select_trigger, s as Select_content, t as Select } from "../../../../chunks/select.js";
import { C as updateUser, E as updateUserPassword, O as Textarea, T as updateUserPaid, f as getUsers, i as deleteUser, m as removeOldUsers, w as updateUserNotes } from "../../../../chunks/trips.remote.js";
import { a as Dialog_footer, i as Dialog_header, o as Dialog_description, r as Dialog_title, s as Dialog_content, t as Dialog } from "../../../../chunks/dialog.js";
import { c as Dropdown_menu_item, l as Dropdown_menu_group, n as Dropdown_menu_trigger, o as Dropdown_menu_separator, s as Dropdown_menu_label, t as Dropdown_menu, u as Dropdown_menu_content } from "../../../../chunks/dropdown-menu.js";
import "../../../../chunks/input.js";
import { t as ActionWrapper } from "../../../../chunks/ActionWrapper.js";
import { a as Card_description, n as Card_title, o as Card_content, r as Card_header, s as Card_action, t as Card } from "../../../../chunks/card.js";
import { t as Badge } from "../../../../chunks/badge.js";
import { t as PhoneNumberInput } from "../../../../chunks/PhoneNumberInput.js";
import "../../../../chunks/textarea.js";
//#region src/routes/manage/users/+page.svelte
function Role($$renderer, { role }) {
	if (role === "admin") {
		$$renderer.push("<!--[0-->");
		Badge($$renderer, {
			variant: "destructive",
			children: ($$renderer) => {
				$$renderer.push(`<!---->Admin`);
			},
			$$slots: { default: true }
		});
	} else if (role === "leader") {
		$$renderer.push("<!--[1-->");
		Badge($$renderer, {
			children: ($$renderer) => {
				$$renderer.push(`<!---->Leader`);
			},
			$$slots: { default: true }
		});
	} else if (role === "member") {
		$$renderer.push("<!--[2-->");
		Badge($$renderer, {
			variant: "secondary",
			children: ($$renderer) => {
				$$renderer.push(`<!---->Member`);
			},
			$$slots: { default: true }
		});
	} else {
		$$renderer.push("<!--[-1-->");
		Badge($$renderer, {
			variant: "outline",
			children: ($$renderer) => {
				$$renderer.push(`<!---->Viewer`);
			},
			$$slots: { default: true }
		});
	}
	$$renderer.push(`<!--]-->`);
}
function Notes($$renderer, row) {
	$$renderer.push(`<div${attr_style(`display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: hidden;`)} class="max-w-50 cursor-pointer whitespace-pre-line">${escape_html(row.original.notes)}</div>`);
}
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const data = getUsers();
		let { $$slots, $$events, ...pageData } = $$props;
		let editingUser = null;
		let saving = false;
		let name = "";
		let email = "";
		let phoneNumber = "";
		let notes = "";
		let role = "member";
		let year = (/* @__PURE__ */ new Date()).getFullYear();
		let password = "";
		let currentSchoolYear = (/* @__PURE__ */ new Date()).getMonth() >= 6 ? (/* @__PURE__ */ new Date()).getFullYear() : (/* @__PURE__ */ new Date()).getFullYear() - 1;
		function semestersPaid(user) {
			const split = user.paidDuesEnd.split("/");
			const paidYear = Number(split[0]);
			const paidMonth = Number(split[1]);
			const currentMonth = (/* @__PURE__ */ new Date()).getMonth();
			const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
			if (paidYear < currentYear) return [];
			if (paidYear === currentYear) {
				if (paidMonth < currentMonth) return [];
				if (paidMonth === 4) return ["Spring " + currentYear];
				if (paidMonth === 7) return ["Summer " + currentYear];
				if (paidMonth === 11) return ["Fall " + currentYear];
			}
			if (paidYear > currentYear) return ["Fall " + currentYear, "Spring " + paidYear];
			return [];
		}
		function className(year) {
			if (year < 0) return "Grad Student";
			const difference = currentSchoolYear - year;
			if (difference === 0) return "Freshman";
			if (difference === 1) return "Sophomore";
			if (difference === 2) return "Junior";
			if (difference === 3) return "Senior";
			return "Senior+";
		}
		const columns = [
			{
				header: "Name",
				accessorKey: "name",
				filterFn: filterFn_includesString,
				meta: {
					filter: "text",
					filterPlaceholder: "Search names..."
				}
			},
			{
				header: "Email",
				accessorKey: "email",
				filterFn: filterFn_includesString,
				meta: {
					filter: "text",
					filterPlaceholder: "Search emails..."
				}
			},
			{
				id: "class",
				header: "Class",
				accessorKey: "yearJoined",
				cell: ({ row }) => className(row.original.yearJoined),
				filterFn: (row, columnId, value) => {
					if (!value) return true;
					console.log(value, row.getValue(columnId));
					return value.includes(row.getValue(columnId));
				},
				meta: {
					filter: "select",
					filterPlaceholder: "Any class",
					filterOptions: [
						{
							label: "Freshman",
							value: "Freshman"
						},
						{
							label: "Sophomore",
							value: "Sophomore"
						},
						{
							label: "Junior",
							value: "Junior"
						},
						{
							label: "Senior",
							value: "Senior"
						},
						{
							label: "Senior+",
							value: "Senior+"
						},
						{
							label: "Grad Student",
							value: "Grad Student"
						}
					]
				}
			},
			{
				header: "Role",
				accessorKey: "role",
				filterFn: (row, columnId, value) => {
					if (!value) return true;
					return value.includes(row.getValue(columnId));
				},
				cell: ({ row }) => {
					return renderSnippet(Role, { role: row.original.role ?? "" });
				},
				meta: {
					filter: "select",
					filterPlaceholder: "Any role",
					filterOptions: [
						{
							label: "Member",
							value: "member"
						},
						{
							label: "Admin",
							value: "admin"
						},
						{
							label: "Leader",
							value: "leader"
						},
						{
							label: "Viewer",
							value: "viewer"
						}
					]
				}
			},
			{
				header: "Phone",
				accessorKey: "phoneNumber",
				filterFn: filterFn_includesString,
				meta: {
					filter: "text",
					filterPlaceholder: "Search phone numbers..."
				}
			},
			{
				header: "Notes",
				accessorKey: "notes",
				filterFn: filterFn_includesString,
				cell: ({ row }) => {
					return renderSnippet(Notes, row);
				},
				meta: {
					filter: "text",
					filterPlaceholder: "Search notes..."
				}
			},
			{
				id: "paid",
				header: "Paid",
				accessorKey: "paidDues",
				cell: ({ row }) => {
					return renderSnippet(Paid, row);
				},
				filterFn: (row, columnId, value) => {
					if (!value) return true;
					return value.includes(row.original.paidDues);
				},
				meta: {
					filter: "select",
					filterPlaceholder: "Any payment status",
					filterOptions: [{
						label: "Paid",
						value: true
					}, {
						label: "Unpaid",
						value: false
					}]
				}
			},
			{
				id: "actions",
				header: "",
				enableSorting: false,
				enableColumnFilter: false,
				cell: ({ row }) => {
					return renderSnippet(Actions, row);
				}
			}
		];
		const userData = derived(() => data.current ?? []);
		function openEdit(user) {
			editingUser = user;
			name = user.name;
			email = user.email;
			phoneNumber = user.phoneNumber;
			notes = user.notes ?? "";
			role = user.role ?? "viewer";
			year = user.yearJoined;
			password = "";
		}
		function closeEdit() {
			editingUser = null;
			password = "";
		}
		async function saveUser() {
			if (!editingUser) return;
			saving = true;
			try {
				if (pageData.data.editUser) await updateUser({
					id: editingUser.id,
					name,
					email,
					phoneNumber,
					notes,
					role,
					yearJoined: year
				});
				else await updateUserNotes({
					id: editingUser.id,
					notes
				});
				if (password.length > 0) await updateUserPassword({
					userId: editingUser.id,
					password
				});
				toast.success("User updated");
				closeEdit();
				await data.refresh();
			} catch (error) {
				console.error(error);
				toast.error(error instanceof Error ? error.message : "Failed to update user");
			} finally {
				saving = false;
			}
		}
		function Paid($$renderer, row) {
			const sems = semestersPaid(row.original);
			$$renderer.push(`<div class="flex flex-col gap-1">`);
			if (sems.length === 0) {
				$$renderer.push("<!--[0-->");
				Badge($$renderer, {
					children: ($$renderer) => {
						$$renderer.push(`<!---->Not Paid`);
					},
					$$slots: { default: true }
				});
			} else {
				$$renderer.push(`<!--[-1--><!--[-->`);
				const each_array = ensure_array_like(sems);
				for (let i = 0, $$length = each_array.length; i < $$length; i++) {
					let sem = each_array[i];
					Badge($$renderer, {
						children: ($$renderer) => {
							$$renderer.push(`<!---->${escape_html(sem)}`);
						},
						$$slots: { default: true }
					});
				}
				$$renderer.push(`<!--]-->`);
			}
			$$renderer.push(`<!--]--></div>`);
		}
		function Actions($$renderer, row) {
			if (pageData.data.updateNotes) {
				$$renderer.push("<!--[0-->");
				Button($$renderer, {
					variant: "outline",
					size: "sm",
					onclick: () => openEdit(row.original),
					children: ($$renderer) => {
						$$renderer.push(`<!---->Notes`);
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (pageData.data.editUser) {
				$$renderer.push("<!--[0-->");
				Button($$renderer, {
					variant: "outline",
					size: "sm",
					onclick: () => openEdit(row.original),
					children: ($$renderer) => {
						$$renderer.push(`<!---->Edit`);
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (pageData.data.deleteUser) {
				$$renderer.push("<!--[0-->");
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
													{
														function children($$renderer, { props, spinnerIcon }) {
															if (Dropdown_menu_item) {
																$$renderer.push("<!--[-->");
																Dropdown_menu_item($$renderer, spread_props([props, {
																	title: "User paid for 2 semesters",
																	children: ($$renderer) => {
																		spinnerIcon($$renderer);
																		$$renderer.push(`<!----> Paid 2 semesters`);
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
																await updateUserPaid({
																	id: row.original.id,
																	paid: true,
																	semesters: 2
																});
																data.refresh();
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
																	title: "User paid for 1 semester",
																	children: ($$renderer) => {
																		spinnerIcon($$renderer);
																		$$renderer.push(`<!----> Paid 1 semester`);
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
																await updateUserPaid({
																	id: row.original.id,
																	paid: true,
																	semesters: 1
																});
																data.refresh();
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
																	title: "Set this user to unpaid",
																	children: ($$renderer) => {
																		spinnerIcon($$renderer);
																		$$renderer.push(`<!----> Mark user unpaid`);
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
																await updateUserPaid({
																	id: row.original.id,
																	paid: false,
																	semesters: 1
																});
																data.refresh();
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
																	title: "Delete this user",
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
																if (!(await Swal2.fire({
																	title: "Delete User",
																	text: "Are you sure you want to delete this user?",
																	icon: "warning",
																	showCancelButton: true,
																	confirmButtonText: "Delete",
																	cancelButtonText: "Cancel"
																})).isConfirmed) return;
																await deleteUser({ userId: row.original.id });
																data.refresh();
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
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
		}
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
												$$renderer.push(`<!---->User Management`);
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
												$$renderer.push(`<!---->Manage club members and their information. <br/> You can shift click the sort icon to sort by multiple columns.`);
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
												if (pageData.data.deleteUser) {
													$$renderer.push("<!--[0-->");
													{
														function children($$renderer, { props, spinnerIcon }) {
															Button($$renderer, spread_props([
																{
																	variant: "link",
																	size: "sm"
																},
																props,
																{
																	children: ($$renderer) => {
																		spinnerIcon($$renderer);
																		$$renderer.push(`<!----> Remove Old users`);
																	},
																	$$slots: { default: true }
																}
															]));
														}
														ActionWrapper($$renderer, {
															onclick: async () => {
																if ((await Swal2.fire({
																	icon: "warning",
																	title: "Are you sure.",
																	text: "Are your sure you want to remove all users older than 2 years",
																	showDenyButton: true
																})).isConfirmed) {
																	await removeOldUsers();
																	data.refresh();
																}
															},
															children,
															$$slots: { default: true }
														});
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
						if (Card_content) {
							$$renderer.push("<!--[-->");
							Card_content($$renderer, {
								class: "p-0",
								children: ($$renderer) => {
									DataTable($$renderer, {
										data: userData(),
										columns,
										pageSize: 25,
										emptyMessage: "No users found."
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
			$$renderer.push(`</div> `);
			if (Dialog) {
				$$renderer.push("<!--[-->");
				Dialog($$renderer, {
					open: editingUser !== null,
					onOpenChange: (open) => {
						if (!open) closeEdit();
					},
					children: ($$renderer) => {
						if (Dialog_content) {
							$$renderer.push("<!--[-->");
							Dialog_content($$renderer, {
								class: "max-h-[90vh] overflow-y-auto sm:max-w-lg",
								children: ($$renderer) => {
									if (Dialog_header) {
										$$renderer.push("<!--[-->");
										Dialog_header($$renderer, {
											children: ($$renderer) => {
												if (Dialog_title) {
													$$renderer.push("<!--[-->");
													Dialog_title($$renderer, {
														children: ($$renderer) => {
															$$renderer.push(`<!---->Edit User`);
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
															$$renderer.push(`<!---->Update this user's club information and account settings.`);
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
									$$renderer.push(` <div class="flex flex-col gap-4 space-y-5 py-4">`);
									if (pageData.data.editUser) {
										$$renderer.push("<!--[0-->");
										var bind_get = () => year?.toString();
										var bind_set = (v) => year = Number(v);
										var bind_get_1 = () => role;
										var bind_set_1 = (v) => role = v;
										$$renderer.push(`<div>`);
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
											class: "mt-2",
											get value() {
												return name;
											},
											set value($$value) {
												name = $$value;
												$$settled = false;
											}
										});
										$$renderer.push(`<!----></div> <div>`);
										Label($$renderer, {
											for: "email",
											children: ($$renderer) => {
												$$renderer.push(`<!---->Email`);
											},
											$$slots: { default: true }
										});
										$$renderer.push(`<!----> `);
										Input($$renderer, {
											id: "email",
											type: "email",
											class: "mt-2",
											get value() {
												return email;
											},
											set value($$value) {
												email = $$value;
												$$settled = false;
											}
										});
										$$renderer.push(`<!----></div> <div>`);
										Label($$renderer, {
											for: "phone",
											children: ($$renderer) => {
												$$renderer.push(`<!---->Phone Number`);
											},
											$$slots: { default: true }
										});
										$$renderer.push(`<!----> `);
										PhoneNumberInput($$renderer, {
											id: "phone",
											type: "tel",
											class: "mt-2",
											get value() {
												return phoneNumber;
											},
											set value($$value) {
												phoneNumber = $$value;
												$$settled = false;
											}
										});
										$$renderer.push(`<!----></div> <div>`);
										Label($$renderer, {
											children: ($$renderer) => {
												$$renderer.push(`<!---->Class`);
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
																$$renderer.push(`<!---->${escape_html(className(year))}`);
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
										$$renderer.push(`</div> <div>`);
										Label($$renderer, {
											children: ($$renderer) => {
												$$renderer.push(`<!---->Role`);
											},
											$$slots: { default: true }
										});
										$$renderer.push(`<!----> `);
										if (Select) {
											$$renderer.push("<!--[-->");
											Select($$renderer, {
												type: "single",
												get value() {
													return bind_get_1();
												},
												set value($$value) {
													bind_set_1($$value);
												},
												children: ($$renderer) => {
													if (Select_trigger) {
														$$renderer.push("<!--[-->");
														Select_trigger($$renderer, {
															class: "mt-2 w-full",
															children: ($$renderer) => {
																$$renderer.push(`<!---->${escape_html(role[0].toUpperCase() + role.substring(1))}`);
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
																		value: "member",
																		children: ($$renderer) => {
																			$$renderer.push(`<!---->Member`);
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
																		value: "admin",
																		children: ($$renderer) => {
																			$$renderer.push(`<!---->Admin`);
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
																		value: "viewer",
																		children: ($$renderer) => {
																			$$renderer.push(`<!---->Viewer`);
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
																		value: "leader",
																		children: ($$renderer) => {
																			$$renderer.push(`<!---->Leader`);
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
										$$renderer.push(`</div> <div>`);
										Label($$renderer, {
											for: "password",
											children: ($$renderer) => {
												$$renderer.push(`<!---->New Password`);
											},
											$$slots: { default: true }
										});
										$$renderer.push(`<!----> `);
										Input($$renderer, {
											id: "password",
											type: "password",
											placeholder: "Leave blank to keep current password",
											class: "mt-2",
											get value() {
												return password;
											},
											set value($$value) {
												password = $$value;
												$$settled = false;
											}
										});
										$$renderer.push(`<!----> <p class="mt-1 text-xs text-muted-foreground">Only enter a password if you want to change it.</p></div>`);
									} else $$renderer.push("<!--[-1-->");
									$$renderer.push(`<!--]--> <div>`);
									Label($$renderer, {
										for: "notes",
										children: ($$renderer) => {
											$$renderer.push(`<!---->Leader Notes`);
										},
										$$slots: { default: true }
									});
									$$renderer.push(`<!----> `);
									Textarea($$renderer, {
										id: "notes",
										placeholder: "Important information for trip leaders...",
										class: "mt-2 min-h-24",
										get value() {
											return notes;
										},
										set value($$value) {
											notes = $$value;
											$$settled = false;
										}
									});
									$$renderer.push(`<!----> <p class="mt-1 text-xs text-muted-foreground">These notes are visible to trip leaders.</p></div></div> `);
									if (Dialog_footer) {
										$$renderer.push("<!--[-->");
										Dialog_footer($$renderer, {
											children: ($$renderer) => {
												Button($$renderer, {
													variant: "outline",
													onclick: closeEdit,
													disabled: saving,
													children: ($$renderer) => {
														$$renderer.push(`<!---->Cancel`);
													},
													$$slots: { default: true }
												});
												$$renderer.push(`<!----> `);
												Button($$renderer, {
													onclick: saveUser,
													disabled: saving,
													children: ($$renderer) => {
														$$renderer.push(`<!---->${escape_html(saving ? "Saving..." : "Save Changes")}`);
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