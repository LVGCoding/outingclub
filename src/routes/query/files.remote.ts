import { db } from '#lib/server/db/';
import { files } from '#lib/server/db/schema';
import { getDriveLibrary, driveLibraryConfigured } from '#lib/server/driveFiles';
import type { SiteFile } from '#lib/files';
import { hasPermission } from '#lib/server/auth';
import { query } from '$app/server';

/** Every file the site can use: uploads first, then files from the club's Google Drive folder. */
export const getFiles = query(async (): Promise<SiteFile[]> => {
	const [uploads, drive] = await Promise.all([db.select().from(files), getDriveLibrary()]);
	return [...uploads.map((f): SiteFile => ({ ...f, source: 'upload' })), ...(drive?.files ?? [])];
});

/** Links to the Drive folders, for the Manage Files page. */
export const getDriveFolders = query(async () => {
	if (!(await hasPermission({ files: ['upload'] }))) throw new Error('Permission Denied');
	if (!driveLibraryConfigured()) return { configured: false as const };
	const drive = await getDriveLibrary();
	return {
		configured: true as const,
		available: drive !== null,
		rootUrl: drive?.rootUrl ?? null,
		folders: drive?.folders ?? {}
	};
});
