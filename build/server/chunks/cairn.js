import { i as GOOGLE_API_KEY, n as CAIRN_FOLDER_ID } from "./private.js";
//#region src/lib/server/cairn.ts
var CACHE_MS = 3e5;
var MAX_FOLDER_DEPTH = 3;
var MONTHS = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
];
var cache = null;
var inFlight = null;
async function listFolder(folderId, apiKey) {
	const files = [];
	let pageToken;
	do {
		const params = new URLSearchParams({
			q: `'${folderId.replace(/['\\]/g, "")}' in parents and trashed = false`,
			fields: "nextPageToken, files(id, name, mimeType)",
			pageSize: "1000",
			key: apiKey
		});
		if (pageToken) params.set("pageToken", pageToken);
		const res = await fetch(`https://www.googleapis.com/drive/v3/files?${params}`);
		if (!res.ok) {
			const body = await res.text().catch(() => "");
			throw new Error(`Google Drive API returned ${res.status}: ${body.slice(0, 300)}`);
		}
		const data = await res.json();
		files.push(...data.files ?? []);
		pageToken = data.nextPageToken;
	} while (pageToken);
	return files;
}
async function listAllFiles(folderId, apiKey, depth = 0) {
	const entries = await listFolder(folderId, apiKey);
	const files = entries.filter((f) => f.mimeType !== "application/vnd.google-apps.folder");
	if (depth < MAX_FOLDER_DEPTH) {
		const folders = entries.filter((f) => f.mimeType === "application/vnd.google-apps.folder");
		const nested = await Promise.all(folders.map((f) => listAllFiles(f.id, apiKey, depth + 1)));
		files.push(...nested.flat());
	}
	return files;
}
/** Strip a trailing file extension like `.pdf` (but not from names without one, like `2002_12`). */
function slugFromName(name) {
	return name.replace(/\.[a-z0-9]{2,5}$/i, "").trim();
}
function parseIssue(file) {
	const slug = slugFromName(file.name);
	const match = /^(\d{4})[_\- .]?(\d{1,2})?(.*)$/.exec(slug);
	const year = match ? Number(match[1]) : null;
	const rawMonth = match?.[2] ? Number(match[2]) : null;
	const month = rawMonth && rawMonth >= 1 && rawMonth <= 12 ? rawMonth : null;
	let note = null;
	const extra = (match?.[3] ?? "").replace(/^[_\- .]+/, "").trim();
	if (extra) {
		if (/^\d+$/.test(extra)) note = `Part ${extra}`;
		else if (/^faded$/i.test(extra)) note = "Faded scan";
		else note = extra.replace(/[_-]+/g, " ");
	}
	let title;
	if (year && month) title = `${MONTHS[month - 1]} ${year}`;
	else if (year) title = String(year);
	else title = slug.replace(/[_-]+/g, " ");
	return {
		id: file.id,
		slug,
		year,
		month,
		title,
		note,
		mimeType: file.mimeType
	};
}
function sortIssues(a, b) {
	return (a.year ?? 9999) - (b.year ?? 9999) || (a.month ?? 13) - (b.month ?? 13) || a.slug.localeCompare(b.slug, void 0, { numeric: true });
}
async function fetchIssues(folderId, apiKey) {
	return (await listAllFiles(folderId, apiKey)).filter((f) => !f.name.startsWith(".") && !f.mimeType.startsWith("application/vnd.google-apps.")).map(parseIssue).sort(sortIssues);
}
/** All Cairn issues, oldest first. Cached; serves the last good list if Drive is unreachable. */
async function getCairnArchive() {
	if (!GOOGLE_API_KEY || !CAIRN_FOLDER_ID) return { configured: false };
	if (cache && Date.now() - cache.at < CACHE_MS) return {
		configured: true,
		issues: cache.issues,
		error: null
	};
	try {
		inFlight ??= fetchIssues(CAIRN_FOLDER_ID, GOOGLE_API_KEY).finally(() => inFlight = null);
		const issues = await inFlight;
		cache = {
			at: Date.now(),
			issues
		};
		return {
			configured: true,
			issues,
			error: null
		};
	} catch (error) {
		console.error("Failed to load the Cairn archive from Google Drive:", error);
		return {
			configured: true,
			issues: cache?.issues ?? [],
			error: "The Cairn archive could not be loaded from Google Drive right now."
		};
	}
}
function drivePreviewUrl(id) {
	return `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview`;
}
function driveViewUrl(id) {
	return `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;
}
function driveDownloadUrl(id) {
	return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(id)}`;
}
//#endregion
export { slugFromName as a, getCairnArchive as i, drivePreviewUrl as n, driveViewUrl as r, driveDownloadUrl as t };

//# sourceMappingURL=cairn.js.map