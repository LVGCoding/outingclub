import { UPLOAD_DIR as UPLOAD_DIR_SETTING } from '$app/env/private';
import type { Handle } from '@sveltejs/kit/hooks';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';

/**
 * Uploaded files live outside `static/`.
 *
 * Anything in `static/` is copied into the build once, at build time, so files
 * uploaded to a running production server would never be served (and deleted
 * files would keep being served). Instead, uploads are written to UPLOAD_DIR
 * and served at runtime by `handleUploads` below.
 */
export const UPLOAD_DIR = path.resolve(UPLOAD_DIR_SETTING);

/** URL prefixes that are served from UPLOAD_DIR. Must cover every URL createFileUrl in manage/files makes, plus /image/ (older seeded files). */
const UPLOAD_PREFIXES = ['/image/', '/images/', '/bgs/', '/pdfs/', '/goofyImages/'];

const MIME_TYPES: Record<string, string> = {
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.gif': 'image/gif',
	'.webp': 'image/webp',
	'.avif': 'image/avif',
	'.svg': 'image/svg+xml',
	'.ico': 'image/x-icon',
	'.bmp': 'image/bmp',
	'.pdf': 'application/pdf',
	'.mp4': 'video/mp4',
	'.webm': 'video/webm',
	'.mp3': 'audio/mpeg',
	'.txt': 'text/plain; charset=utf-8'
};

/**
 * Turn a file URL like `/images/foo.png` into an absolute path inside UPLOAD_DIR.
 * Throws if the URL would escape UPLOAD_DIR.
 */
export function uploadPathFromUrl(url: string): string {
	if (!url.startsWith('/')) {
		throw new Error('Invalid file URL');
	}

	const resolved = path.resolve(UPLOAD_DIR, url.slice(1));

	if (!resolved.startsWith(`${UPLOAD_DIR}${path.sep}`)) {
		throw new Error('Invalid file path');
	}

	return resolved;
}

/** Serves files from UPLOAD_DIR for the upload URL prefixes; everything else passes through. */
export const handleUploads: Handle = async ({ event, resolve }) => {
	const { pathname } = event.url;
	const method = event.request.method;

	if (
		(method !== 'GET' && method !== 'HEAD') ||
		!UPLOAD_PREFIXES.some((p) => pathname.startsWith(p))
	) {
		return resolve(event);
	}

	let filePath: string;
	try {
		filePath = uploadPathFromUrl(decodeURIComponent(pathname));
	} catch {
		return new Response('Not found', { status: 404 });
	}

	// Never serve hidden files or in-progress temp files from swaps.
	if (path.basename(filePath).startsWith('.') || filePath.endsWith('.tmp')) {
		return new Response('Not found', { status: 404 });
	}

	const info = await stat(filePath).catch(() => null);
	if (!info?.isFile()) {
		// Fall through so files that still live in static/ (or real routes) keep working.
		return resolve(event);
	}

	const etag = `W/"${info.size.toString(16)}-${Math.floor(info.mtimeMs).toString(16)}"`;
	const headers = new Headers({
		'Content-Type': MIME_TYPES[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream',
		'Content-Length': String(info.size),
		'Last-Modified': info.mtime.toUTCString(),
		ETag: etag,
		// Files can be swapped in place, so let browsers cache briefly and revalidate.
		'Cache-Control': 'public, max-age=300, must-revalidate',
		'X-Content-Type-Options': 'nosniff'
	});

	// SVGs can contain scripts; stop them running if someone opens one directly.
	if (filePath.toLowerCase().endsWith('.svg')) {
		headers.set(
			'Content-Security-Policy',
			"default-src 'none'; style-src 'unsafe-inline'; sandbox"
		);
	}

	if (event.request.headers.get('if-none-match') === etag) {
		return new Response(null, { status: 304, headers });
	}

	if (method === 'HEAD') {
		return new Response(null, { status: 200, headers });
	}

	const body = Readable.toWeb(createReadStream(filePath)) as ReadableStream;
	return new Response(body, { status: 200, headers });
};
