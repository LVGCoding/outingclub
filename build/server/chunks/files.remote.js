import { _ as __exportAll, i as hasPermission, o as db, s as files } from "./auth.js";
import "./error.js";
import { t as init_remote_functions } from "./remote-functions.js";
import { n as query } from "./remote.js";
import { n as getDriveLibrary, t as driveLibraryConfigured } from "./driveFiles.js";
//#region src/routes/query/files.remote.ts
var files_remote_exports = /* @__PURE__ */ __exportAll({
	getDriveFolders: () => getDriveFolders,
	getFiles: () => getFiles
});
/** Every file the site can use: uploads first, then files from the club's Google Drive folder. */
var getFiles = /* @__PURE__ */ query(async () => {
	const [uploads, drive] = await Promise.all([db.select().from(files), getDriveLibrary()]);
	return [...uploads.map((f) => ({
		...f,
		source: "upload"
	})), ...drive?.files ?? []];
});
/** Links to the Drive folders, for the Manage Files page. */
var getDriveFolders = /* @__PURE__ */ query(async () => {
	if (!await hasPermission({ files: ["upload"] })) throw new Error("Permission Denied");
	if (!driveLibraryConfigured()) return { configured: false };
	const drive = await getDriveLibrary();
	return {
		configured: true,
		available: drive !== null,
		rootUrl: drive?.rootUrl ?? null,
		folders: drive?.folders ?? {}
	};
});
init_remote_functions(files_remote_exports, "src/routes/query/files.remote.ts", "1j6td4u");
for (const [name, fn] of Object.entries(files_remote_exports)) {
	fn.__.id = "1j6td4u/" + name;
	fn.__.name = name;
}
//#endregion
export { getDriveFolders as n, getFiles as r, files_remote_exports as t };

//# sourceMappingURL=files.remote.js.map