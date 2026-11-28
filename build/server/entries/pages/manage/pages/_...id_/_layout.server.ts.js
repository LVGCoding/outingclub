import { i as hasPermission } from "../../../../../chunks/auth.js";
import { i as redirect } from "../../../../../chunks/exports.js";
//#region src/routes/manage/pages/[...id]/+layout.server.ts
var load = async () => {
	if (!await hasPermission({ trip: ["manage"] })) return redirect(302, "/");
};
//#endregion
export { load };

//# sourceMappingURL=_layout.server.ts.js.map