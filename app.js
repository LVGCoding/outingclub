// Entry point for cPanel's Application Manager (Phusion Passenger), which starts
// `app.js` in the application folder by default. All it does is start the
// SvelteKit server produced by `npm run build` (adapter-node -> build/index.js).
//
// Passenger tells the app which port to use, and adapter-node reads PORT, so no
// port setup is needed here. Configuration (ORIGIN, DATABASE_URL, etc.) comes
// from the Environment Variables set in Application Manager. See DEPLOY.md.
import './build/index.js';
