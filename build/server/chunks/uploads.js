import { s as UPLOAD_DIR$1 } from "./private.js";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
//#region src/lib/server/uploads.ts
/**
* Uploaded files live outside `static/`.
*
* Anything in `static/` is copied into the build once, at build time, so files
* uploaded to a running production server would never be served (and deleted
* files would keep being served). Instead, uploads are written to UPLOAD_DIR
* and served at runtime by `handleUploads` below.
*/
var UPLOAD_DIR = path.resolve(UPLOAD_DIR$1);
/** URL prefixes that are served from UPLOAD_DIR. Must cover every URL createFileUrl in manage/files makes, plus /image/ (older seeded files). */
var UPLOAD_PREFIXES = [
	"/image/",
	"/images/",
	"/bgs/",
	"/pdfs/",
	"/goofyImages/"
];
var MIME_TYPES = {
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".gif": "image/gif",
	".webp": "image/webp",
	".avif": "image/avif",
	".svg": "image/svg+xml",
	".ico": "image/x-icon",
	".bmp": "image/bmp",
	".pdf": "application/pdf",
	".mp4": "video/mp4",
	".webm": "video/webm",
	".mp3": "audio/mpeg",
	".txt": "text/plain; charset=utf-8"
};
/**
* Turn a file URL like `/images/foo.png` into an absolute path inside UPLOAD_DIR.
* Throws if the URL would escape UPLOAD_DIR.
*/
function uploadPathFromUrl(url) {
	if (!url.startsWith("/")) throw new Error("Invalid file URL");
	const resolved = path.resolve(UPLOAD_DIR, url.slice(1));
	if (!resolved.startsWith(`${UPLOAD_DIR}${path.sep}`)) throw new Error("Invalid file path");
	return resolved;
}
/** Serves files from UPLOAD_DIR for the upload URL prefixes; everything else passes through. */
var handleUploads = async ({ event, resolve }) => {
	const { pathname } = event.url;
	const method = event.request.method;
	if (method !== "GET" && method !== "HEAD" || !UPLOAD_PREFIXES.some((p) => pathname.startsWith(p))) return resolve(event);
	let filePath;
	try {
		filePath = uploadPathFromUrl(decodeURIComponent(pathname));
	} catch {
		return new Response("Not found", { status: 404 });
	}
	if (path.basename(filePath).startsWith(".") || filePath.endsWith(".tmp")) return new Response("Not found", { status: 404 });
	const info = await stat(filePath).catch(() => null);
	if (!info?.isFile()) return resolve(event);
	const etag = `W/"${info.size.toString(16)}-${Math.floor(info.mtimeMs).toString(16)}"`;
	const headers = new Headers({
		"Content-Type": MIME_TYPES[path.extname(filePath).toLowerCase()] ?? "application/octet-stream",
		"Content-Length": String(info.size),
		"Last-Modified": info.mtime.toUTCString(),
		ETag: etag,
		"Cache-Control": "public, max-age=300, must-revalidate",
		"X-Content-Type-Options": "nosniff"
	});
	if (filePath.toLowerCase().endsWith(".svg")) headers.set("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; sandbox");
	if (event.request.headers.get("if-none-match") === etag) return new Response(null, {
		status: 304,
		headers
	});
	if (method === "HEAD") return new Response(null, {
		status: 200,
		headers
	});
	const body = Readable.toWeb(createReadStream(filePath));
	return new Response(body, {
		status: 200,
		headers
	});
};
//#endregion
export { uploadPathFromUrl as n, handleUploads as t };

//# sourceMappingURL=uploads.js.map