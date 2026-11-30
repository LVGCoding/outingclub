import * as server from '../entries/pages/trip/_id_/_page.server.ts.js';

export const index = 23;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/trip/_id_/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/trip/[id]/+page.server.ts";
export const imports = ["_app/immutable/nodes/23.BS7VyiQ7.js","_app/immutable/chunks/DCiMEKs_.js","_app/immutable/chunks/BwmcU8GH.js","_app/immutable/chunks/CzfrYTlK.js","_app/immutable/chunks/CqZ3VlFt.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/DKb3_hce.js","_app/immutable/chunks/Ddv4MuX0.js","_app/immutable/chunks/B9tgz8nk.js","_app/immutable/chunks/C7hkJRGC.js","_app/immutable/chunks/CCCeDo_O.js","_app/immutable/chunks/Bj3s9uZX.js","_app/immutable/chunks/ZumNlLjU.js","_app/immutable/chunks/DPeAtnW8.js","_app/immutable/chunks/DKdRSc0E.js","_app/immutable/chunks/DhebJ2Xg.js","_app/immutable/chunks/D7c0rHh5.js","_app/immutable/chunks/CtDd8tW7.js","_app/immutable/chunks/BM6Xc_y8.js","_app/immutable/chunks/CwJF0umI.js","_app/immutable/chunks/DbKxgjY1.js","_app/immutable/chunks/Bzxl-vG3.js","_app/immutable/chunks/C6XQ9-_n.js","_app/immutable/chunks/D5SMLP-2.js","_app/immutable/chunks/BIWE740P.js","_app/immutable/chunks/Bs2vVaK5.js","_app/immutable/chunks/Da1_onR8.js"];
export const stylesheets = ["_app/immutable/assets/LexicalRenderer.DxQKIaGL.css"];
export const fonts = [];
