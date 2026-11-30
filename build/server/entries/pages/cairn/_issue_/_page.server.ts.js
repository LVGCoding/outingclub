import { t as error } from "../../../../chunks/exports.js";
import { a as drivePreviewUrl, o as driveViewUrl, r as driveDownloadUrl } from "../../../../chunks/drive.js";
import { n as slugFromName, t as getCairnArchive } from "../../../../chunks/cairn.js";
//#region src/routes/cairn/[issue]/+page.server.ts
var load = async ({ params }) => {
	const archive = await getCairnArchive();
	if (!archive.configured) error(404, "The Cairn archive is not available yet");
	const slug = slugFromName(params.issue);
	const index = archive.issues.findIndex((i) => i.slug === slug);
	if (index === -1) error(archive.error ? 503 : 404, archive.error ?? "That Cairn issue could not be found");
	const issue = archive.issues[index];
	const prev = archive.issues[index - 1] ?? null;
	const next = archive.issues[index + 1] ?? null;
	return {
		issue,
		previewUrl: drivePreviewUrl(issue.id),
		viewUrl: driveViewUrl(issue.id),
		downloadUrl: driveDownloadUrl(issue.id),
		prev: prev && {
			slug: prev.slug,
			title: prev.title,
			note: prev.note
		},
		next: next && {
			slug: next.slug,
			title: next.title,
			note: next.note
		}
	};
};
//#endregion
export { load };

//# sourceMappingURL=_page.server.ts.js.map