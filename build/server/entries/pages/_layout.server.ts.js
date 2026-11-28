import { i as hasPermission } from "../../chunks/auth.js";
import { s as getPaths } from "../../chunks/page.remote.js";
//#region src/routes/+layout.server.ts
var load = async ({ locals, depends }) => {
	depends("app:paths");
	const user = locals.user;
	return {
		user,
		paths: await getPaths().then((res) => {
			const categories = {
				activity: [],
				club: [],
				main: [],
				social: []
			};
			for (const path of res) if (categories[path.pageCategory]) categories[path.pageCategory].push(path);
			else categories[path.pageCategory] = [path];
			return categories;
		}),
		canCreateTrips: await hasPermission({ trip: ["manage"] }, user?.id),
		canViewUsers: await hasPermission({ user: ["view"] }, user?.id),
		canCreatePages: await hasPermission({ page: ["create"] }, user?.id),
		canUploadFiles: await hasPermission({ files: ["upload"] }, user?.id),
		seed: Math.random() * 1e3
	};
};
//#endregion
export { load };

//# sourceMappingURL=_layout.server.ts.js.map