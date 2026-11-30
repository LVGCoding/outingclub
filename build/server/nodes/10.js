import * as server from '../entries/pages/cairn/_issue_/_page.server.ts.js';

export const index = 10;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/cairn/_issue_/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/cairn/[issue]/+page.server.ts";
export const imports = ["_app/immutable/nodes/10.CFAsK9lm.js","_app/immutable/chunks/BwmcU8GH.js","_app/immutable/chunks/CzfrYTlK.js","_app/immutable/chunks/DCiMEKs_.js","_app/immutable/chunks/Bj3s9uZX.js","_app/immutable/chunks/ZumNlLjU.js","_app/immutable/chunks/B-fpNpPn.js","_app/immutable/chunks/DEffnbzS.js","_app/immutable/chunks/mQd2fkNj.js","_app/immutable/chunks/D5SMLP-2.js"];
export const stylesheets = [];
export const fonts = [];
