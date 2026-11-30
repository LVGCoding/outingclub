import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	DATABASE_URL: { description: 'The database connection string.' },
	ORIGIN: {
		description: 'The app origin (base URL), e.g. `http://localhost:5173`.'
	},
	BETTER_AUTH_SECRET: {
		description:
			'Secret used to sign tokens. For production use 32 characters generated with high entropy. See [Better Auth installation](https://www.better-auth.com/docs/installation).'
	},
	UPLOAD_DIR: {
		description:
			'Folder where uploaded files (images, backgrounds, PDFs, goofy images) are stored and served from. Defaults to `uploads` in the project folder. In production, use an absolute path outside the app folder so redeploys do not wipe uploads.',
		schema: (value) => value || 'uploads'
	},
	GOOGLE_API_KEY: {
		description:
			'Google API key with the Google Drive API enabled. Used to list the public Cairn archive folder. Optional: the Cairn page shows a notice if unset.',
		schema: (value) => value || undefined
	},
	DRIVE_FILES_FOLDER_ID: {
		description:
			'ID of the Google Drive folder holding site files, with subfolders Images, Backgrounds, PDFs and Goofy. Must be shared as "Anyone with the link can view". Optional: without it only uploaded files are used.',
		schema: (value) => value || undefined
	},
	CAIRN_FOLDER_ID: {
		description:
			'ID of the Google Drive folder holding Cairn issues (the part after /folders/ in its URL). The folder must be shared as "Anyone with the link can view".',
		schema: (value) => value || undefined
	}
});
