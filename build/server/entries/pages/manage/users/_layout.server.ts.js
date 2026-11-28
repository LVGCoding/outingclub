import { i as hasPermission } from "../../../../chunks/auth.js";
import { i as redirect } from "../../../../chunks/exports.js";
//#region src/routes/manage/users/+layout.server.ts
var load = async (event) => {
	const userId = event.locals.user?.id;
	if (!userId || !await hasPermission({ user: ["view"] }, userId)) return redirect(302, "/");
	return {
		updateNotes: await hasPermission({ user: ["updateNotes"] }, userId),
		editUser: await hasPermission({ user: ["update"] }, userId),
		deleteUser: await hasPermission({ user: ["delete"] }, userId)
	};
};
//#endregion
export { load };

//# sourceMappingURL=_layout.server.ts.js.map