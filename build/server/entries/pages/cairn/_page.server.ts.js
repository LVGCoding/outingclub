import { t as getCairnArchive } from "../../../chunks/cairn.js";
//#region src/routes/cairn/+page.server.ts
var load = async () => {
	const archive = await getCairnArchive();
	if (!archive.configured) return { configured: false };
	const decades = [];
	for (const issue of archive.issues) {
		const decade = issue.year ? `${Math.floor(issue.year / 10) * 10}s` : "Other";
		const year = issue.year ? String(issue.year) : "Undated";
		let d = decades.at(-1);
		if (d?.decade !== decade) decades.push(d = {
			decade,
			years: []
		});
		let y = d.years.at(-1);
		if (y?.year !== year) d.years.push(y = {
			year,
			issues: []
		});
		y.issues.push(issue);
	}
	return {
		configured: true,
		error: archive.error,
		count: archive.issues.length,
		decades
	};
};
//#endregion
export { load };

//# sourceMappingURL=_page.server.ts.js.map