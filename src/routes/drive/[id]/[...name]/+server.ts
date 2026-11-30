import { error } from '@sveltejs/kit';
import { fetchDriveMedia } from '#lib/server/drive';
import { getDriveLibrary } from '#lib/server/driveFiles';
import type { RequestHandler } from './$types';

/**
 * Serves a file from the club's Drive library: /drive/<fileId>/<filename>.
 * Only files inside DRIVE_FILES_FOLDER_ID are served, so the site can't be used
 * to fetch arbitrary Drive files. The file streams straight through (it is never
 * held in memory) and browsers/proxies are told to cache it.
 */
export const GET: RequestHandler = async ({ params, request }) => {
	let library = await getDriveLibrary();
	let meta = library?.byId.get(params.id);

	// A file just added to Drive may not be in the cached listing yet: refresh once
	// (at most every 30 seconds, so unknown IDs can't hammer the Drive API).
	if (library && !meta) {
		library = await getDriveLibrary({ maxAgeMs: 30_000 });
		meta = library?.byId.get(params.id);
	}
	if (!meta) error(404, 'File not found');

	const etag = `"${meta.md5Checksum ?? meta.modifiedTime ?? params.id}"`;
	const range = request.headers.get('range');

	const cacheHeaders = {
		ETag: etag,
		// Files can be replaced in Drive, so cache for a while and then revalidate.
		'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400'
	};

	if (!range && request.headers.get('if-none-match') === etag) {
		return new Response(null, { status: 304, headers: cacheHeaders });
	}

	const upstream = await fetchDriveMedia(params.id, range);
	if (!upstream.ok) {
		console.error(`Drive download failed for ${params.id}: ${upstream.status}`);
		await upstream.body?.cancel();
		error(upstream.status === 404 ? 404 : 502, 'Could not load the file from Google Drive');
	}

	const headers = new Headers(cacheHeaders);
	for (const name of ['content-type', 'content-length', 'content-range', 'last-modified']) {
		const value = upstream.headers.get(name);
		if (value) headers.set(name, value);
	}
	headers.set('Accept-Ranges', 'bytes');
	headers.set('X-Content-Type-Options', 'nosniff');
	headers.set('Content-Disposition', `inline; filename*=UTF-8''${encodeURIComponent(meta.name)}`);

	// SVGs can contain scripts; stop them running if someone opens one directly.
	if ((upstream.headers.get('content-type') ?? '').includes('svg')) {
		headers.set(
			'Content-Security-Policy',
			"default-src 'none'; style-src 'unsafe-inline'; sandbox"
		);
	}

	return new Response(upstream.body, { status: upstream.status, headers });
};
