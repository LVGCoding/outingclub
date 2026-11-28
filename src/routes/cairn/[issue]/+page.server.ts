import { error } from '@sveltejs/kit';
import {
	driveDownloadUrl,
	drivePreviewUrl,
	driveViewUrl,
	getCairnArchive,
	slugFromName
} from '#lib/server/cairn';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const archive = await getCairnArchive();
	if (!archive.configured) {
		error(404, 'The Cairn archive is not available yet');
	}

	// Accept old-site links like /cairn/1946_11.pdf as well as /cairn/1946_11.
	const slug = slugFromName(params.issue);
	const index = archive.issues.findIndex((i) => i.slug === slug);
	if (index === -1) {
		error(archive.error ? 503 : 404, archive.error ?? 'That Cairn issue could not be found');
	}

	const issue = archive.issues[index];
	const prev = archive.issues[index - 1] ?? null;
	const next = archive.issues[index + 1] ?? null;

	return {
		issue,
		previewUrl: drivePreviewUrl(issue.id),
		viewUrl: driveViewUrl(issue.id),
		downloadUrl: driveDownloadUrl(issue.id),
		prev: prev && { slug: prev.slug, title: prev.title, note: prev.note },
		next: next && { slug: next.slug, title: next.title, note: next.note }
	};
};
