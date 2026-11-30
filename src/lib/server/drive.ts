import { GOOGLE_API_KEY } from '$app/env/private';

/**
 * Small Google Drive helper for public ("Anyone with the link can view") folders,
 * using an API key. Used by the Cairn archive and the site's Drive file library.
 */

export type DriveFile = {
	id: string;
	name: string;
	mimeType: string;
	md5Checksum?: string;
	modifiedTime?: string;
	/** Short-lived Google-hosted thumbnail URL (refreshed with each listing). */
	thumbnailLink?: string;
	/** Names of the folders between the listed root folder and this file. */
	path: string[];
};

export const FOLDER_MIME = 'application/vnd.google-apps.folder';
const API = 'https://www.googleapis.com/drive/v3/files';

export function driveConfigured(): boolean {
	return Boolean(GOOGLE_API_KEY);
}

function apiKey(): string {
	if (!GOOGLE_API_KEY) throw new Error('GOOGLE_API_KEY is not set');
	return GOOGLE_API_KEY;
}

type RawEntry = Omit<DriveFile, 'path'>;

async function listFolder(folderId: string): Promise<RawEntry[]> {
	const entries: RawEntry[] = [];
	let pageToken: string | undefined;

	do {
		const params = new URLSearchParams({
			q: `'${folderId.replace(/['\\]/g, '')}' in parents and trashed = false`,
			fields: 'nextPageToken, files(id, name, mimeType, md5Checksum, modifiedTime, thumbnailLink)',
			pageSize: '1000',
			key: apiKey()
		});
		if (pageToken) params.set('pageToken', pageToken);

		const res = await fetch(`${API}?${params}`);
		if (!res.ok) {
			const body = await res.text().catch(() => '');
			throw new Error(`Google Drive API returned ${res.status}: ${body.slice(0, 300)}`);
		}
		const data = (await res.json()) as { files?: RawEntry[]; nextPageToken?: string };
		entries.push(...(data.files ?? []));
		pageToken = data.nextPageToken;
	} while (pageToken);

	return entries;
}

/**
 * Every file under `folderId`, searching subfolders up to `maxDepth` levels deep.
 * Folders themselves, Google Docs/Sheets/etc. and hidden files are left out.
 */
export async function listDriveTree(
	folderId: string,
	maxDepth = 3,
	path: string[] = []
): Promise<DriveFile[]> {
	const entries = await listFolder(folderId);
	const files: DriveFile[] = entries
		.filter(
			(f) => !f.name.startsWith('.') && !f.mimeType.startsWith('application/vnd.google-apps.')
		)
		.map((f) => ({ ...f, path }));

	if (path.length < maxDepth) {
		const folders = entries.filter((f) => f.mimeType === FOLDER_MIME);
		const nested = await Promise.all(
			folders.map((f) => listDriveTree(f.id, maxDepth, [...path, f.name]))
		);
		files.push(...nested.flat());
	}

	return files;
}

/** Subfolders directly inside `folderId` (name and id). */
export async function listDriveSubfolders(folderId: string) {
	const entries = await listFolder(folderId);
	return entries.filter((f) => f.mimeType === FOLDER_MIME).map(({ id, name }) => ({ id, name }));
}

/**
 * Cache an async loader for `ttlMs`. Concurrent callers share one request, and if
 * Drive is unreachable the last good value is returned along with the error.
 */
export function cachedLoader<T>(ttlMs: number, load: () => Promise<T>) {
	let cache: { at: number; value: T } | null = null;
	let inFlight: Promise<T> | null = null;

	return async function get(options: { maxAgeMs?: number } = {}): Promise<{
		value: T | null;
		error: unknown;
	}> {
		const maxAge = options.maxAgeMs ?? ttlMs;
		if (cache && Date.now() - cache.at < maxAge) {
			return { value: cache.value, error: null };
		}
		try {
			inFlight ??= load().finally(() => (inFlight = null));
			const value = await inFlight;
			cache = { at: Date.now(), value };
			return { value, error: null };
		} catch (error) {
			return { value: cache?.value ?? null, error };
		}
	};
}

/**
 * Download a file's contents from Drive, passing through Range requests (used by
 * PDF viewers and videos). Returns the upstream Response; its body is a stream,
 * so large files are never held in memory.
 */
export function fetchDriveMedia(id: string, range: string | null): Promise<Response> {
	const params = new URLSearchParams({ alt: 'media', key: apiKey() });
	return fetch(`${API}/${encodeURIComponent(id)}?${params}`, {
		headers: range ? { Range: range } : {}
	});
}

export function drivePreviewUrl(id: string) {
	return `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview`;
}

export function driveViewUrl(id: string) {
	return `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;
}

export function driveFolderUrl(id: string) {
	return `https://drive.google.com/drive/folders/${encodeURIComponent(id)}`;
}

export function driveDownloadUrl(id: string) {
	return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(id)}`;
}
