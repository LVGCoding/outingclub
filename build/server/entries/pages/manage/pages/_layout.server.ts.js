import { i as hasPermission } from "../../../../chunks/auth.js";
import { i as redirect } from "../../../../chunks/exports.js";
//#region src/routes/manage/pages/+layout.server.ts
var load = async (event) => {
	const userId = event.locals.user?.id;
	if (!userId || !await hasPermission({ page: ["create"] }, userId)) return redirect(302, "/");
};
//#endregion
export { load };

//# sourceMappingURL=_layout.server.ts.js.map