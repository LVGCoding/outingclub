import { DRIVE_FILES_FOLDER_ID } from '$app/env/private';
import type { FileType } from '#lib/server/db/schema';
import type { SiteFile } from '#lib/files';
import {
	cachedLoader,
	driveConfigured,
	driveFolderUrl,
	driveViewUrl,
	listDriveSubfolders,
	listDriveTree
} from './drive';

/**
 * The club's Google Drive file library. DRIVE_FILES_FOLDER_ID points at a public
 * folder with one subfolder per file type:
 *
 *   Images/  Backgrounds/  PDFs/  Goofy/
 *
 * Files dropped into those folders (or folders nested inside them) appear on the
 * site within a few minutes, served by /drive/<id>/<name>.
 */

const CACHE_MS = 5 * 60 * 1000;

/** Subfolder names (lowercased, spaces/underscores/dashes removed) for each file type. */
const FOLDER_ALIASES: Record<string, FileType> = {
	images: 'images',
	image: 'images',
	photos: 'images',
	pictures: 'images',
	backgrounds: 'backgrounds',
	background: 'backgrounds',
	bgs: 'backgrounds',
	pdfs: 'pdfs',
	pdf: 'pdfs',
	documents: 'pdfs',
	goofy: 'goofyImages',
	goofyimages: 'goofyImages',
	goofyimage: 'goofyImages'
};

export function fileTypeForFolder(name: string | undefined): FileType | null {
	if (!name) return null;
	return FOLDER_ALIASES[name.toLowerCase().replace(/[\s_-]+/g, '')] ?? null;
}

export function driveFileUrl(id: string, name: string) {
	return `/drive/${encodeURIComponent(id)}/${encodeURIComponent(name)}`;
}

export type DriveLibrary = {
	files: SiteFile[];
	/** id -> file metadata needed to serve it */
	byId: Map<string, { name: string; md5Checksum?: string; modifiedTime?: string }>;
	/** Links to each type's subfolder in Drive (for the Manage Files page). */
	folders: Partial<Record<FileType, string>>;
	rootUrl: string;
};

const loadLibrary = cachedLoader(CACHE_MS, async (): Promise<DriveLibrary> => {
	const root = DRIVE_FILES_FOLDER_ID!;
	const [tree, subfolders] = await Promise.all([listDriveTree(root), listDriveSubfolders(root)]);

	const files: SiteFile[] = [];
	const byId: DriveLibrary['byId'] = new Map();
	for (const f of tree) {
		const type = fileTypeForFolder(f.path[0]);
		if (!type) continue; // files at the top level or in unrecognized folders are ignored
		files.push({
			id: `drive:${f.id}`,
			name: f.name.replace(/\.[a-z0-9]{2,5}$/i, ''),
			url: driveFileUrl(f.id, f.name),
			type,
			source: 'drive',
			thumbnail: f.thumbnailLink,
			driveUrl: driveViewUrl(f.id)
		});
		byId.set(f.id, { name: f.name, md5Checksum: f.md5Checksum, modifiedTime: f.modifiedTime });
	}
	files.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

	const folders: DriveLibrary['folders'] = {};
	for (const folder of subfolders) {
		const type = fileTypeForFolder(folder.name);
		if (type && !folders[type]) folders[type] = driveFolderUrl(folder.id);
	}

	return { files, byId, folders, rootUrl: driveFolderUrl(root) };
});

export function driveLibraryConfigured() {
	return driveConfigured() && Boolean(DRIVE_FILES_FOLDER_ID);
}

/**
 * The Drive library, or null if not configured. If Drive can't be reached, the
 * last good listing is used (or null if there never was one).
 */
export async function getDriveLibrary(options?: {
	maxAgeMs?: number;
}): Promise<DriveLibrary | null> {
	if (!driveLibraryConfigured()) return null;
	const { value, error } = await loadLibrary(options);
	if (error) console.error('Failed to list the Drive file library:', error);
	return value;
}
