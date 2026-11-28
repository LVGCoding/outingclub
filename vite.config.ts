import { mdsvex } from 'mdsvex';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		// generateImageList(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
				experimental: { async: true }
			},

			// adapter-node builds a standalone Node server (build/index.js), which is what
			// cPanel's Application Manager (Passenger) runs via app.js. See DEPLOY.md.
			adapter: adapter(),
			preprocess: [mdsvex({ extensions: ['.svx', '.md'] })],
			extensions: ['.svelte', '.svx', '.md'],
			experimental: { remoteFunctions: true }
		})
	],
	optimizeDeps: {
		exclude: ['svelte-sonner', '@thisux/sveltednd', '@tanstack/svelte-table']
	},
	server: {
		allowedHosts: ['8sybnhrswq.localto.net']
	}
});
