import * as server from '../entries/pages/manage/trips/_id_/_layout.server.ts.js';

export const index = 5;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/layout.svelte.js')).default;
export { server };
export const server_id = "src/routes/manage/trips/[id]/+layout.server.ts";
export const imports = ["_app/immutable/nodes/5.B8JHvUAH.js","_app/immutable/chunks/B8w7gOee.js","_app/immutable/chunks/BwmcU8GH.js"];
export const stylesheets = [];
export const fonts = [];
