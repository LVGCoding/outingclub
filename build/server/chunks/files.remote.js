import { _ as __exportAll, a as db, o as files } from "./auth.js";
import "./error.js";
import { t as init_remote_functions } from "./remote-functions.js";
import { n as query } from "./remote.js";
import "drizzle-orm";
//#region src/routes/query/files.remote.ts
var files_remote_exports = /* @__PURE__ */ __exportAll({ getFiles: () => getFiles });
var getFiles = /* @__PURE__ */ query(async () => {
	return await db.select().from(files);
});
init_remote_functions(files_remote_exports, "src/routes/query/files.remote.ts", "1j6td4u");
for (const [name, fn] of Object.entries(files_remote_exports)) {
	fn.__.id = "1j6td4u/" + name;
	fn.__.name = name;
}
//#endregion
export { getFiles as n, files_remote_exports as t };

//# sourceMappingURL=files.remote.js.map