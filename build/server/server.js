import { create_server } from './index.js';
const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["ROC_Patch.jpg","ROC_favicon.png","icons/canoeing.png","icons/caving.png","icons/hiking.png","icons/ice-climbing.png","icons/kayaking.png","icons/rock-climbing.png","icons/winter-mountaineering.png","icons/xc-skiing.png","logo.png","robots.txt"]),
	mime_types: {".jpg":"image/jpeg",".png":"image/png",".txt":"text/plain"},
	client: {start:"_app/immutable/entry/start.DYmPE-6s.js",app:"_app/immutable/entry/app.C-2MfUyR.js",imports:["_app/immutable/entry/start.DYmPE-6s.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/uBIymjUX.js","_app/immutable/chunks/BTln2kos.js","_app/immutable/chunks/CqZ3VlFt.js","_app/immutable/chunks/BwmcU8GH.js","_app/immutable/chunks/DKb3_hce.js","_app/immutable/entry/app.C-2MfUyR.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js')),
		__memo(() => import('./nodes/3.js')),
		__memo(() => import('./nodes/4.js')),
		__memo(() => import('./nodes/5.js')),
		__memo(() => import('./nodes/6.js')),
		__memo(() => import('./nodes/7.js')),
		__memo(() => import('./nodes/8.js')),
		__memo(() => import('./nodes/9.js')),
		__memo(() => import('./nodes/10.js')),
		__memo(() => import('./nodes/11.js')),
		__memo(() => import('./nodes/12.js')),
		__memo(() => import('./nodes/13.js')),
		__memo(() => import('./nodes/14.js')),
		__memo(() => import('./nodes/15.js')),
		__memo(() => import('./nodes/16.js')),
		__memo(() => import('./nodes/17.js')),
		__memo(() => import('./nodes/18.js')),
		__memo(() => import('./nodes/19.js')),
		__memo(() => import('./nodes/20.js')),
		__memo(() => import('./nodes/21.js')),
		__memo(() => import('./nodes/22.js')),
		__memo(() => import('./nodes/23.js'))
	],
	remotes: {
		'1elzlzb': __memo(() => import('./chunks/remote-1elzlzb.js')),
		'76ia1k': __memo(() => import('./chunks/remote-76ia1k.js')),
		'1j6td4u': __memo(() => import('./chunks/remote-1j6td4u.js'))
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 7 },
			endpoint: null
		},
		{
			id: "/activities/[...slug]",
			pattern: /^\/activities(?:\/([^]*))?\/?$/,
			params: [{"name":"slug","optional":false,"rest":true,"chained":true}],
			page: { layouts: [0,], errors: [1,], leaf: 8 },
			endpoint: null
		},
		{
			id: "/cairn",
			pattern: /^\/cairn\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 9 },
			endpoint: null
		},
		{
			id: "/cairn/[issue]",
			pattern: /^\/cairn\/([^/]+?)\/?$/,
			params: [{"name":"issue","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 10 },
			endpoint: null
		},
		{
			id: "/club/[...slug]",
			pattern: /^\/club(?:\/([^]*))?\/?$/,
			params: [{"name":"slug","optional":false,"rest":true,"chained":true}],
			page: { layouts: [0,], errors: [1,], leaf: 11 },
			endpoint: null
		},
		{
			id: "/drive/[id]/[...name]",
			pattern: /^\/drive\/([^/]+?)(?:\/([^]*))?\/?$/,
			params: [{"name":"id","optional":false,"rest":false,"chained":false},{"name":"name","optional":false,"rest":true,"chained":true}],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/drive/_id_/_...name_/_server.ts.js'))
		},
		{
			id: "/login",
			pattern: /^\/login\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 12 },
			endpoint: null
		},
		{
			id: "/manage/files",
			pattern: /^\/manage\/files\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 13 },
			endpoint: null
		},
		{
			id: "/manage/pages",
			pattern: /^\/manage\/pages\/?$/,
			params: [],
			page: { layouts: [0,2,], errors: [1,,], leaf: 14 },
			endpoint: null
		},
		{
			id: "/manage/pages/[...id]",
			pattern: /^\/manage\/pages(?:\/([^]*))?\/?$/,
			params: [{"name":"id","optional":false,"rest":true,"chained":true}],
			page: { layouts: [0,2,3,], errors: [1,,,], leaf: 15 },
			endpoint: null
		},
		{
			id: "/manage/trips",
			pattern: /^\/manage\/trips\/?$/,
			params: [],
			page: { layouts: [0,4,], errors: [1,,], leaf: 16 },
			endpoint: null
		},
		{
			id: "/manage/trips/[id]",
			pattern: /^\/manage\/trips\/([^/]+?)\/?$/,
			params: [{"name":"id","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,4,5,], errors: [1,,,], leaf: 17 },
			endpoint: null
		},
		{
			id: "/manage/trips/[id]/form",
			pattern: /^\/manage\/trips\/([^/]+?)\/form\/?$/,
			params: [{"name":"id","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,4,5,], errors: [1,,,], leaf: 18 },
			endpoint: null
		},
		{
			id: "/manage/trips/[id]/participants",
			pattern: /^\/manage\/trips\/([^/]+?)\/participants\/?$/,
			params: [{"name":"id","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,4,5,], errors: [1,,,], leaf: 19 },
			endpoint: null
		},
		{
			id: "/manage/users",
			pattern: /^\/manage\/users\/?$/,
			params: [],
			page: { layouts: [0,6,], errors: [1,,], leaf: 20 },
			endpoint: null
		},
		{
			id: "/profile",
			pattern: /^\/profile\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 21 },
			endpoint: null
		},
		{
			id: "/trip",
			pattern: /^\/trip\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 22 },
			endpoint: null
		},
		{
			id: "/trip/[id]",
			pattern: /^\/trip\/([^/]+?)\/?$/,
			params: [{"name":"id","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 23 },
			endpoint: null
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
export const server = create_server(manifest);