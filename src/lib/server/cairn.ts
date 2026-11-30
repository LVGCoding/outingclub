import { CAIRN_FOLDER_ID, GOOGLE_API_KEY } from '$app/env/private';
import { cachedLoader, listDriveTree, type DriveFile } from './drive';

export { driveDownloadUrl, drivePreviewUrl, driveViewUrl } from './drive';

/**
 * The Cairn archive lives in a public Google Drive folder. Issues are listed
 * through the Drive API (with an API key, since the folder is public) and
 * cached for a few minutes, so anything added to the folder shows up on the
 * site automatically.
 *
 * Files are named `YYYY_MM` with optional extras, e.g. `1946_11.pdf`,
 * `1969_11_faded.pdf`, `2020_05 1.pdf`. Subfolders (e.g. one per decade) are
 * also searched, so the Drive can be organized however is convenient.
 */

export type CairnIssue = {
	/** Google Drive file ID. */
	id: string;
	/** URL slug: the filename without extension, e.g. `1946_11`. */
	slug: string;
	year: number | null;
	month: number | null;
	/** e.g. "November 1946" */
	title: string;
	/** Extra info from the filename, e.g. "Part 1" or "Faded scan". */
	note: string | null;
	mimeType: string;
};

export type CairnArchive =
	{ configured: false } | { configured: true; issues: CairnIssue[]; error: string | null };

const CACHE_MS = 5 * 60 * 1000;
const MONTHS = [
	'January',
	'February',
	'March',
	'April',
	'May',
	'June',
	'July',
	'August',
	'September',
	'October',
	'November',
	'December'
];

/** Strip a trailing file extension like `.pdf` (but not from names without one, like `2002_12`). */
export function slugFromName(name: string): string {
	return name.replace(/\.[a-z0-9]{2,5}$/i, '').trim();
}

export function parseIssue(file: Pick<DriveFile, 'id' | 'name' | 'mimeType'>): CairnIssue {
	const slug = slugFromName(file.name);
	const match = /^(\d{4})[_\- .]?(\d{1,2})?(.*)$/.exec(slug);

	const year = match ? Number(match[1]) : null;
	const rawMonth = match?.[2] ? Number(match[2]) : null;
	const month = rawMonth && rawMonth >= 1 && rawMonth <= 12 ? rawMonth : null;

	let note: string | null = null;
	const extra = (match?.[3] ?? '').replace(/^[_\- .]+/, '').trim();
	if (extra) {
		if (/^\d+$/.test(extra)) note = `Part ${extra}`;
		else if (/^faded$/i.test(extra)) note = 'Faded scan';
		else note = extra.replace(/[_-]+/g, ' ');
	}

	let title: string;
	if (year && month) title = `${MONTHS[month - 1]} ${year}`;
	else if (year) title = String(year);
	else title = slug.replace(/[_-]+/g, ' ');

	return { id: file.id, slug, year, month, title, note, mimeType: file.mimeType };
}

function sortIssues(a: CairnIssue, b: CairnIssue): number {
	return (
		(a.year ?? 9999) - (b.year ?? 9999) ||
		(a.month ?? 13) - (b.month ?? 13) ||
		a.slug.localeCompare(b.slug, undefined, { numeric: true })
	);
}

const loadIssues = cachedLoader(CACHE_MS, async () => {
	const files = await listDriveTree(CAIRN_FOLDER_ID!);
	return files.map(parseIssue).sort(sortIssues);
});

/** All Cairn issues, oldest first. Cached; serves the last good list if Drive is unreachable. */
export async function getCairnArchive(): Promise<CairnArchive> {
	if (!GOOGLE_API_KEY || !CAIRN_FOLDER_ID) {
		return { configured: false };
	}

	const { value, error } = await loadIssues();
	if (error) {
		console.error('Failed to load the Cairn archive from Google Drive:', error);
		return {
			configured: true,
			issues: value ?? [],
			error: 'The Cairn archive could not be loaded from Google Drive right now.'
		};
	}
	return { configured: true, issues: value ?? [], error: null };
}
