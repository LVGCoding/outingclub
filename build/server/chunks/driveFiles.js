import { i as DRIVE_FILES_FOLDER_ID } from "./private.js";
import { c as listDriveSubfolders, i as driveFolderUrl, l as listDriveTree, n as driveConfigured, o as driveViewUrl, t as cachedLoader } from "./drive.js";
//#region src/lib/server/driveFiles.ts
/**
* The club's Google Drive file library. DRIVE_FILES_FOLDER_ID points at a public
* folder with one subfolder per file type:
*
*   Images/  Backgrounds/  PDFs/  Goofy/
*
* Files dropped into those folders (or folders nested inside them) appear on the
* site within a few minutes, served by /drive/<id>/<name>.
*/
var CACHE_MS = 3e5;
/** Subfolder names (lowercased, spaces/underscores/dashes removed) for each file type. */
var FOLDER_ALIASES = {
	images: "images",
	image: "images",
	photos: "images",
	pictures: "images",
	backgrounds: "backgrounds",
	background: "backgrounds",
	bgs: "backgrounds",
	pdfs: "pdfs",
	pdf: "pdfs",
	documents: "pdfs",
	goofy: "goofyImages",
	goofyimages: "goofyImages",
	goofyimage: "goofyImages"
};
function fileTypeForFolder(name) {
	if (!name) return null;
	return FOLDER_ALIASES[name.toLowerCase().replace(/[\s_-]+/g, "")] ?? null;
}
function driveFileUrl(id, name) {
	return `/drive/${encodeURIComponent(id)}/${encodeURIComponent(name)}`;
}
var loadLibrary = cachedLoader(CACHE_MS, async () => {
	const root = DRIVE_FILES_FOLDER_ID;
	const [tree, subfolders] = await Promise.all([listDriveTree(root), listDriveSubfolders(root)]);
	const files = [];
	const byId = /* @__PURE__ */ new Map();
	for (const f of tree) {
		const type = fileTypeForFolder(f.path[0]);
		if (!type) continue;
		files.push({
			id: `drive:${f.id}`,
			name: f.name.replace(/\.[a-z0-9]{2,5}$/i, ""),
			url: driveFileUrl(f.id, f.name),
			type,
			source: "drive",
			thumbnail: f.thumbnailLink,
			driveUrl: driveViewUrl(f.id)
		});
		byId.set(f.id, {
			name: f.name,
			md5Checksum: f.md5Checksum,
			modifiedTime: f.modifiedTime
		});
	}
	files.sort((a, b) => a.name.localeCompare(b.name, void 0, { numeric: true }));
	const folders = {};
	for (const folder of subfolders) {
		const type = fileTypeForFolder(folder.name);
		if (type && !folders[type]) folders[type] = driveFolderUrl(folder.id);
	}
	return {
		files,
		byId,
		folders,
		rootUrl: driveFolderUrl(root)
	};
});
function driveLibraryConfigured() {
	return driveConfigured() && Boolean(DRIVE_FILES_FOLDER_ID);
}
/**
* The Drive library, or null if not configured. If Drive can't be reached, the
* last good listing is used (or null if there never was one).
*/
async function getDriveLibrary(options) {
	if (!driveLibraryConfigured()) return null;
	const { value, error } = await loadLibrary(options);
	if (error) console.error("Failed to list the Drive file library:", error);
	return value;
}
//#endregion
export { getDriveLibrary as n, driveLibraryConfigured as t };

//# sourceMappingURL=driveFiles.js.map