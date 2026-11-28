import * as server from '../entries/pages/trip/_page.server.ts.js';

export const index = 21;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/trip/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/trip/+page.server.ts";
export const imports = ["_app/immutable/nodes/21.CpW_aOgo.js","_app/immutable/chunks/BwmcU8GH.js","_app/immutable/chunks/CzfrYTlK.js","_app/immutable/chunks/DCiMEKs_.js","_app/immutable/chunks/Bj3s9uZX.js","_app/immutable/chunks/D5SMLP-2.js","_app/immutable/chunks/BIWE740P.js"];
export const stylesheets = ["_app/immutable/assets/LexicalRenderer.DxQKIaGL.css"];
export const fonts = [];
