import { i as hasPermission } from "../../../../chunks/auth.js";
import { i as redirect } from "../../../../chunks/exports.js";
import { s as getTrip } from "../../../../chunks/trips.remote.js";
import { t as renderLexical } from "../../../../chunks/render.js";
//#region src/routes/trip/[id]/+page.server.ts
var load = async ({ params, depends }) => {
	depends("app:trip");
	const trip = await getTrip({ id: params.id ?? "" });
	if (!await hasPermission({ trip: ["signup"] })) return redirect(302, "/login?reason=not_logged_in");
	return { trip: {
		...trip,
		description: renderLexical(trip.description ?? "")
	} };
};
//#endregion
export { load };

//# sourceMappingURL=_page.server.ts.js.map