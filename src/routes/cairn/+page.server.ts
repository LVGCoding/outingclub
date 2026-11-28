import { getCairnArchive, type CairnIssue } from '#lib/server/cairn';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const archive = await getCairnArchive();
	if (!archive.configured) {
		return { configured: false as const };
	}

	// Group oldest-first issues into decades -> years for the page.
	const decades: { decade: string; years: { year: string; issues: CairnIssue[] }[] }[] = [];
	for (const issue of archive.issues) {
		const decade = issue.year ? `${Math.floor(issue.year / 10) * 10}s` : 'Other';
		const year = issue.year ? String(issue.year) : 'Undated';

		let d = decades.at(-1);
		if (d?.decade !== decade) decades.push((d = { decade, years: [] }));
		let y = d.years.at(-1);
		if (y?.year !== year) d.years.push((y = { year, issues: [] }));
		y.issues.push(issue);
	}

	return {
		configured: true as const,
		error: archive.error,
		count: archive.issues.length,
		decades
	};
};
