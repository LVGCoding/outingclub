import type { FileType } from '#lib/server/db/schema';

/** A file the site can use: either uploaded through Manage Files, or in the club's Google Drive folder. */
export type SiteFile = {
	id: string;
	name: string;
	url: string;
	type: FileType;
	source: 'upload' | 'drive';
	/** Small preview image (Drive files only; Google-hosted and short-lived). */
	thumbnail?: string;
	/** Link to open the file in Google Drive (Drive files only). */
	driveUrl?: string;
};

export const FILE_TYPE_LABELS: Record<FileType, string> = {
	images: 'Images',
	backgrounds: 'Backgrounds',
	pdfs: 'PDFs',
	goofyImages: 'Goofy images'
};
