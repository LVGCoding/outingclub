import { _ as __exportAll, c as pageCategoryValid, i as hasPermission, l as pages, o as db } from "./auth.js";
import "./error.js";
import { t as init_remote_functions } from "./remote-functions.js";
import { a as command, n as query } from "./remote.js";
import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import * as v from "valibot";
//#region src/routes/query/page.remote.ts
var page_remote_exports = /* @__PURE__ */ __exportAll({
	createExternalPage: () => createExternalPage,
	createInternalPage: () => createInternalPage,
	deletePage: () => deletePage,
	duplicatePage: () => duplicatePage,
	getPage: () => getPage,
	getPageById: () => getPageById,
	getPaths: () => getPaths,
	updatePage: () => updatePage,
	updatePageOrder: () => updatePageOrder
});
var getPage = /* @__PURE__ */ query(v.object({
	path: v.string(),
	pageCategory: pageCategoryValid
}), async ({ path, pageCategory }) => {
	const pathFound = await db.query.pages.findFirst({
		columns: {
			content: true,
			id: true,
			link: true,
			pageCategory: true,
			path: true,
			title: true
		},
		where: and(eq(pages.path, path), eq(pages.pageCategory, pageCategory))
	});
	return {
		...pathFound,
		content: pathFound?.content
	};
});
var getPageById = /* @__PURE__ */ query(v.object({ id: v.string() }), async ({ id }) => {
	const pathFound = await db.query.pages.findFirst({
		columns: {
			content: true,
			id: true,
			link: true,
			pageCategory: true,
			path: true,
			title: true
		},
		where: eq(pages.id, id)
	});
	return {
		...pathFound,
		content: pathFound?.content
	};
});
var duplicatePage = /* @__PURE__ */ command(v.object({ id: v.string() }), async ({ id }) => {
	const page = await getPageById({ id });
	if (!page) return;
	const lastOrder = await db.query.pages.findFirst({
		columns: { order: true },
		orderBy: desc(pages.order),
		where: eq(pages.pageCategory, page.pageCategory ?? "activity")
	});
	return await db.insert(pages).values({
		title: page.title ?? "",
		path: page.path + "-copy",
		link: false,
		pageCategory: page.pageCategory ?? "activity",
		content: page.content,
		order: lastOrder?.order ?? 0
	}).returning();
});
var getPaths = /* @__PURE__ */ query(async () => {
	return await db.query.pages.findMany({
		columns: {
			path: true,
			pageCategory: true,
			title: true,
			id: true,
			link: true,
			order: true
		},
		orderBy: asc(pages.order)
	});
});
var createExternalPage = /* @__PURE__ */ command(v.object({
	title: v.string(),
	link: v.string(),
	category: pageCategoryValid
}), async ({ link, title, category }) => {
	if (!await hasPermission({ page: ["create"] })) throw new Error("Permission Denied");
	const lastOrder = await db.query.pages.findFirst({
		columns: { order: true },
		orderBy: desc(pages.order),
		where: eq(pages.pageCategory, category ?? "activity")
	});
	return await db.insert(pages).values({
		title,
		path: link,
		link: true,
		pageCategory: category,
		content: [],
		order: lastOrder?.order ?? 0
	}).returning();
});
var createInternalPage = /* @__PURE__ */ command(v.object({ category: pageCategoryValid }), async ({ category }) => {
	if (!await hasPermission({ page: ["create"] })) throw new Error("Permission Denied");
	const lastOrder = await db.query.pages.findFirst({
		columns: { order: true },
		orderBy: desc(pages.order),
		where: eq(pages.pageCategory, category ?? "activity")
	});
	return (await db.insert(pages).values({
		title: "",
		path: "",
		link: false,
		pageCategory: category,
		content: [],
		order: lastOrder?.order ?? 0
	}).returning())[0].id;
});
var deletePage = /* @__PURE__ */ command(v.object({ id: v.string() }), async ({ id }) => {
	if (!await hasPermission({ page: ["delete"] })) throw new Error("Permission Denied");
	await db.delete(pages).where(eq(pages.id, id));
});
var updatePage = /* @__PURE__ */ command(v.object({
	id: v.string(),
	title: v.string(),
	path: v.string(),
	type: pageCategoryValid,
	content: v.array(v.unknown())
}), async ({ id, title, path, type, content }) => {
	if (!await hasPermission({ page: ["update"] })) throw new Error("Permission Denied");
	console.log(type);
	await db.update(pages).set({
		title,
		path,
		pageCategory: type,
		content
	}).where(eq(pages.id, id));
});
var updatePageOrder = /* @__PURE__ */ command(v.array(v.object({
	id: v.string(),
	order: v.number()
})), async (items) => {
	if (!await hasPermission({ page: ["update"] })) throw new Error("Permission Denied");
	if (items.length > 0) await db.update(pages).set({ order: sql`CASE
            ${sql.join(items.map((item) => sql`WHEN ${pages.id} = ${item.id} THEN ${item.order}`), sql` `)}
            ELSE ${pages.order}
          END` }).where(inArray(pages.id, items.map((item) => item.id)));
});
init_remote_functions(page_remote_exports, "src/routes/query/page.remote.ts", "76ia1k");
for (const [name, fn] of Object.entries(page_remote_exports)) {
	fn.__.id = "76ia1k/" + name;
	fn.__.name = name;
}
//#endregion
export { getPage as a, page_remote_exports as c, duplicatePage as i, updatePage as l, createInternalPage as n, getPageById as o, deletePage as r, getPaths as s, createExternalPage as t, updatePageOrder as u };

//# sourceMappingURL=page.remote.js.map