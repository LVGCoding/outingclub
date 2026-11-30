import { t as error } from "../../../../../chunks/exports.js";
import { s as fetchDriveMedia } from "../../../../../chunks/drive.js";
import { n as getDriveLibrary } from "../../../../../chunks/driveFiles.js";
//#region src/routes/drive/[id]/[...name]/+server.ts
/**
* Serves a file from the club's Drive library: /drive/<fileId>/<filename>.
* Only files inside DRIVE_FILES_FOLDER_ID are served, so the site can't be used
* to fetch arbitrary Drive files. The file streams straight through (it is never
* held in memory) and browsers/proxies are told to cache it.
*/
var GET = async ({ params, request }) => {
	let library = await getDriveLibrary();
	let meta = library?.byId.get(params.id);
	if (library && !meta) {
		library = await getDriveLibrary({ maxAgeMs: 3e4 });
		meta = library?.byId.get(params.id);
	}
	if (!meta) error(404, "File not found");
	const etag = `"${meta.md5Checksum ?? meta.modifiedTime ?? params.id}"`;
	const range = request.headers.get("range");
	const cacheHeaders = {
		ETag: etag,
		"Cache-Control": "public, max-age=3600, stale-while-revalidate=86400"
	};
	if (!range && request.headers.get("if-none-match") === etag) return new Response(null, {
		status: 304,
		headers: cacheHeaders
	});
	const upstream = await fetchDriveMedia(params.id, range);
	if (!upstream.ok) {
		console.error(`Drive download failed for ${params.id}: ${upstream.status}`);
		await upstream.body?.cancel();
		error(upstream.status === 404 ? 404 : 502, "Could not load the file from Google Drive");
	}
	const headers = new Headers(cacheHeaders);
	for (const name of [
		"content-type",
		"content-length",
		"content-range",
		"last-modified"
	]) {
		const value = upstream.headers.get(name);
		if (value) headers.set(name, value);
	}
	headers.set("Accept-Ranges", "bytes");
	headers.set("X-Content-Type-Options", "nosniff");
	headers.set("Content-Disposition", `inline; filename*=UTF-8''${encodeURIComponent(meta.name)}`);
	if ((upstream.headers.get("content-type") ?? "").includes("svg")) headers.set("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; sandbox");
	return new Response(upstream.body, {
		status: upstream.status,
		headers
	});
};
//#endregion
export { GET };

//# sourceMappingURL=_server.ts.js.map