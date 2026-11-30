import { a as GOOGLE_API_KEY } from "./private.js";
//#region src/lib/server/drive.ts
var FOLDER_MIME = "application/vnd.google-apps.folder";
var API = "https://www.googleapis.com/drive/v3/files";
function driveConfigured() {
	return Boolean(GOOGLE_API_KEY);
}
function apiKey() {
	if (!GOOGLE_API_KEY) throw new Error("GOOGLE_API_KEY is not set");
	return GOOGLE_API_KEY;
}
async function listFolder(folderId) {
	const entries = [];
	let pageToken;
	do {
		const params = new URLSearchParams({
			q: `'${folderId.replace(/['\\]/g, "")}' in parents and trashed = false`,
			fields: "nextPageToken, files(id, name, mimeType, md5Checksum, modifiedTime, thumbnailLink)",
			pageSize: "1000",
			key: apiKey()
		});
		if (pageToken) params.set("pageToken", pageToken);
		const res = await fetch(`${API}?${params}`);
		if (!res.ok) {
			const body = await res.text().catch(() => "");
			throw new Error(`Google Drive API returned ${res.status}: ${body.slice(0, 300)}`);
		}
		const data = await res.json();
		entries.push(...data.files ?? []);
		pageToken = data.nextPageToken;
	} while (pageToken);
	return entries;
}
/**
* Every file under `folderId`, searching subfolders up to `maxDepth` levels deep.
* Folders themselves, Google Docs/Sheets/etc. and hidden files are left out.
*/
async function listDriveTree(folderId, maxDepth = 3, path = []) {
	const entries = await listFolder(folderId);
	const files = entries.filter((f) => !f.name.startsWith(".") && !f.mimeType.startsWith("application/vnd.google-apps.")).map((f) => ({
		...f,
		path
	}));
	if (path.length < maxDepth) {
		const folders = entries.filter((f) => f.mimeType === FOLDER_MIME);
		const nested = await Promise.all(folders.map((f) => listDriveTree(f.id, maxDepth, [...path, f.name])));
		files.push(...nested.flat());
	}
	return files;
}
/** Subfolders directly inside `folderId` (name and id). */
async function listDriveSubfolders(folderId) {
	return (await listFolder(folderId)).filter((f) => f.mimeType === FOLDER_MIME).map(({ id, name }) => ({
		id,
		name
	}));
}
/**
* Cache an async loader for `ttlMs`. Concurrent callers share one request, and if
* Drive is unreachable the last good value is returned along with the error.
*/
function cachedLoader(ttlMs, load) {
	let cache = null;
	let inFlight = null;
	return async function get(options = {}) {
		const maxAge = options.maxAgeMs ?? ttlMs;
		if (cache && Date.now() - cache.at < maxAge) return {
			value: cache.value,
			error: null
		};
		try {
			inFlight ??= load().finally(() => inFlight = null);
			const value = await inFlight;
			cache = {
				at: Date.now(),
				value
			};
			return {
				value,
				error: null
			};
		} catch (error) {
			return {
				value: cache?.value ?? null,
				error
			};
		}
	};
}
/**
* Download a file's contents from Drive, passing through Range requests (used by
* PDF viewers and videos). Returns the upstream Response; its body is a stream,
* so large files are never held in memory.
*/
function fetchDriveMedia(id, range) {
	const params = new URLSearchParams({
		alt: "media",
		key: apiKey()
	});
	return fetch(`${API}/${encodeURIComponent(id)}?${params}`, { headers: range ? { Range: range } : {} });
}
function drivePreviewUrl(id) {
	return `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview`;
}
function driveViewUrl(id) {
	return `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;
}
function driveFolderUrl(id) {
	return `https://drive.google.com/drive/folders/${encodeURIComponent(id)}`;
}
function driveDownloadUrl(id) {
	return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(id)}`;
}
//#endregion
export { drivePreviewUrl as a, listDriveSubfolders as c, driveFolderUrl as i, listDriveTree as l, driveConfigured as n, driveViewUrl as o, driveDownloadUrl as r, fetchDriveMedia as s, cachedLoader as t };

//# sourceMappingURL=drive.js.map