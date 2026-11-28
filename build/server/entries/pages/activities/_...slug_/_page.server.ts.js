import { a as getPage } from "../../../../chunks/page.remote.js";
import { t as renderLexical } from "../../../../chunks/render.js";
//#region src/routes/activities/[...slug]/+page.server.ts
var load = async ({ params }) => {
	const page = await getPage({
		path: params.slug,
		pageCategory: "activity"
	});
	for (const i of page.content) for (const j of i.columns) if (j.type === "card") j.content = renderLexical(j.content);
	else if (j.type === "bio") j.bio = renderLexical(j.bio);
	return { page };
};
//#endregion
export { load };

//# sourceMappingURL=_page.server.ts.js.map