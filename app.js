// Entry point for cPanel's Application Manager (Phusion Passenger), which starts
// `app.js` in the application folder with require(). It starts the SvelteKit
// server produced by `npm run build` (adapter-node -> build/index.js).
//
// The server uses top-level await, which require() can't load, so it is loaded
// with import() instead. This file deliberately uses no import/require
// statements so it works both as CommonJS (on the server, where the deploy
// branch's package.json has no "type": "module") and as an ES module (locally).
//
// Passenger tells the app which port to use, and adapter-node reads PORT.
// Configuration (ORIGIN, DATABASE_URL, etc.) comes from the Environment
// Variables set in Application Manager. See DEPLOY.md.
import('./build/index.js').catch((error) => {
	console.error('Failed to start the server:', error);
	process.exit(1);
});
