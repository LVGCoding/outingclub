import * as server from '../entries/pages/manage/users/_layout.server.ts.js';

export const index = 6;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/layout.svelte.js')).default;
export { server };
export const server_id = "src/routes/manage/users/+layout.server.ts";
export const imports = ["_app/immutable/nodes/6.B8JHvUAH.js","_app/immutable/chunks/B8w7gOee.js","_app/immutable/chunks/BwmcU8GH.js"];
export const stylesheets = [];
export const fonts = [];
