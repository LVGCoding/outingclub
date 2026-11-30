import { a as GOOGLE_API_KEY, n as CAIRN_FOLDER_ID } from "./private.js";
import { l as listDriveTree, t as cachedLoader } from "./drive.js";
//#region src/lib/server/cairn.ts
var CACHE_MS = 3e5;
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
var loadIssues = cachedLoader(CACHE_MS, async () => {
	return (await listDriveTree(CAIRN_FOLDER_ID)).map(parseIssue).sort(sortIssues);
});
/** All Cairn issues, oldest first. Cached; serves the last good list if Drive is unreachable. */
async function getCairnArchive() {
	if (!GOOGLE_API_KEY || !CAIRN_FOLDER_ID) return { configured: false };
	const { value, error } = await loadIssues();
	if (error) {
		console.error("Failed to load the Cairn archive from Google Drive:", error);
		return {
			configured: true,
			issues: value ?? [],
			error: "The Cairn archive could not be loaded from Google Drive right now."
		};
	}
	return {
		configured: true,
		issues: value ?? [],
		error: null
	};
}
//#endregion
export { slugFromName as n, getCairnArchive as t };

//# sourceMappingURL=cairn.js.map