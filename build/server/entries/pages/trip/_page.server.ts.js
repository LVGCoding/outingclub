import { u as getTrips } from "../../../chunks/trips.remote.js";
import { t as renderLexical } from "../../../chunks/render.js";
//#region src/routes/trip/+page.server.ts
var load = async () => {
	const trips = await getTrips();
	for (const trip of trips) trip.description = renderLexical(trip.description);
	return { trips };
};
//#endregion
export { load };

//# sourceMappingURL=_page.server.ts.js.map